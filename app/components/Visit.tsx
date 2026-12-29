import type { ReactNode } from "react";
import { site } from "../data/site";
import { Directions } from "./Directions";
import { Hours, OpenNow } from "./Hours";
import { Photo } from "./Photo";

/** Where, when and how to get there. Shared by Home and Contact. */
export function Visit({ id, title, ground, priority, children }: { id: string; title: string; ground: string; priority?: boolean; children?: ReactNode }) {
  return (
    <section className={`visit ${ground}`} aria-labelledby={id}>
      <Photo name="noire-exterior-dusk-3x2" sizes="(max-width: 1023px) 120vw, 75vw" priority={priority} />
      <div className="visit-text">
        <h2 id={id} className="display">{title}</h2>
        <OpenNow />
        <address>{site.address.map((l) => <span key={l} className="line">{l}</span>)}</address>
        <Hours />
        <Directions />
        {children}
      </div>
    </section>
  );
}
