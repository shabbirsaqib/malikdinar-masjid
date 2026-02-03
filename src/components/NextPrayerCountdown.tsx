"use client";

import { useEffect, useState } from "react";
import type { DayTimings, PrayerName } from "@/lib/aladhan";

const PRAYER_ORDER: PrayerName[] = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

function parseTimeHM(time: string): { h: number; m: number } | null {
  if (!time || time === "--:--") return null;
  const [h, m] = time.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  return { h, m };
}

function timeToMinutes(h: number, m: number): number {
  return h * 60 + m;
}

function formatCountdown(ms: number): string {
  if (ms <= 0) return "0h 0m 0s";
  const s = Math.floor(ms / 1000) % 60;
  const m = Math.floor(ms / 60000) % 60;
  const h = Math.floor(ms / 3600000);
  return `${h}h ${m}m ${s}s`;
}

interface NextPrayerCountdownProps {
  timings: DayTimings;
}

export default function NextPrayerCountdown({ timings }: NextPrayerCountdownProps) {
  const [now, setNow] = useState<Date>(() => new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  if (!mounted) {
    return (
      <div className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-500">
        Next prayer: —
      </div>
    );
  }

  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  let nextName: string | null = null;
  let nextMinutes: number | null = null;

  for (const name of PRAYER_ORDER) {
    const t = timings[name];
    if (typeof t !== "string") continue;
    const parsed = parseTimeHM(t);
    if (!parsed) continue;
    const mins = timeToMinutes(parsed.h, parsed.m);
    if (mins > nowMinutes) {
      nextName = name;
      nextMinutes = mins;
      break;
    }
  }

  if (nextName === null || nextMinutes === null) {
    nextName = "Fajr";
    const parsed = parseTimeHM(timings.Fajr);
    nextMinutes = parsed ? timeToMinutes(parsed.h, parsed.m) + 24 * 60 : 0;
  }

  const diffMs =
    (nextMinutes - nowMinutes) * 60 * 1000 -
    now.getSeconds() * 1000 -
    now.getMilliseconds();
  const countdown = formatCountdown(Math.max(0, diffMs));

  return (
    <div className="rounded-lg border border-primary/30 bg-primary/5 px-4 py-3">
      <p className="text-sm font-medium text-gray-700">
        Next: <span className="text-primary-dark">{nextName}</span>
      </p>
      <p className="mt-1 text-lg font-semibold tabular-nums text-primary-dark">
        {countdown}
      </p>
    </div>
  );
}
