import { useEffect, useState } from "react";
import { hours } from "../data/site";

const clock = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;

/** Day of the week and minutes after midnight in Antwerp, wherever the visitor is. */
function antwerpNow(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Brussels", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday")), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

/** Unknown while pre-rendering; filled in once the page runs in a browser. */
function useToday() {
  const [now, setNow] = useState<{ day: number; minutes: number }>();
  useEffect(() => {
    const tick = () => setNow(antwerpNow(new Date()));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  if (!now) return {};
  const row = (day: number) => hours.find((h) => h.days.includes(day % 7))!;
  const today = row(now.day);
  const status =
    now.minutes < today.open ? `Closed now. Opens today at ${clock(today.open)}`
    : now.minutes < today.close ? `Open now, until ${clock(today.close)}`
    : `Closed now. Opens tomorrow at ${clock(row(now.day + 1).open)}`;
  return { today, status };
}

export const OpenNow = () => <p className="open-now">{useToday().status ?? "\u00a0"}</p>;

export function Hours() {
  const { today } = useToday();
  return (
    <dl className="hours">
      {hours.map((h) => (
        <div key={h.label} className={h === today ? "today" : undefined}>
          <dt>{h.label}{h === today && <span className="visually-hidden"> (today)</span>}</dt>
          <dd>{clock(h.open)} to {clock(h.close)}</dd>
        </div>
      ))}
    </dl>
  );
}
