"use client";

import { useEffect, useState } from "react";

const SLIDES = [
  { src: "/images/masjid-hero.png", alt: "Masjid" },
  { src: "/images/hifzul-quran.png", alt: "Hifzul Quran" },
];

const INTERVAL_MS = 5000;

interface HeroSliderProps {
  children: React.ReactNode;
}

export default function HeroSlider({ children }: HeroSliderProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, INTERVAL_MS);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative flex min-h-[50vh] flex-col justify-center overflow-hidden bg-gray-800 px-4 py-12 sm:px-6 sm:py-16">
      {/* Slide backgrounds */}
      {SLIDES.map((slide, i) => (
        <div
          key={slide.src}
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-700 ease-in-out"
          style={{
            backgroundImage: `url(${slide.src})`,
            opacity: i === index ? 1 : 0,
            zIndex: 0,
          }}
          aria-hidden={i !== index}
        />
      ))}
      {/* Overlay - darker so text is clearer */}
      <div className="absolute inset-0 bg-black/60" aria-hidden />
      {/* Content */}
      <div className="relative z-10">{children}</div>
      {/* Dots */}
      <div
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2"
        role="tablist"
        aria-label="Hero slides"
      >
        {SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Slide ${i + 1}`}
            className="h-2 w-2 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent"
            style={{
              backgroundColor: i === index ? "white" : "rgba(255,255,255,0.4)",
            }}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}
