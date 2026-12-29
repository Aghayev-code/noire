import { useState } from "react";
import { site } from "../data/site";

/** The map in a new tab, or the address for whichever app the visitor already uses. */
export function Directions() {
  const [note, setNote] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText([site.name, ...site.address].join(", "));
      setNote("Address copied. Paste it into your own map.");
    } catch {
      setNote("Your browser did not allow copying. Select the address above instead.");
    }
  };
  return (
    <div className="directions">
      <a className="button" href={site.mapUrl} target="_blank" rel="noreferrer">Get directions</a>
      <button type="button" className="button button-quiet" onClick={copy}>Copy address</button>
      <p className="small" role="status">{note}</p>
    </div>
  );
}
