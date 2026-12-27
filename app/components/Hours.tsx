import { useEffect, useState } from "react";
import { hours } from "../data/site";

const clock = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;

/** Day of the week and minutes after midnight in Antwerp, wherever the visitor is. */
function antwerpNow(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Brussels", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday")), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

export function Hours() {
  // Unknown while pre-rendering; filled in once the page runs in a browser.
  const [now, setNow] = useState<{ day: number; minutes: number }>();
  useEffect(() => {
    const tick = () => setNow(antwerpNow(new Date()));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  const today = now && hours.find((h) => h.days.includes(now.day));
  const isOpen = now && today && now.minutes >= today.open && now.minutes < today.close;

  return (
    <div className="hours">
      <dl>
        {hours.map((h) => (
          <div key={h.label} className={h === today ? "today" : undefined}>
            <dt>{h.label}{h === today && <span className="visually-hidden"> (today)</span>}</dt>
            <dd>{clock(h.open)} to {clock(h.close)}</dd>
          </div>
        ))}
      </dl>
      <p className="hours-now">{today ? (isOpen ? `Open now, until ${clock(today.close)}.` : "Closed at the moment.") : "\u00a0"}</p>
    </div>
  );
}
