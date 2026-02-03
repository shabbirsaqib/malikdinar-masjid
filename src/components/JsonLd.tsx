import { siteConfig, getBaseUrl } from "@/lib/siteConfig";

/**
 * JSON-LD structured data: Organization + Place (mosque).
 * Renders in layout for SEO / rich results.
 */
export default function JsonLd() {
  const baseUrl = getBaseUrl();

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.masjidName,
    alternateName: siteConfig.trustName,
    url: baseUrl,
    logo: `${baseUrl}/images/logo_Images/logo_ImgID1.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.replace(/^〒[\d-]+\s*/, ""),
      addressLocality: siteConfig.city,
      addressCountry: siteConfig.country,
      postalCode: siteConfig.address.match(/〒([\d-]+)/)?.[1] ?? "",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.whatsappDisplay,
      contactType: "customer service",
      areaServed: siteConfig.country,
      availableLanguage: ["English", "Hindi", "Urdu", "Tamil", "Japanese", "Malayalam"],
    },
  };

  const place = {
    "@context": "https://schema.org",
    "@type": "Place",
    "@id": `${baseUrl}/#place`,
    name: siteConfig.masjidName,
    description: "Islamic mosque and community center. Five daily prayers, Jumu'ah, and programs.",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.replace(/^〒[\d-]+\s*/, ""),
      addressLocality: siteConfig.city,
      addressCountry: siteConfig.country,
      postalCode: siteConfig.address.match(/〒([\d-]+)/)?.[1] ?? "",
    },
    telephone: siteConfig.whatsappDisplay,
    url: baseUrl,
    image: `${baseUrl}/images/masjid-hero.png`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(place) }}
      />
    </>
  );
}
