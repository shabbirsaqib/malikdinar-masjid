/**
 * Gallery images — used on Home (slider) and Gallery page.
 * Add or change images here; put files in public/images/gallery/.
 */

export interface GalleryImage {
  src: string;
  alt: string;
}

/** Gallery images (same list on Home slider and Gallery page). Total 10. */
export const galleryImages: GalleryImage[] = [
  { src: "/images/masjid-hero.png", alt: "MalikDinar Masjid" },
  { src: "/images/hifzul-quran.png", alt: "Hifzul Quran" },
  { src: "/images/gallery/1.jpg", alt: "Gallery" },
  { src: "/images/gallery/2.jpg", alt: "Gallery" },
  { src: "/images/gallery/3.jpg", alt: "Gallery" },
  { src: "/images/gallery/4.jpg", alt: "Gallery" },
  { src: "/images/gallery/5.jpg", alt: "Gallery" },
  { src: "/images/gallery/6.jpg", alt: "Gallery" },
  { src: "/images/gallery/7.jpg", alt: "Gallery" },
  { src: "/images/gallery/8.jpg", alt: "Gallery" },
];

const PHOTOS_PER_SLIDE = 5;

/** Chunk into slides of 5 photos each (for home slider). */
export function getGalleryPreviewSlides(): GalleryImage[][] {
  const slides: GalleryImage[][] = [];
  for (let i = 0; i < galleryImages.length; i += PHOTOS_PER_SLIDE) {
    slides.push(galleryImages.slice(i, i + PHOTOS_PER_SLIDE));
  }
  return slides;
}
