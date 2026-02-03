"use client";

import { useState } from "react";

/** Slug for contact photo filename: "Azhar TKPM" -> "azhar-tkpm" */
export function contactPhotoSlug(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-");
}

interface ContactPhotoProps {
  name: string;
  className?: string;
}

export default function ContactPhoto({ name, className = "" }: ContactPhotoProps) {
  const slug = contactPhotoSlug(name);
  const [ext, setExt] = useState<"jpg" | "png">("jpg");
  const [failed, setFailed] = useState(false);
  const size = 80;

  const tryPng = () => {
    if (ext === "jpg") setExt("png");
    else setFailed(true);
  };

  if (failed) {
    return (
      <div
        className={`flex shrink-0 items-center justify-center rounded-xl bg-gray-200 text-gray-500 text-xs ${className}`}
        style={{ width: size, height: size }}
        title={`Photo: add public/images/contact/${slug}.jpg or .png`}
      >
        Photo
      </div>
    );
  }

  return (
    <div className={`relative shrink-0 overflow-hidden rounded-xl bg-gray-200 ${className}`} style={{ width: size, height: size }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/images/contact/${slug}.${ext}`}
        alt={name}
        width={size}
        height={size}
        className="h-full w-full object-cover"
        onError={tryPng}
      />
    </div>
  );
}
