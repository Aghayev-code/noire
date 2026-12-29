import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

/** The same tests run under a folder when SITE_BASE is set. */
const at = (path: string) => (process.env.SITE_BASE ?? "/").slice(0, -1) + path;

const paths = ["/", "/menu", "/menu/tea", "/menu/signature-drinks", "/our-story", "/contact", "/nothing-here"];

for (const path of paths)
  for (const width of [1440, 768, 390, 320])
    test(`${path} at ${width}px: accessible, no overflow, no errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && !m.text().includes("404") && errors.push(m.text()));
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width, height: 900 });
      await page.goto(at(path), { waitUntil: "networkidle" });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      await expect(page.locator("h1")).toHaveCount(1);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
      expect(errors).toEqual([]);
    });

test("every internal link and anchor resolves", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const path of paths) {
    await page.goto(at(path));
    for (const href of await page.locator("a").evaluateAll((as) => as.map((a) => a.getAttribute("href") ?? ""))) {
      expect(href, `empty link on ${path}`).not.toBe("");
      if (href.startsWith("#")) await expect(page.locator(href)).toHaveCount(1);
      else if (href.startsWith("/")) seen.add(href);
    }
  }
  expect(seen.size).toBeGreaterThan(8);
  for (const href of seen) expect((await request.get(href)).status(), href).toBe(200);
});

test("an unknown address returns 404 and a designed page", async ({ page }) => {
  expect((await page.goto(at("/nothing-here")))?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("This cup is empty.");
  await page.goto(at("/menu/soup"));
  await expect(page.locator("h1")).toHaveText("This cup is empty.");
});

test("menu categories filter, keep focus and survive Back", async ({ page }) => {
  await page.goto(at("/menu"));
  await expect(page.locator(".category")).toHaveCount(6);
  const nav = page.getByRole("navigation", { name: "Menu categories" }).first();
  await nav.getByRole("link", { name: "Pastries" }).click();
  await expect(page).toHaveURL(/\/menu\/pastries$/);
  await expect(page.locator(".category")).toHaveCount(1);
  await expect(page.locator(".category h2")).toHaveText("Pastries");
  await expect(nav.getByRole("link", { name: "Pastries" })).toHaveAttribute("aria-current", "page");
  await expect(page).toHaveTitle(/^Pastries/);
  await expect(nav.getByRole("link", { name: "Pastries" })).toBeFocused();
  await page.goBack();
  await expect(page.locator(".category")).toHaveCount(6);
});

test("hero action opens the menu at the top of the page", async ({ page }) => {
  await page.goto(at("/"));
  await page.getByRole("link", { name: "Discover Our Coffee" }).click();
  await expect(page.locator("h1")).toHaveText("Menu");
  expect(await page.evaluate(() => scrollY)).toBe(0);
});

test("mobile navigation opens, closes with Escape, returns focus and navigates", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(at("/"), { waitUntil: "networkidle" });
  const button = page.locator(".header > .menu-button");
  await button.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(button).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).toBeHidden();
  await expect(button).toBeFocused();
  await button.click();
  await page.getByRole("dialog").getByRole("link", { name: "Our Story" }).click();
  await expect(page.locator("h1")).toHaveText("Our Story");
  await expect(page.locator("dialog")).toBeHidden();
});

test("signature drinks scroll sideways on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(at("/"), { waitUntil: "networkidle" });
  await page.locator(".signature-strip").focus();
  await page.locator(".signature-strip").evaluate((e) => e.scrollTo({ left: e.scrollWidth, behavior: "instant" }));
  await page.locator(".signature-strip").scrollIntoViewIfNeeded();
  await expect(page.getByRole("heading", { name: "After Dark" })).toBeInViewport();
  const hours = page.getByRole("group", { name: "Choose an hour" });
  await expect(hours.getByRole("button", { name: /^8 p.m./ })).toHaveAttribute("aria-current", "true");
  await hours.getByRole("button", { name: /^Noon/ }).click();
  await expect(page.getByRole("heading", { name: "Midday Tonic" })).toBeInViewport({ ratio: 0.9 });
  await expect(hours.getByRole("button", { name: /^Noon/ })).toHaveAttribute("aria-current", "true");
});

test("signature drinks: one counter, uncovered hour by hour on a wide screen", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(at("/"), { waitUntil: "networkidle" });
  const strip = page.locator(".signature-strip");
  await expect(strip).toHaveClass(/is-staged/);
  const uncovered = () => strip.locator(".photo").evaluateAll((ps) => ps.map((p) => getComputedStyle(p).clipPath).filter((c) => !c.includes("100%")).length);
  const top = await strip.evaluate((e) => e.getBoundingClientRect().top + scrollY);
  for (const [screens, count] of [[0, 1], [1, 2], [2, 3], [3, 4]]) {
    await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), top + screens * 900);
    await expect.poll(uncovered).toBe(count);
    await expect(strip.locator(".photo").nth(screens)).toBeInViewport({ ratio: 0.95 });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(strip).not.toHaveClass(/is-staged/);
});

test("without motion every photograph and word is simply there", async ({ page }) => {
  const scripts: string[] = [];
  page.on("request", (r) => /gsap|ScrollTrigger/.test(r.url()) && scripts.push(r.url()));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(at("/"), { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  expect(scripts).toEqual([]);
  await expect(page.locator("[data-reveal]")).toHaveCount(0);
  await expect(page.locator(".is-staged")).toHaveCount(0);
  await page.locator(".signature-strip li").nth(3).scrollIntoViewIfNeeded();
  await expect(page.locator(".signature-strip .photo").nth(3)).toBeInViewport();
});

test("the header leaves while reading down and returns on the way up", async ({ page }) => {
  await page.goto(at("/our-story"), { waitUntil: "networkidle" });
  const header = page.locator(".header");
  await page.mouse.move(600, 400);
  await page.mouse.wheel(0, 900);
  await expect(header).toHaveAttribute("data-state", "away");
  await page.waitForTimeout(500);
  await page.mouse.wheel(0, -200);
  await expect(header).toHaveAttribute("data-state", "back");
  await expect(header).toBeInViewport({ ratio: 0.99 });
});

test("the address can be copied", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto(at("/contact"), { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Copy address" }).click();
  await expect(page.getByText("Address copied.")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("NOIRÉ, Zuid district, 2000 Antwerp, Belgium");
});

test("newsletter validates", async ({ page }) => {
  await page.goto(at("/"), { waitUntil: "networkidle" });
  const field = page.getByLabel("Email address");
  await page.getByRole("button", { name: "Subscribe" }).click();
  await expect(page.getByText("Enter your email address.")).toBeVisible();
  await expect(field).toBeFocused();
  await field.fill("ada@example");
  await expect(page.getByText("Enter an address in the form")).toBeVisible();
  await field.fill("ada@example.com");
  await expect(field).toHaveAttribute("aria-invalid", "false");
  await page.getByRole("button", { name: "Subscribe" }).click();
  await expect(page.getByText("nothing was sent or stored")).toBeVisible();
  await expect(page.locator(".sent-address")).toHaveText("ada@example.com");
  await page.getByRole("button", { name: "Use another address" }).click();
  await expect(field).toHaveValue("ada@example.com");
});

test("contact form validates every field, then can be used again", async ({ page }) => {
  await page.goto(at("/contact"), { waitUntil: "networkidle" });
  const send = page.getByRole("button", { name: "Send message" });
  await send.click();
  for (const m of ["Enter your name.", "Enter your email address.", "Choose a subject.", "Write a message."])
    await expect(page.getByText(m, { exact: true })).toBeVisible();
  await expect(page.getByLabel("Name")).toBeFocused();
  await page.getByLabel("Name").fill("Ada");
  await page.getByLabel("Email address").fill("ada@example.com");
  await page.getByLabel("Subject").selectOption("Something else");
  await page.getByLabel("Message").fill("Short");
  await send.click();
  await expect(page.getByText("at least ten characters")).toBeVisible();
  await page.getByLabel("Message").fill("A table for six, please.");
  await send.click();
  await expect(page.getByText("was not sent or stored")).toBeVisible();
  await page.getByRole("button", { name: "Write another" }).click();
  await expect(send).toBeVisible();
});

test("photographs below the fold uncover on scroll", async ({ page }) => {
  await page.goto(at("/"), { waitUntil: "networkidle" });
  const photo = page.locator(".ph-beans");
  await expect(photo).toHaveAttribute("data-reveal", "wait");
  await photo.scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 400);
  await expect(photo).toHaveAttribute("data-reveal", "show");
});

test("pages are complete without JavaScript", async ({ browser }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false })).newPage();
  await page.goto(at("/menu"));
  await expect(page.locator(".category-list li")).toHaveCount(26);
  await page.goto(at("/"));
  await expect(page.locator(".hero img")).toBeVisible();
  await expect(page.locator("[data-reveal]")).toHaveCount(0);
});
