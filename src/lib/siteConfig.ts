/**
 * Prayer times location and calculation settings.
 * Change city and country here; used for AlAdhan API.
 */

/** Absolute site URL for og:image and metadataBase. Set NEXT_PUBLIC_SITE_URL in production. */
export function getBaseUrl(): string {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3006")
  );
}

/**
 * Bank details for donations. Edit below; used on /donate.
 */
export const bankDetails = {
  /** Bank name */
  bankName: "GUNMA BANK",
  /** Branch name or code */
  branch: "OTA BRANCH",
  /** Account holder name */
  accountName: "JAPAN MALAYALI TRUST",
  /** Account number */
  accountNumber: "2406521",
  /** IBAN (optional; leave empty if not used) */
  iban: "",
  /** Extra notes (e.g. sort code, reference to quote) */
  notes: "Use reference: DONATION",
} as const;

export const siteConfig = {
  /** Trust name */
  trustName: "Japan Malyali Trust",
  /** Masjid name */
  masjidName: "MalikDinar Masjid",
  /** Full address (English, 〒 = postal code symbol) */
  address: "〒370-0414 Gunma Ken, Ota Shi, Horiguchi Cho 208-2",
  /** Full address in Japanese (〒 = 郵便 yūbin) */
  addressJa: "〒370-0414 群馬県太田市堀口町208-2",
  /** City name (e.g. "London", "New York") */
  city: "Ota, Gunma prefecture",
  /** Country name (e.g. "United Kingdom", "United States") */
  country: "Japan",
  /**
   * Calculation method (AlAdhan method number).
   * Common: 2 = ISNA, 3 = MWL, 4 = Umm Al-Qura, 5 = Egyptian, 8 = Gulf
   */
  method: 2,
  /**
   * School (madhab) for Asr time.
   * 0 = Shafi, Maliki, Hanbali | 1 = Hanafi
   */
  school: 0 as 0 | 1,
  /** WhatsApp number for donation help (no + or spaces in value; e.g. 818048888652) */
  donateWhatsApp: "818048888652",
  /** WhatsApp number for floating button / general contact (no + or spaces) */
  whatsapp: "818048888652",
  /** WhatsApp display (e.g. for floating button) */
  whatsappDisplay: "+81 80 4888 8652",
  /** Jumu'ah (Friday) prayer time - e.g. "12:30" */
  jummahTime: "12:30",
} as const;

/**
 * Contact us: name, number, languages (short codes).
 * Language codes: HI=Hindi, UR=Urdu, TA=Tamil, JA=Japanese, EN=English, ML=Malayalam
 */
export const contactList = [
  { name: "Najumudheen", number: "818048888652", display: "+81 80 4888 8652", langs: ["HI", "UR"] },
  { name: "Mahmood", number: "818080400140", display: "+81 80 8040 0140", langs: ["TA", "JA"] },
  { name: "Rashid", number: "818047277704", display: "+81 80 4727 7704", langs: ["JA", "EN"] },
  { name: "Shihab", number: "817085674482", display: "+81 70 8567 4482", langs: ["ML", "JA"] },
  { name: "Azhar TKPM", number: "817091863668", display: "+81 70 9186 3668", langs: ["HI", "EN"] },
] as const;

export type SiteConfig = typeof siteConfig;
export type BankDetails = typeof bankDetails;