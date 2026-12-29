import { useEffect, useRef, useState } from "react";
import { euro, signatures } from "../data/menu";
import { useMotion } from "../lib/motion";
import { Photo } from "./Photo";

/**
 * One counter through one day. The four photographs share a frame, so on a wide screen they are
 * laid over each other and uncovered from the window side; on a phone they are a strip to swipe.
 */
export function Signatures() {
  const strip = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  useMotion(strip, "(min-width: 900px) and (min-height: 560px)", (gsap, root, ScrollTrigger) => {
    root.classList.add("is-staged");
    const texts = gsap.utils.toArray<HTMLElement>(".signature-text", root);
    gsap.utils.toArray<HTMLElement>(".photo", root).slice(1).forEach((photo, i) => {
      gsap.fromTo(photo, { clipPath: "inset(0 100% 0 0)" }, {
        clipPath: "inset(0 0% 0 0)", ease: "none",
        scrollTrigger: { trigger: texts[i + 1], start: "top 80%", end: "top 20%", scrub: true },
      });
    });
    // Covered photographs count as off screen, so they are asked for one screen ahead.
    ScrollTrigger.create({ trigger: root, start: "top 200%", once: true, onEnter: () => root.querySelectorAll("img").forEach((img) => { img.loading = "eager"; }) });
    return () => root.classList.remove("is-staged");
  });

  // On a phone, the hours below the strip follow the swipe.
  useEffect(() => {
    const root = strip.current!;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent([...root.children].indexOf(e.target))),
      { root, threshold: 0.7 },
    );
    [...root.children].forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  const show = (i: number) => {
    const root = strip.current!;
    const item = root.children[i] as HTMLElement;
    root.scrollTo({ left: item.offsetLeft - parseFloat(getComputedStyle(root).scrollPaddingLeft), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  return (
    <>
      <ul ref={strip} className="signature-strip" tabIndex={0} aria-label="Signature drinks">
        {signatures.map((s) => (
          <li key={s.name}>
            <Photo name={s.image} sizes="(max-width: 767px) 84vw, (max-width: 899px) 50vw, max(59vw, 80vh)" />
            <div className="signature-text">
              <p className="signature-hour">{s.hour}</p>
              <h3>{s.name}</h3>
              <p>{s.note}</p>
              <p className="price">{euro(s.price)}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="signature-hours" role="group" aria-label="Choose an hour">
        {signatures.map((s, i) => (
          <button key={s.name} type="button" aria-current={i === current || undefined} aria-label={`${s.hour}, ${s.name}`} onClick={() => show(i)}>{s.hour}</button>
        ))}
      </div>
    </>
  );
}
