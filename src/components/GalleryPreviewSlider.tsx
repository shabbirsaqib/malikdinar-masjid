"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { GalleryImage } from "@/data/gallery";

const SLIDE_INTERVAL_MS = 5000;

interface GalleryPreviewSliderProps {
  /** Array of slides; each slide is 5 photos. */
  slides: GalleryImage[][];
}

export default function GalleryPreviewSlider({ slides }: GalleryPreviewSliderProps) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const t = setInterval(() => {
      setSlideIndex((i) => (i + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(t);
  }, [slides.length]);

  if (slides.length === 0) return null;

  const currentSlide = slides[slideIndex] ?? [];

  return (
    <div className="mt-8">
      <Link
        href="/gallery"
        className="mb-3 inline-block text-sm font-medium text-primary-dark hover:underline"
      >
        From Gallery →
      </Link>
      <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-gray-100 shadow-sm">
        {/* Container size = 5 squares in a row — background photo size ke mutabiq */}
        <div className="relative w-full" style={{ aspectRatio: "5/1" }}>
          {slides.map((slide, si) => (
            <div
              key={si}
              className="absolute inset-0 grid grid-cols-5 gap-1 p-1 transition-opacity duration-500 ease-in-out sm:gap-2 sm:p-2"
              style={{
                opacity: si === slideIndex ? 1 : 0,
                zIndex: si === slideIndex ? 1 : 0,
              }}
              aria-hidden={si !== slideIndex}
            >
              {slide.map((img, ii) => (
                <div
                  key={`${img.src}-${si}-${ii}`}
                  className="relative aspect-square min-w-0 overflow-hidden rounded-lg bg-gray-200"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="absolute inset-0 h-full w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
        {slides.length > 1 && (
          <div
            className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 gap-1.5"
            role="tablist"
            aria-label="Gallery slides"
          >
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === slideIndex}
                aria-label={`Slide ${i + 1}`}
                className="h-1.5 w-1.5 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-dark"
                style={{
                  backgroundColor: i === slideIndex ? "var(--tw-color-primary-dark)" : "rgba(255,255,255,0.5)",
                }}
                onClick={() => setSlideIndex(i)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
