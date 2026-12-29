import { type RefObject, useEffect, useLayoutEffect, useRef } from "react";

type Gsap = typeof import("gsap").gsap;
type Setup = (gsap: Gsap, root: HTMLElement, trigger: typeof import("gsap/ScrollTrigger").ScrollTrigger) => void | (() => void);

const idle = (run: () => void) => {
  if ("requestIdleCallback" in window) {
    const id = requestIdleCallback(run, { timeout: 1200 });
    return () => cancelIdleCallback(id);
  }
  const id = setTimeout(run, 200);
  return () => clearTimeout(id);
};

/**
 * Scroll motion for one section. GSAP is fetched once the page is idle, and not at all when
 * the visitor prefers reduced motion, so the page is complete before and without it.
 */
export function useMotion(ref: RefObject<HTMLElement | null>, media: string, setup: Setup) {
  const latest = useRef(setup);
  latest.current = setup;
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let revert: (() => void) | undefined;
    let gone = false;
    const cancel = idle(async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (gone || !ref.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia(ref.current);
      mm.add(`(prefers-reduced-motion: no-preference) and ${media}`, () => latest.current(gsap, ref.current!, ScrollTrigger));
      revert = () => mm.revert();
    });
    return () => { gone = true; cancel(); revert?.(); };
  }, [ref, media]);
}

/** Marks the header "top", "away" while reading down, or "back" when the reader turns around. */
export function useReturning(ref: RefObject<HTMLElement | null>, key: string) {
  const layout = typeof window === "undefined" ? useEffect : useLayoutEffect;
  layout(() => { if (ref.current) ref.current.dataset.state = scrollY < 8 ? "top" : "away"; }, [ref, key]);
  useEffect(() => {
    let last = scrollY, turn = scrollY, frame = 0;
    const read = () => {
      frame = 0;
      const el = ref.current, y = Math.max(0, scrollY);
      if (!el) return;
      if (y > last !== last > turn) turn = last;
      last = y;
      if (y < 8) el.dataset.state = "top";
      else if (y - turn > 12 && y > 120) el.dataset.state = "away";
      else if (turn - y > 24) el.dataset.state = "back";
    };
    const onScroll = () => { frame ||= requestAnimationFrame(read); };
    addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, [ref, key]);
}
