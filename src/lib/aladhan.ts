import { siteConfig } from "./siteConfig";

const BASE_URL = "https://api.aladhan.com/v1";

export type PrayerName = "Fajr" | "Dhuhr" | "Asr" | "Maghrib" | "Isha";

export interface DayTimings {
  date: string;
  day: number;
  Fajr: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

export interface AlAdhanTimingsResponse {
  data: {
    timings: Record<string, string>;
    date: { readable?: string };
  };
}

export interface AlAdhanCalendarResponse {
  data: Array<{
    timings: Record<string, string>;
    date: { readable?: string; gregorian?: { day?: string } };
  }>;
}

/** In-memory cache: key = cacheKey(), value = { data, fetchedAt } */
const cache = new Map<
  string,
  { data: DayTimings[] | DayTimings; fetchedAt: number }
>();

const CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

function cacheKey(type: "today" | "month", month?: number, year?: number): string {
  if (type === "today") return "today";
  return `month-${year}-${month}`;
}

function getCached<T>(key: string): T | null {
  const entry = cache.get(key);
  if (!entry || Date.now() - entry.fetchedAt > CACHE_TTL_MS) return null;
  return entry.data as T;
}

function setCache(key: string, data: DayTimings[] | DayTimings): void {
  cache.set(key, { data, fetchedAt: Date.now() });
}

function parseTime(t: string): string {
  if (!t) return "--:--";
  return t.length === 5 ? t : t.slice(0, 5);
}

function dayFromTimings(timings: Record<string, string>, dateReadable: string, dayNum?: number): DayTimings {
  const day = dayNum ?? new Date().getDate();
  return {
    date: dateReadable,
    day,
    Fajr: parseTime(timings.Fajr ?? ""),
    Dhuhr: parseTime(timings.Dhuhr ?? ""),
    Asr: parseTime(timings.Asr ?? ""),
    Maghrib: parseTime(timings.Maghrib ?? ""),
    Isha: parseTime(timings.Isha ?? ""),
  };
}

export async function fetchTodayTimings(): Promise<DayTimings | null> {
  const key = cacheKey("today");
  const cached = getCached<DayTimings>(key);
  if (cached) return cached;

  const params = new URLSearchParams({
    city: siteConfig.city,
    country: siteConfig.country,
    method: String(siteConfig.method),
    school: String(siteConfig.school),
  });
  const url = `${BASE_URL}/timingsByCity?${params.toString()}`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(url, {
      signal: controller.signal,
      next: { revalidate: 3600 },
    });
    clearTimeout(timeout);
    if (!res.ok) return null;
    const json: AlAdhanTimingsResponse = await res.json();
    const d = json?.data;
    if (!d?.timings) return null;
    const day = dayFromTimings(d.timings, d.date?.readable ?? "");
    setCache(key, day);
    return day;
  } catch {
    return null;
  }
}

export async function fetchMonthTimings(month: number, year: number): Promise<DayTimings[]> {
  const key = cacheKey("month", month, year);
  const cached = getCached<DayTimings[]>(key);
  if (cached) return cached;

  const params = new URLSearchParams({
    city: siteConfig.city,
    country: siteConfig.country,
    method: String(siteConfig.method),
    school: String(siteConfig.school),
    month: String(month),
    year: String(year),
  });
  const url = `${BASE_URL}/calendarByCity?${params.toString()}`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(url, {
      signal: controller.signal,
      next: { revalidate: 3600 },
    });
    clearTimeout(timeout);
    if (!res.ok) return [];
    const json: AlAdhanCalendarResponse = await res.json();
    const list = json?.data;
    if (!Array.isArray(list)) return [];
    const days: DayTimings[] = list.map((item) =>
      dayFromTimings(
        item.timings,
        item.date?.readable ?? "",
        item.date?.gregorian?.day ? parseInt(item.date.gregorian.day, 10) : undefined
      )
    );
    setCache(key, days);
    return days;
  } catch {
    return [];
  }
}
