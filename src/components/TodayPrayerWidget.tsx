import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import type { DayTimings, PrayerName } from "@/lib/aladhan";

const PRAYERS: PrayerName[] = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

function formatTime(t: string): string {
  if (!t || t === "--:--") return "—";
  const [h, m] = t.split(":").map(Number);
  if (Number.isNaN(h)) return t;
  const am = h < 12;
  const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${h12}:${String(m).padStart(2, "0")} ${am ? "AM" : "PM"}`;
}

interface TodayPrayerWidgetProps {
  timings: DayTimings;
}

export default function TodayPrayerWidget({ timings }: TodayPrayerWidgetProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white/95 shadow-sm backdrop-blur sm:max-w-md">
      <div className="border-b border-gray-100 px-4 py-3">
        <h3 className="text-sm font-semibold text-gray-700">Today&apos;s prayer times</h3>
        <p className="mt-0.5 text-xs text-gray-500">{timings.date}</p>
        <p className="mt-1 text-xs font-medium text-primary-dark">
          {siteConfig.city}, {siteConfig.country}
        </p>
      </div>
      <ul className="grid grid-cols-5 gap-px bg-gray-100 p-2">
        {PRAYERS.map((name) => (
          <li key={name} className="bg-white px-2 py-2.5 text-center">
            <p className="text-xs font-medium text-gray-500">{name}</p>
            <p className="mt-0.5 text-sm font-semibold tabular-nums text-gray-900">
              {formatTime(timings[name])}
            </p>
          </li>
        ))}
      </ul>
      <div className="border-t border-gray-100 px-4 py-2.5">
        <Link
          href="/prayer-times"
          className="text-xs font-medium text-primary-dark hover:underline"
        >
          Full timetable →
        </Link>
      </div>
    </div>
  );
}
