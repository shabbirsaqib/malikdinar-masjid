"use client";

import type { GalleryImage } from "@/data/gallery";

interface GalleryImageWithFallbackProps {
  img: GalleryImage;
}

export default function GalleryImageWithFallback({ img }: GalleryImageWithFallbackProps) {
  return (
    <div className="aspect-[4/3] overflow-hidden rounded-lg bg-gray-200 shadow-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={img.src}
        alt={img.alt}
        className="h-full w-full object-cover"
        onError={(e) => {
          const el = e.currentTarget;
          el.style.display = "none";
          const fallback = el.nextElementSibling as HTMLElement | null;
          if (fallback) fallback.classList.remove("hidden");
        }}
      />
      <div
        className="hidden flex h-full w-full min-h-[120px] items-center justify-center bg-gray-200 p-2 text-center text-sm text-gray-500"
        aria-hidden
      >
        {img.src.startsWith("/") ? `Add: public${img.src}` : "Photo"}
      </div>
    </div>
  );
}
