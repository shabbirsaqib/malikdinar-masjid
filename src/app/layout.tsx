import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";
import JsonLd from "@/components/JsonLd";
import { getBaseUrl } from "@/lib/siteConfig";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: "MalikDinar Masjid | Japan Malyali Trust",
    template: "%s | MalikDinar Masjid",
  },
  description: "MalikDinar Masjid, Japan Malyali Trust. Prayer times, services, donations, and community.",
  keywords: ["masjid", "mosque", "prayer times", "donate", "Islamic center", "Ota", "Gunma", "Japan"],
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "MalikDinar Masjid",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`min-h-screen flex flex-col ${inter.className}`}>
        <JsonLd />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
