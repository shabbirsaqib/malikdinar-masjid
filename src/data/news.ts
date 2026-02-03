/**
 * News items for the masjid website.
 * To add news: push a new item to the news array (newest first).
 * Customers can submit news via WhatsApp — see /news page "Submit news" section.
 */

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  body?: string;
}

/** All news (newest first). Add new items at the top. */
export const newsList: NewsItem[] = [
  {
    id: "1",
    title: "Hifzul Quran classes for children starting soon",
    date: "2026-01-28",
    excerpt: "Quran memorization (Hifz) classes for children will begin soon. Parking available. Contact us for registration.",
    body: "We are pleased to announce that Hifzul Quran classes for children will begin soon at the masjid. Parking is available for parents. For registration and timings, please contact us via WhatsApp or visit the masjid.",
  },
  {
    id: "2",
    title: "Jumu'ah prayer — weekly reminder",
    date: "2026-01-25",
    excerpt: "Join us every Friday for Jumu'ah prayer. Adhan at 12:30. Please arrive early. Wudu and parking available.",
    body: "Join us every Friday for the weekly Jumu'ah prayer. Adhan is at 12:30. Please arrive early. Wudu facilities and parking are available.",
  },
  {
    id: "3",
    title: "Ramadan 2026 — save the dates",
    date: "2026-01-20",
    excerpt: "Ramadan is expected to begin in February 2026. Taraweeh and iftar arrangements will be shared soon.",
    body: "Ramadan 2026 is expected to begin in February. Taraweeh prayers and iftar arrangements will be announced soon. Stay tuned and contact us for any questions.",
  },
  {
    id: "4",
    title: "Islamic studies for adults — weekend sessions",
    date: "2026-01-15",
    excerpt: "Weekend Islamic studies sessions for adults. Topics include Quran tafsir and fiqh. All welcome.",
    body: "We hold weekend Islamic studies sessions for adults. Topics include Quran tafsir and fiqh. All are welcome. Contact us for schedule.",
  },
  {
    id: "5",
    title: "Welcome to MalikDinar Masjid",
    date: "2026-01-01",
    excerpt: "A house of worship and community. Five daily prayers, Jumu'ah, and programs for the family.",
    body: "Welcome to MalikDinar Masjid, Japan Malyali Trust. We offer five daily prayers, Jumu'ah (Friday) prayer, and programs for the whole family. Visit us, donate, or contact us for more information.",
  },
  {
    id: "6",
    title: "jsdlkjsdkgljasdgkj",
    date: "2026-02-26",
    excerpt: "asdgsadgsadg",
    body: "sdagdasgsdagsdag"
  },
];

/** Sort by date (newest first). */
function sortNewestFirst(items: NewsItem[]): NewsItem[] {
  return [...items].sort((a, b) => {
    const da = new Date(a.date).getTime();
    const db = new Date(b.date).getTime();
    return db - da; // newest first
  });
}

/** Get latest N news items (newest first). */
export function getLatestNews(limit: number): NewsItem[] {
  return sortNewestFirst(newsList).slice(0, limit);
}

/** Get all news (newest first). */
export function getAllNews(): NewsItem[] {
  return sortNewestFirst(newsList);
}

/** Format date for display (e.g. "28 Jan 2026"). */
export function formatNewsDate(dateStr: string): string {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
