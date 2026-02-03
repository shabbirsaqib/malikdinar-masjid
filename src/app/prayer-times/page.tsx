import { fetchTodayTimings, fetchMonthTimings } from "@/lib/aladhan";
import { fallbackToday, getFallbackMonth } from "@/lib/fallbackPrayerTimes";
import { siteConfig } from "@/lib/siteConfig";
import NextPrayerCountdown from "@/components/NextPrayerCountdown";
import SharePrayerTimes from "@/components/SharePrayerTimes";
import type { DayTimings, PrayerName } from "@/lib/aladhan";

const title = "Prayer Times";
const description = "Daily prayer times (salah) for the masjid. Adhan times for Ota, Gunma, Japan.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, url: "/prayer-times" },
  twitter: { card: "summary_large_image" as const, title, description },
};

const PRAYERS: PrayerName[] = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

function formatTimeForDisplay(t: string): string {
  if (!t || t === "--:--") return "—";
  const [h, m] = t.split(":").map(Number);
  if (Number.isNaN(h)) return t;
  const am = h < 12;
  const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${h12}:${String(m).padStart(2, "0")} ${am ? "AM" : "PM"}`;
}

async function getPrayerData(): Promise<{
  today: DayTimings;
  month: DayTimings[];
  fromApi: boolean;
}> {
  const today = await fetchTodayTimings();
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();
  const monthData = await fetchMonthTimings(month, year);

  if (today && monthData.length > 0) {
    return { today, month: monthData, fromApi: true };
  }

  return {
    today: today ?? fallbackToday,
    month: monthData.length > 0 ? monthData : getFallbackMonth(month, year),
    fromApi: false,
  };
}

export default async function PrayerTimesPage() {
  const { today, month, fromApi } = await getPrayerData();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-3xl font-bold text-gray-900">Prayer Times</h1>
      <p className="mt-2 text-gray-600">
        {siteConfig.city}, {siteConfig.country}. Times are Adhan (call to prayer).
      </p>

      {!fromApi && (
        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          We couldn’t load live times right now. Showing sample times—please check back later or confirm at the masjid.
        </div>
      )}

      {/* Next prayer countdown */}
      <div className="mt-6">
        <NextPrayerCountdown timings={today} />
      </div>

      {/* Friday (Jumu'ah) prayer — theme green prominent section */}
      <section className="mt-8 overflow-hidden rounded-xl border-2 border-primary-dark bg-primary-dark px-5 py-6 text-white shadow-lg sm:px-6">
        <h2 className="text-lg font-semibold uppercase tracking-wide text-white">Jumu&apos;ah (Friday) Prayer</h2>
        <p className="mt-1 text-sm text-white/80">Every Friday at the masjid</p>
        <div className="mt-4 flex flex-wrap items-baseline gap-6 gap-y-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-white/70">Adhan</p>
            <p className="text-2xl font-bold tabular-nums text-white sm:text-3xl">{siteConfig.jummahTime}</p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-white/70">Khutbah &amp; Salah</p>
            <p className="text-lg font-semibold text-white">After Adhan</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-white/90">
          Join us for the weekly Jumu&apos;ah prayer. Please arrive early. Wudu and parking available.
        </p>
        <div className="mt-4 flex justify-center border-t border-white/20 pt-4">
          <SharePrayerTimes timings={today} mode="jummah" variant="dark" buttonLabel="Share timing" />
        </div>
      </section>

      {/* Today timings card */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">Today — {today.date}</h2>
        <p className="mt-1 text-sm font-medium text-primary-dark">
          {siteConfig.city}, {siteConfig.country}
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {PRAYERS.map((name) => (
            <div
              key={name}
              className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-center shadow-sm"
            >
              <p className="text-sm font-medium text-gray-500">{name}</p>
              <p className="mt-1 text-lg font-semibold tabular-nums text-gray-900">
                {formatTimeForDisplay(today[name])}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-center">
          <SharePrayerTimes timings={today} buttonLabel="Share timing" />
        </div>
      </section>

      {/* Daily table (today’s Adhan times) */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold text-gray-900">Today’s Adhan times</h2>
        <div className="mt-3 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-4 py-3 text-left text-sm font-semibold text-gray-900 sm:px-6">
                  Prayer
                </th>
                <th scope="col" className="px-4 py-3 text-left text-sm font-semibold text-gray-900 sm:px-6">
                  Adhan
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {PRAYERS.map((name) => (
                <tr key={name}>
                  <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-gray-900 sm:px-6">
                    {name}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-sm tabular-nums text-gray-600 sm:px-6">
                    {formatTimeForDisplay(today[name])}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Monthly table + PDF download */}
      <section className="mt-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Monthly timetable</h2>
            <p className="mt-1 flex items-center gap-2 text-sm text-gray-600">
              <span className="font-medium text-primary-dark">{siteConfig.masjidName}</span>
              <span>—</span>
              <span>{new Date().toLocaleString("default", { month: "long", year: "numeric" })}</span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <SharePrayerTimes timings={today} buttonLabel="Share on Social" />
            <a
              href={`/api/prayer-times-pdf?month=${new Date().getMonth() + 1}&year=${new Date().getFullYear()}`}
              download
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary-dark"
            >
              <span aria-hidden>↓</span>
              Download PDF (A4)
            </a>
          </div>
        </div>
        <div className="mt-4 overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="sticky left-0 z-10 min-w-[3rem] bg-gray-50 px-3 py-2 text-left font-semibold text-gray-900">
                  Day
                </th>
                <th scope="col" className="px-3 py-2 text-left font-semibold text-gray-900">Fajr</th>
                <th scope="col" className="px-3 py-2 text-left font-semibold text-gray-900">Dhuhr</th>
                <th scope="col" className="px-3 py-2 text-left font-semibold text-gray-900">Asr</th>
                <th scope="col" className="px-3 py-2 text-left font-semibold text-gray-900">Maghrib</th>
                <th scope="col" className="px-3 py-2 text-left font-semibold text-gray-900">Isha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {month.map((row) => {
                const isToday = row.day === today.day;
                return (
                  <tr key={row.day}>
                    <td
                      className={`sticky left-0 z-10 min-w-[3rem] px-3 py-2 font-medium ${isToday ? "bg-primary-dark text-white" : "bg-inherit text-gray-900"}`}
                    >
                      {row.day}
                    </td>
                    <td
                      className={`whitespace-nowrap px-3 py-2 tabular-nums ${isToday ? "bg-primary/5 text-gray-700" : "text-gray-600"}`}
                    >
                      {row.Fajr}
                    </td>
                    <td
                      className={`whitespace-nowrap px-3 py-2 tabular-nums ${isToday ? "bg-primary/5 text-gray-700" : "text-gray-600"}`}
                    >
                      {row.Dhuhr}
                    </td>
                    <td
                      className={`whitespace-nowrap px-3 py-2 tabular-nums ${isToday ? "bg-primary/5 text-gray-700" : "text-gray-600"}`}
                    >
                      {row.Asr}
                    </td>
                    <td
                      className={`whitespace-nowrap px-3 py-2 tabular-nums ${isToday ? "bg-primary/5 text-gray-700" : "text-gray-600"}`}
                    >
                      {row.Maghrib}
                    </td>
                    <td
                      className={`whitespace-nowrap px-3 py-2 tabular-nums ${isToday ? "bg-primary/5 text-gray-700" : "text-gray-600"}`}
                    >
                      {row.Isha}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
