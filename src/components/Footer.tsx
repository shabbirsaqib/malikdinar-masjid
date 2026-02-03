import Link from "next/link";
import { siteConfig, contactList } from "@/lib/siteConfig";
import InquiryForm from "@/components/InquiryForm";

const mapQuery = encodeURIComponent(`${siteConfig.address}, ${siteConfig.country}`);
const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/20 bg-primary-dark text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* Find us: Map (left) + Inquiry form (right) - height form ke mutabiq */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90 mb-4">Find us & Inquiry</h3>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-stretch">
            <div className="min-h-[360px] w-full overflow-hidden rounded-lg border border-white/20 bg-gray-200 lg:min-h-[400px]">
              <iframe
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="MalikDinar Masjid location on Google Maps"
              />
            </div>
            <div className="w-full self-start rounded-lg border border-white/20 bg-white">
              <InquiryForm />
            </div>
          </div>
          <p className="mt-2 text-xs text-white/80">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:underline"
            >
              Open in Google Maps
            </a>
          </p>
        </div>

        {/* NAP: Name, Address, Phone — for SEO and consistency */}
        <div className="mt-10 rounded-lg border border-white/20 bg-white/5 p-6">
          <h2 className="sr-only">Name, Address, Phone</h2>
          <p className="font-semibold text-white">{siteConfig.masjidName}</p>
          <p className="text-sm text-white/90">{siteConfig.trustName}</p>
          <p className="mt-2 text-white/90">{siteConfig.address}</p>
          <p className="text-white/90">{siteConfig.addressJa}</p>
          <p className="mt-2">
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:underline"
            >
              {siteConfig.whatsappDisplay}
            </a>
          </p>
        </div>

        {/* Address, WhatsApp, Quick links - one row */}
        <div className="mt-8 grid gap-8 border-t border-white/20 pt-8 sm:grid-cols-3">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">Address</h3>
            <p className="mt-2 text-white/90">{siteConfig.address}</p>
            <p className="mt-2 text-white/90">{siteConfig.addressJa}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">Contact us</h3>
            <ul className="mt-2 space-y-2">
              {contactList.map((c) => (
                <li key={c.number} className="flex items-center gap-1.5 flex-wrap">
                  <a
                    href={`https://wa.me/${c.number}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:underline"
                  >
                    {c.name}: {c.display}
                  </a>
                  <span className="inline-flex flex-wrap gap-0.5">
                    {c.langs.map((lang) => (
                      <span
                        key={lang}
                        className="rounded bg-white/20 px-1.5 py-0.5 text-xs font-medium text-white"
                        title={lang === "HI" ? "Hindi" : lang === "UR" ? "Urdu" : lang === "TA" ? "Tamil" : lang === "JA" ? "Japanese" : lang === "EN" ? "English" : "Malayalam"}
                      >
                        {lang}
                      </span>
                    ))}
                  </span>
                  <a
                    href={`https://wa.me/${c.number}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 text-white/90 hover:text-white"
                    aria-label={`WhatsApp ${c.name}`}
                  >
                    <WhatsAppIcon className="shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">Quick links</h3>
            <ul className="mt-2 space-y-1">
              <li><Link href="/prayer-times" className="text-white/90 hover:text-white hover:underline">Prayer Times</Link></li>
              <li><Link href="/donate" className="text-white/90 hover:text-white hover:underline">Donate</Link></li>
              <li><Link href="/services" className="text-white/90 hover:text-white hover:underline">Services</Link></li>
              <li><Link href="/news" className="text-white/90 hover:text-white hover:underline">Latest News</Link></li>
              <li><Link href="/contact" className="text-white/90 hover:text-white hover:underline">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/20 pt-6 text-center text-sm text-white/80">
          <p>© {new Date().getFullYear()} {siteConfig.trustName}. All rights reserved.</p>
          <p className="mt-3">
            Proudly made by{" "}
            <a
              href="https://www.hussain.co.jp"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white hover:underline"
            >
              HUSSAIN LLC JAPAN
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
