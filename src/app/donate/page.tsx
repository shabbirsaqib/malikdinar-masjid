import { bankDetails, siteConfig } from "@/lib/siteConfig";

const title = "Donate";
const description = `Support ${siteConfig.masjidName}, ${siteConfig.trustName} with your donation.`;

export const metadata = {
  title,
  description,
  openGraph: { title, description, url: "/donate" },
  twitter: { card: "summary_large_image" as const, title, description },
};

const whatsappUrl = `https://wa.me/${siteConfig.donateWhatsApp.replace(/\D/g, "")}`;
const donateHelpMessage = "I'd like help with making a donation.";

function DonateNowButton() {
  return (
    <a
      href="#bank-details"
      className="inline-flex items-center rounded-lg bg-primary px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-primary-dark"
    >
      Donate Now
    </a>
  );
}

const transparencyBullets = [
  "Masjid upkeep, utilities, and maintenance",
  "Five daily prayers and Jumu'ah facilities",
  "Islamic education and Quran classes",
  "Ramadan and community programs",
  "Charity and support for those in need",
];

export default function DonatePage() {
  return (
    <div className="min-h-0">
      {/* Big Donate CTA */}
      <section className="bg-primary/10 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Support {siteConfig.masjidName}
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Your donation helps us maintain the masjid, run programs, and serve the community.
          </p>
          <div className="mt-8">
            <DonateNowButton />
          </div>
        </div>
      </section>

      {/* Donation methods */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <h2 className="text-xl font-semibold text-gray-900">Ways to donate</h2>

        {/* Bank transfer */}
        <div
          id="bank-details"
          className="mt-8 scroll-mt-24 rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
        >
          <h3 className="text-lg font-semibold text-gray-900">Bank transfer</h3>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex gap-3">
              <dt className="w-28 shrink-0 font-medium text-gray-500">Bank</dt>
              <dd className="text-gray-900">{bankDetails.bankName}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-28 shrink-0 font-medium text-gray-500">Branch</dt>
              <dd className="text-gray-900">{bankDetails.branch}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-28 shrink-0 font-medium text-gray-500">Account name</dt>
              <dd className="text-gray-900">{bankDetails.accountName}</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-28 shrink-0 font-medium text-gray-500">Account number</dt>
              <dd className="font-mono text-gray-900">{bankDetails.accountNumber}</dd>
            </div>
            {bankDetails.iban && (
              <div className="flex gap-3">
                <dt className="w-28 shrink-0 font-medium text-gray-500">IBAN</dt>
                <dd className="font-mono text-gray-900">{bankDetails.iban}</dd>
              </div>
            )}
            {bankDetails.notes && (
              <div className="flex gap-3 pt-2">
                <dt className="w-28 shrink-0 font-medium text-gray-500">Notes</dt>
                <dd className="text-gray-600">{bankDetails.notes}</dd>
              </div>
            )}
          </dl>
        </div>

        {/* WhatsApp */}
        <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <h3 className="text-lg font-semibold text-gray-900">Need help?</h3>
          <p className="mt-2 text-sm text-gray-600">
            Contact us on WhatsApp for donation help or questions.
          </p>
          <a
            href={`${whatsappUrl}?text=${encodeURIComponent(donateHelpMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#20BD5A]"
          >
            <span aria-hidden>💬</span>
            WhatsApp for donation help
          </a>
        </div>

        {/* Trust transparency */}
        <div className="mt-10 border-t border-gray-200 pt-10">
          <h3 className="text-lg font-semibold text-gray-900">How your donation is used</h3>
          <p className="mt-2 text-sm text-gray-600">
            We use funds transparently for the masjid and community:
          </p>
          <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-gray-700">
            {transparencyBullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-gray-500">
            May Allah reward you for your generosity.
          </p>
        </div>
      </section>
    </div>
  );
}
