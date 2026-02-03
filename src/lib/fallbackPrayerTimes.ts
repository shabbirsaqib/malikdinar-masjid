import type { DayTimings } from "./aladhan";

/** Fallback when AlAdhan API fails. Replace with your local sample if needed. */
export const fallbackToday: DayTimings = {
  date: new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }),
  day: new Date().getDate(),
  Fajr: "05:30",
  Dhuhr: "12:15",
  Asr: "15:30",
  Maghrib: "18:20",
  Isha: "19:45",
};

/** One month sample for monthly table fallback (generic 30-day sample). */
export function getFallbackMonth(month: number, year: number): DayTimings[] {
  const daysInMonth = new Date(year, month, 0).getDate();
  const list: DayTimings[] = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month - 1, d);
    list.push({
      date: date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      day: d,
      Fajr: "05:30",
      Dhuhr: "12:15",
      Asr: "15:30",
      Maghrib: "18:20",
      Isha: "19:45",
    });
  }
  return list;
}
