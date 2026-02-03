"use client";

import { useState } from "react";

/** Service photo — tries .jpg then .png, shows placeholder if missing */
export default function ServiceImage({
  slug,
  alt,
  className = "",
}: {
  slug: string;
  alt: string;
  className?: string;
}) {
  const [ext, setExt] = useState<"jpg" | "png">("jpg");
  const [failed, setFailed] = useState(false);

  const tryPng = () => {
    if (ext === "jpg") setExt("png");
    else setFailed(true);
  };

  if (failed) {
    return (
      <div
        className={`flex min-h-[220px] items-center justify-center rounded-lg bg-gray-200 text-gray-500 ${className}`}
        title={`Photo: add public/images/services/${slug}.jpg or .png`}
      >
        <span className="text-sm">Add photo: images/services/{slug}.jpg</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-lg bg-gray-200 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/images/services/${slug}.${ext}`}
        alt={alt}
        className="h-full w-full object-cover min-h-[220px]"
        onError={tryPng}
      />
    </div>
  );
}
