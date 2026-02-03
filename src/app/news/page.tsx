import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { getAllNews, formatNewsDate } from "@/data/news";
import ShareNewsButton from "@/components/ShareNewsButton";

const title = "Latest News";
const description = `News and announcements from ${siteConfig.masjidName}, ${siteConfig.trustName}.`;

export const metadata = {
  title,
  description,
  openGraph: { title, description, url: "/news" },
  twitter: { card: "summary_large_image" as const, title, description },
};

const whatsappNewsUrl = `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Assalamu alaikum. I would like to submit news/announcement for the masjid website:\n\n[Write your news here — title, date, and short description]")}`;

export default function NewsPage() {
  const news = getAllNews();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-3xl font-bold text-gray-900">Latest News</h1>
      <p className="mt-2 text-gray-600">
        Announcements and updates from {siteConfig.masjidName}.
      </p>

      {/* Submit news — easy & friendly */}
      <section className="mt-8 rounded-xl border-2 border-primary-dark/20 bg-primary-light/10 p-6 shadow-sm sm:p-8">
        <h2 className="text-lg font-semibold text-gray-900">Submit news</h2>
        <p className="mt-2 text-gray-700">
          Have an event, announcement, or update to share? Send it to us via WhatsApp. We&apos;ll review and publish it on the website. Simple and free.
        </p>
        <a
          href={whatsappNewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:opacity-90"
        >
          <span aria-hidden>📱</span>
          Send news via WhatsApp
        </a>
        <p className="mt-3 text-xs text-gray-600">
          Include: title, date (if event), and a short description. We&apos;ll add it to the site.
        </p>
      </section>

      {/* All news list */}
      <section className="mt-10">
        <h2 className="text-lg font-semibold text-gray-900">All news</h2>
        <ul className="mt-4 space-y-4">
          {news.length === 0 ? (
            <li className="rounded-lg border border-gray-200 bg-white p-6 text-center text-gray-500">
              No news yet. Submit news via WhatsApp above.
            </li>
          ) : (
            news.map((item) => (
              <li
                key={item.id}
                className="rounded-lg border border-primary-dark/15 bg-primary/5 p-5 shadow-sm"
              >
                <p className="text-xs font-medium uppercase tracking-wider text-primary-dark">
                  {formatNewsDate(item.date)}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-gray-700">{item.excerpt}</p>
                {item.body && (
                  <p className="mt-3 text-sm text-gray-600">{item.body}</p>
                )}
                <div className="mt-4 flex items-center justify-end">
                  <ShareNewsButton item={item} />
                </div>
              </li>
            ))
          )}
        </ul>
      </section>

      <p className="mt-10 text-sm text-gray-600">
        <Link href="/" className="font-medium text-primary-dark hover:underline">
          ← Back to Home
        </Link>
      </p>
    </div>
  );
}
