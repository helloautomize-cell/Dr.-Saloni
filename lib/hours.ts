import { HOURS } from "./site-config";

export const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
/** Display order: Monday first. */
export const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0] as const;
/** Timeline axis range shown on the hours chart. */
export const AXIS = [10, 22] as const;

export function formatHour(t: number) {
  const h = Math.floor(t);
  const m = Math.round((t - h) * 60);
  return `${h % 12 || 12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h >= 12 ? "pm" : "am"}`;
}

/** Current weekday and fractional hour in Asia/Kolkata. */
export function nowIST(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return {
    day: DAY_NAMES.indexOf(map.weekday as (typeof DAY_NAMES)[number]),
    time: Number(map.hour) + Number(map.minute) / 60,
  };
}

export type OpenStatus = { open: boolean; text: string };

export function openStatus(now = new Date()): OpenStatus {
  const { day, time } = nowIST(now);
  const today = HOURS[day];
  if (today && time >= today[0] && time < today[1]) {
    return { open: true, text: `Open now · until ${formatHour(today[1])}` };
  }
  if (today && time < today[0]) {
    return { open: false, text: `Closed · opens today at ${formatHour(today[0])}` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const h = HOURS[d];
    if (h) {
      return {
        open: false,
        text: `Closed · opens ${i === 1 ? "tomorrow" : DAY_NAMES[d]} at ${formatHour(h[0])}`,
      };
    }
  }
  return { open: false, text: "Closed" };
}
