"use client";

import { useEffect, useState } from "react";

const HADITHS = [
  {
    arabic: "إِنَّ مِنْ أَحَبِّكُمْ إِلَيَّ أَحْسَنَكُمْ أَخْلَاقًا",
    english: "The best among you are those who have the best character.",
    japanese: "あなた方のうち最も優れている者は、最も立派な品性の持ち主である。",
    ref: "Bukhari",
  },
  {
    arabic: "وَاللَّهُ رَفِيقٌ يُحِبُّ الرِّفْقَ فِي الْأَمْرِ كُلِّهِ",
    english: "Allah is gentle and loves gentleness in all matters.",
    japanese: "アッラーは優しく、あらゆることに優しさを愛される。",
    ref: "Bukhari & Muslim",
  },
  {
    arabic: "طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ",
    english: "Seeking knowledge is an obligation upon every Muslim.",
    japanese: "知識を求めることは、すべてのムスリムに課された義務である。",
    ref: "Ibn Majah",
  },
  {
    arabic: "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ",
    english: "The strong man is not the one who wrestles, but the one who controls himself when angry.",
    japanese: "強い者とは力自慢ではなく、怒りのときに自分を抑えられる者である。",
    ref: "Bukhari & Muslim",
  },
  {
    arabic: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
    english: "Whoever believes in Allah and the Last Day, let him speak good or remain silent.",
    japanese: "アッラーと最後の日を信じる者は、良いことを言うか、黙っていなさい。",
    ref: "Bukhari & Muslim",
  },
];

const INTERVAL_MS = 8000;

export default function HadithSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % HADITHS.length);
    }, INTERVAL_MS);
    return () => clearInterval(t);
  }, []);

  const h = HADITHS[index];

  return (
    <section
      className="relative overflow-hidden rounded-2xl border border-primary-dark/20 bg-gradient-to-br from-primary-dark via-primary-dark to-teal-900 px-6 py-10 shadow-xl sm:px-10 sm:py-14"
      aria-label="Hadith slides"
    >
      {/* Decorative corner */}
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-white/5"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-16 -left-16 h-32 w-32 rounded-full bg-white/5"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        {/* Arabic */}
        <p
          className="text-2xl font-medium leading-relaxed text-white/95 sm:text-3xl"
          dir="rtl"
          lang="ar"
        >
          {h.arabic}
        </p>

        {/* Divider */}
        <div className="mx-auto my-6 h-px w-24 bg-white/30" aria-hidden />

        {/* English */}
        <p className="text-lg font-medium leading-relaxed text-white sm:text-xl">
          {h.english}
        </p>

        {/* Japanese */}
        <p
          className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg"
          lang="ja"
        >
          {h.japanese}
        </p>

        {/* Reference */}
        <p className="mt-5 text-sm font-medium uppercase tracking-wider text-white/70">
          — {h.ref}
        </p>
      </div>

      {/* Dots */}
      <div
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2"
        role="tablist"
        aria-label="Hadith slides"
      >
        {HADITHS.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Hadith ${i + 1}`}
            className="h-2.5 w-2.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-dark"
            style={{
              backgroundColor: i === index ? "white" : "rgba(255,255,255,0.35)",
              transform: i === index ? "scale(1.2)" : "scale(1)",
            }}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}
