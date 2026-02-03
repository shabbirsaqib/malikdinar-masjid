"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/lib/siteConfig";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/prayer-times", label: "Prayer Times" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/news", label: "Latest News" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6" aria-label="Main navigation">
        <Link href="/" className="text-xl font-semibold text-primary-dark shrink-0">
          {siteConfig.masjidName}
        </Link>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-md text-gray-600 sm:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="main-menu"
        >
          <span className="sr-only">Menu</span>
          <svg className="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <div
          id="main-menu"
          className={`absolute left-0 right-0 top-full border-b border-gray-200 bg-white sm:static sm:flex sm:border-0 sm:bg-transparent ${open ? "block" : "hidden"}`}
        >
          <ul className="flex flex-col gap-0 sm:flex-row sm:items-center sm:gap-6 px-4 py-4 sm:px-0 sm:py-0">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="block py-2 text-primary-dark hover:text-primary hover:underline sm:py-0"
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="pt-2 sm:pt-0 sm:ml-2">
              <Link
                href="/donate"
                className="inline-flex items-center justify-center rounded-md bg-red-600 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-white hover:bg-red-700 transition-colors"
                onClick={() => setOpen(false)}
              >
                Donate Now
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
