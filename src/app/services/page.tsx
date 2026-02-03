import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import HadithSlider from "@/components/HadithSlider";
import ServiceImage from "@/components/ServiceImage";

const title = "Services";
const description = `Programs and services offered by ${siteConfig.masjidName}, ${siteConfig.trustName}.`;

export const metadata = {
  title,
  description,
  openGraph: { title, description, url: "/services" },
  twitter: { card: "summary_large_image" as const, title, description },
};

const services = [
  { title: "Five daily prayers", description: "Congregational salah at the masjid." },
  { title: "Jumu'ah (Friday prayer)", description: "Weekly Friday sermon and prayer." },
  { title: "Islamic classes", description: "Quran and Islamic studies for children and adults." },
  { title: "Ramadan programs", description: "Taraweeh, iftar, and special activities." },
  { title: "Marriage & counselling", description: "Nikah and family support services." },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-3xl font-bold text-gray-900">Services</h1>
      <p className="mt-2 text-gray-600">
        Programs and activities we offer to the community.
      </p>

      {/* Hadith slider — below Services / programs text */}
      <div className="mt-10">
        <h2 className="mb-4 text-center text-lg font-semibold text-gray-800 sm:text-xl">
          Words of the Prophet ﷺ
        </h2>
        <HadithSlider />
      </div>

      {/* Featured project + NEW badge — above Hifzul Quran */}
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center rounded-lg bg-primary-dark px-4 py-2 text-sm font-semibold text-white shadow-sm">
          Featured project
        </span>
        <span className="inline-flex items-center rounded-md bg-red-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
          New
        </span>
      </div>

      {/* Hifzul Quran — bachon ke liye, with photo & parking */}
      <div className="mt-4 overflow-hidden rounded-xl border-2 border-primary-dark/15 bg-primary-light/10 shadow-lg">
        <div className="grid grid-cols-1 gap-0 sm:grid-cols-2 sm:gap-0">
          <div className="min-h-[220px] sm:min-h-0">
            <ServiceImage slug="hifzul-quran" alt="Hifzul Quran — Quran memorization for children" className="h-full min-h-[220px] w-full" />
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8">
            <h2 className="text-xl font-bold text-primary-dark sm:text-2xl">Hifzul Quran</h2>
            <p className="mt-2 text-gray-700">Quran memorization (Hifz) for children. Regular classes at the masjid.</p>
            <p className="mt-3 inline-flex items-center gap-2 rounded-lg bg-primary-dark/10 px-3 py-2 text-sm font-medium text-primary-dark">
              <span aria-hidden>🅿️</span> Parking lot available
            </p>
            <p className="mt-4 text-sm text-gray-600">
              For timings and registration, <Link href="/contact" className="font-medium text-primary-dark hover:underline">contact us</Link>.
            </p>
          </div>
        </div>
      </div>

      <ul className="mt-10 space-y-6">
        {services.map(({ title, description }) => (
          <li key={title} className="rounded-lg border border-primary-dark/15 bg-primary-light/10 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
            <p className="mt-2 text-gray-600">{description}</p>
          </li>
        ))}
      </ul>

      <p className="mt-10 text-gray-600">
        For timings and registration, please <Link href="/contact" className="text-primary-dark hover:underline">contact us</Link>.
      </p>
    </div>
  );
}
