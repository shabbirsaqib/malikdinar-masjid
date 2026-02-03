import Link from "next/link";
import { fetchTodayTimings } from "@/lib/aladhan";
import { fallbackToday } from "@/lib/fallbackPrayerTimes";
import { siteConfig } from "@/lib/siteConfig";
import { getLatestNews, formatNewsDate } from "@/data/news";
import HeroSlider from "@/components/HeroSlider";
import TodayPrayerWidget from "@/components/TodayPrayerWidget";
import GalleryPreviewSlider from "@/components/GalleryPreviewSlider";
import { getGalleryPreviewSlides } from "@/data/gallery";

const title = "Home";
const description = `${siteConfig.masjidName}, ${siteConfig.trustName}. Prayer times, services, and community.`;

export const metadata = {
  title,
  description,
  openGraph: { title, description, url: "/" },
  twitter: { card: "summary_large_image" as const, title, description },
};

async function getTodayTimings() {
  try {
    const today = await fetchTodayTimings();
    return today ?? fallbackToday;
  } catch {
    return fallbackToday;
  }
}

export default async function HomePage() {
  const today = await getTodayTimings();

  return (
    <div className="min-h-0">
      {/* Hero: slider (masjid + Hifzul Quran), overlay, logo, buttons */}
      <HeroSlider>
        <div className="mx-auto w-full max-w-3xl text-center text-white">
          <div className="flex justify-center">
            <img
              src="/images/logo_Images/logo_ImgID1.png"
              alt={`${siteConfig.masjidName} logo`}
              width={120}
              height={120}
              className="h-28 w-28 object-contain drop-shadow-lg sm:h-32 sm:w-32"
              loading="eager"
            />
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            {siteConfig.masjidName}
          </h1>
          <p className="mt-2 text-lg text-white/80 sm:text-xl">
            {siteConfig.trustName}
          </p>
          <p className="mt-4 text-lg text-white/90 sm:text-xl">
            A house of worship and community.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/prayer-times"
              className="inline-flex items-center rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-gray-900 shadow-sm hover:bg-gray-100"
            >
              View Prayer Times
            </Link>
            <Link
              href="/donate"
              className="inline-flex items-center rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white shadow-sm hover:bg-red-700 transition-colors"
            >
              Donate Now
            </Link>
          </div>
        </div>
      </HeroSlider>

      {/* Today's prayer + Jummah timing */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 -mt-12 sm:px-6 sm:-mt-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-stretch sm:justify-center">
          <TodayPrayerWidget timings={today} />
          <div className="rounded-xl border-2 border-primary-dark bg-primary-dark shadow-lg sm:w-56 sm:min-w-[14rem]">
            <div className="border-b border-white/20 px-4 py-3">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Jumu&apos;ah (Friday) Prayer</h3>
              <p className="mt-0.5 text-xs text-white/80">Every Friday</p>
            </div>
            <div className="p-5 text-center">
              <p className="text-3xl font-bold tabular-nums text-white">{siteConfig.jummahTime}</p>
              <p className="mt-1 text-xs font-medium text-white/90">Adhan</p>
              <p className="mt-3 text-xs text-white/80">Khutbah &amp; Salah</p>
            </div>
            <div className="border-t border-white/20 px-4 py-2.5">
              <Link
                href="/prayer-times"
                className="text-xs font-medium text-white hover:underline"
              >
                Full timetable →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal quick links */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <nav className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm">
          <Link href="/prayer-times" className="text-primary-dark hover:text-primary hover:underline">
            Prayer Times
          </Link>
          <Link href="/donate" className="text-primary-dark hover:text-primary hover:underline">
            Donate
          </Link>
          <Link href="/services" className="text-primary-dark hover:text-primary hover:underline">
            Services
          </Link>
          <Link href="/gallery" className="text-primary-dark hover:text-primary hover:underline">
            Gallery
          </Link>
          <Link href="/contact" className="text-primary-dark hover:text-primary hover:underline">
            Contact
          </Link>
          <Link
            href="/donate"
            className="inline-flex items-center justify-center rounded-md bg-red-600 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-white hover:bg-red-700 transition-colors"
          >
            Donate Now
          </Link>
        </nav>
        <GalleryPreviewSlider slides={getGalleryPreviewSlides()} />
      </section>

      {/* At a glance + Latest News — beech main, Find us say pehle */}
      <section className="border-t border-gray-200 bg-gray-50/80 py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-xl font-semibold text-gray-900 sm:text-2xl">
            At a glance
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-primary-dark/15 bg-primary/5 p-5 shadow-sm">
              <p className="text-sm font-semibold text-primary-dark">Five daily prayers</p>
              <p className="mt-1 text-sm text-gray-600">Congregational salah at the masjid.</p>
            </div>
            <div className="rounded-xl border border-primary-dark/15 bg-primary/5 p-5 shadow-sm">
              <p className="text-sm font-semibold text-primary-dark">Jumu&apos;ah</p>
              <p className="mt-1 text-sm text-gray-600">Friday prayer — Adhan {siteConfig.jummahTime}. Every week.</p>
            </div>
            <div className="rounded-xl border border-primary-dark/15 bg-primary/5 p-5 shadow-sm">
              <p className="text-sm font-semibold text-primary-dark">Hifzul Quran</p>
              <p className="mt-1 text-sm text-gray-600">Quran memorization for children. Parking available.</p>
            </div>
            <div className="rounded-xl border border-primary-dark/15 bg-primary/5 p-5 shadow-sm">
              <p className="text-sm font-semibold text-primary-dark">Community</p>
              <p className="mt-1 text-sm text-gray-600">Islamic classes, Ramadan programs, and more.</p>
            </div>
          </div>

          <div className="mt-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-gray-900">Latest News</h2>
              <Link
                href="/news"
                className="text-sm font-medium text-primary-dark hover:underline"
              >
                View all →
              </Link>
            </div>
            <ul className="mt-4 space-y-3">
              {getLatestNews(5).map((item) => (
                <li key={item.id}>
                  <Link
                    href="/news"
                    className="block rounded-lg border border-primary-dark/15 bg-white p-4 shadow-sm transition hover:bg-primary/5"
                  >
                    <p className="text-xs font-medium text-primary-dark">
                      {formatNewsDate(item.date)}
                    </p>
                    <p className="mt-1 font-medium text-gray-900">{item.title}</p>
                    <p className="mt-1 line-clamp-2 text-sm text-gray-600">{item.excerpt}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
