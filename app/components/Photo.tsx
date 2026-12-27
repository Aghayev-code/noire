import { useEffect, useRef } from "react";
import images from "../data/images.json";

type Entry = { title: string; alt: string; ratio: string; height: number; widths: number[] };
const library = images as Record<string, Entry>;

type Props = {
  name: string;
  /** The `sizes` attribute: how wide the image is drawn at each breakpoint. */
  sizes: string;
  /** Alternative crop for narrow screens, used once it has been supplied. */
  phone?: string;
  /** Loads at once and skips the reveal. For the first image on a page. */
  priority?: boolean;
  className?: string;
};

// The single-page link build (see link/) sits under an unknown path and serves WebP only.
const linkBuild = import.meta.env.MODE === "link";
const img = `${import.meta.env.BASE_URL}img`;

const widths = (name: string) => library[name].widths.filter((w, i, all) => !linkBuild || w === 800 || i === all.length - 1);

const set = (name: string, type: string) => widths(name).map((w) => `${img}/${name}-${w}.${type} ${w}w`).join(", ");

export function Photo({ name, sizes, phone, priority, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const entry = library[name];
  if (!entry) throw new Error(`Unknown image: ${name}`);

  // Hidden only once scripts run, and only below the fold, so nothing depends on it.
  useEffect(() => {
    const el = ref.current;
    if (!el || priority || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.dataset.reveal = "wait";
    const observer = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.reveal = "show";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.reveal;
    };
  }, [name, priority]);

  const ready = entry.widths.length > 0;
  const phoneReady = phone && library[phone].widths.length > 0;
  const largest = entry.widths.at(-1);

  return (
    <div ref={ref} className={`photo ${className}`} style={{ aspectRatio: entry.ratio }}>
      <div className="photo-inner">
        {ready ? (
          <picture>
            {phoneReady && !linkBuild && <source media="(max-width: 767px)" type="image/avif" srcSet={set(phone, "avif")} sizes="100vw" />}
            {phoneReady && <source media="(max-width: 767px)" type="image/webp" srcSet={set(phone, "webp")} sizes="100vw" />}
            {!linkBuild && <source type="image/avif" srcSet={set(name, "avif")} sizes={sizes} />}
            <img
              src={`${img}/${name}-${largest}.webp`}
              srcSet={set(name, "webp")}
              sizes={sizes}
              width={largest}
              height={entry.height}
              alt={entry.alt}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : undefined}
              decoding="async"
            />
          </picture>
        ) : (
          <div className="photo-pending">
            <span>Photograph to come: {entry.title.replace(/^Signature.*: /, "")}</span>
          </div>
        )}
      </div>
    </div>
  );
}
