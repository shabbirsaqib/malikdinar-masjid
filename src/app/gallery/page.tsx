import { siteConfig } from "@/lib/siteConfig";
import { galleryImages } from "@/data/gallery";
import GalleryImageWithFallback from "@/components/GalleryImageWithFallback";

const title = "Gallery";
const description = `Photos and events at ${siteConfig.masjidName}, ${siteConfig.trustName}.`;

export const metadata = {
  title,
  description,
  openGraph: { title, description, url: "/gallery" },
  twitter: { card: "summary_large_image" as const, title, description },
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <h1 className="text-3xl font-bold text-gray-900">Gallery</h1>
      <p className="mt-2 text-gray-600">
        Glimpses of our masjid, events, and community activities.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {galleryImages.map((img, i) => (
          <GalleryImageWithFallback key={`${img.src}-${i}`} img={img} />
        ))}
      </div>
    </div>
  );
}
