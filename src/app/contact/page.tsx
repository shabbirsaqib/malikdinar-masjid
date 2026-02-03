import Link from "next/link";
import { siteConfig, contactList } from "@/lib/siteConfig";
import { fetchTodayTimings } from "@/lib/aladhan";
import { fallbackToday } from "@/lib/fallbackPrayerTimes";
import ContactPhoto from "@/components/ContactPhoto";
import HadithSlider from "@/components/HadithSlider";
import TodayPrayerWidget from "@/components/TodayPrayerWidget";
import NextPrayerCountdown from "@/components/NextPrayerCountdown";
import SharePrayerTimes from "@/components/SharePrayerTimes";

const title = "Contact";
const description = `Get in touch with ${siteConfig.masjidName}, ${siteConfig.trustName}. Address, WhatsApp, and visit.`;

export const metadata = {
  title,
  description,
  openGraph: { title, description, url: "/contact" },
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

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default async function ContactPage() {
  const today = await getTodayTimings();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-3xl font-bold text-gray-900">Contact</h1>
      <p className="mt-2 text-gray-600">
        Reach us by phone, WhatsApp, or visit in person.
      </p>

      {/* NAP: Name, Address, Phone — for SEO and visitors */}
      <section className="mt-8 rounded-lg border border-gray-200 bg-gray-50 p-6" aria-label="Name, address, and phone">
        <h2 className="sr-only">Name, Address, Phone</h2>
        <p className="font-semibold text-gray-900">{siteConfig.masjidName}</p>
        <p className="text-sm text-gray-600">{siteConfig.trustName}</p>
        <p className="mt-2 text-gray-700">{siteConfig.address}</p>
        <p className="text-gray-700">{siteConfig.addressJa}</p>
        <p className="mt-2">
          <a
            href={`https://wa.me/${siteConfig.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary-dark hover:underline"
          >
            {siteConfig.whatsappDisplay}
          </a>
        </p>
      </section>

      {/* Hadith slider — above Address */}
      <div className="mt-10">
        <h2 className="mb-4 text-center text-lg font-semibold text-gray-800 sm:text-xl">
          Words of the Prophet ﷺ
        </h2>
        <HadithSlider />
      </div>

      <div className="mt-10">
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">Contact us</h2>
          <p className="mt-1 text-sm text-gray-500">Tap name or WhatsApp icon to chat</p>
          <ul className="mt-4 space-y-4">
            {contactList.map((c) => (
              <li key={c.number} className="flex items-center gap-4">
                <ContactPhoto name={c.name} />
                <div className="min-w-0 flex-1">
                  <a
                    href={`https://wa.me/${c.number}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary-dark hover:underline"
                  >
                    {c.name}: {c.display}
                  </a>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {c.langs.map((lang) => (
                      <span
                        key={lang}
                        className="rounded bg-gray-100 px-1.5 py-0.5 text-xs font-medium text-gray-600"
                        title={lang === "HI" ? "Hindi" : lang === "UR" ? "Urdu" : lang === "TA" ? "Tamil" : lang === "JA" ? "Japanese" : lang === "EN" ? "English" : "Malayalam"}
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
                <a
                  href={`https://wa.me/${c.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-primary-dark hover:text-primary-dark/80"
                  aria-label={`WhatsApp ${c.name}`}
                >
                  <WhatsAppIcon />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-semibold text-gray-900">Opening hours</h2>
        <p className="mt-2 text-gray-600">
          Masjid is open for all five daily prayers. Office hours: 9 AM – 5 PM (Mon–Fri).
        </p>
      </div>

      {/* Address + today's timings + remaining time — sabse neeche */}
      <div className="mt-10 rounded-lg border border-primary-dark/15 bg-primary-light/10 p-6 shadow-sm sm:p-8">
        <h2 className="text-lg font-semibold text-gray-900">Address & today&apos;s prayer times</h2>
        <p className="mt-2 text-gray-600">{siteConfig.address}</p>
        <p className="mt-2 text-gray-600">{siteConfig.addressJa}</p>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-stretch sm:gap-6">
          <div className="min-w-0 flex-1">
            <TodayPrayerWidget timings={today} />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <NextPrayerCountdown timings={today} />
            <div className="rounded-lg border border-primary-dark/30 bg-primary-dark px-4 py-4 text-white shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-white/90">Jumu&apos;ah (Friday)</p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-white">{siteConfig.jummahTime}</p>
              <p className="mt-0.5 text-xs text-white/80">Adhan · Every Friday</p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <SharePrayerTimes timings={today} />
        </div>
        <p className="mt-3 text-sm text-gray-600">
          <Link href="/prayer-times" className="font-medium text-primary-dark hover:underline">
            Full prayer timetable →
          </Link>
        </p>
      </div>
    </div>
  );
}
