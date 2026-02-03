# SEO Checklist — MalikDinar Masjid

Use this list to verify and maintain SEO after implementation.

---

## Metadata

- [ ] **Per-page title** — Every page has a unique `<title>` (e.g. "Prayer Times | MalikDinar Masjid").
- [ ] **Per-page description** — Every page has a unique meta description (under ~160 characters).
- [ ] **Open Graph** — Each page sets `og:title`, `og:description`, `og:url`; layout sets `og:site_name`, `og:locale`.
- [ ] **Twitter** — Each page uses `twitter:card`, `twitter:title`, `twitter:description` where relevant.

---

## Technical

- [ ] **sitemap.xml** — Available at `/sitemap.xml`, includes all public pages with `lastModified`, `changeFrequency`, `priority`.
- [ ] **robots.txt** — Available at `/robots.txt`, allows `/`, disallows `/admin` and `/api/admin`, references sitemap.
- [ ] **metadataBase** — Set in root layout so relative URLs (e.g. og:image) resolve correctly. Set `NEXT_PUBLIC_SITE_URL` in production.

---

## Structured Data (JSON-LD)

- [ ] **Organization** — Name, url, logo, address, contactPoint (phone) in JSON-LD.
- [ ] **Place** — Name, address, telephone, url, image for the masjid location.
- [ ] Validate at [Google Rich Results Test](https://search.google.com/test/rich-results) or [Schema.org Validator](https://validator.schema.org/).

---

## NAP (Name, Address, Phone)

- [ ] **Footer** — Name (masjid + trust), full address (EN + JA), phone/WhatsApp in one clear block.
- [ ] **Contact page** — Same NAP block (name, address, phone) visible and consistent with footer.
- [ ] Format is identical on both (same spelling, spacing, phone format).

---

## Content & Accessibility

- [ ] **One H1 per page** — Each page has exactly one `<h1>` (e.g. Home: masjid name; others: page topic).
- [ ] **Heading order** — Use H1 → H2 → H3 in order; no skipping (e.g. no H3 without H2).
- [ ] **Image alt text** — All `<img>` have meaningful `alt` (logo, gallery, contact photos, service images). Decorative images can use `alt=""`.

---

## Post-launch

- [ ] **Google Search Console** — Add property, submit sitemap URL.
- [ ] **Bing Webmaster Tools** — Add site, submit sitemap if desired.
- [ ] **Mobile-friendly** — Test with [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly).
- [ ] **Page speed** — Check Core Web Vitals (LCP, FID, CLS) in Lighthouse or Search Console.

---

## Quick reference

| Item              | Location / URL                    |
|-------------------|-----------------------------------|
| Sitemap           | `/sitemap.xml`                    |
| Robots            | `/robots.txt`                     |
| JSON-LD           | Injected in layout (Organization + Place) |
| NAP               | Footer + Contact page             |
| Metadata          | Each page `metadata` export       |
