# Masjid & Trust Website

Simple, fast Next.js (App Router) + TypeScript + Tailwind site. SEO-friendly, mobile-first, minimal JS.

## File tree

```
malikdinar/
├── .eslintrc.json
├── .gitignore
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── README.md
├── tailwind.config.ts
├── tsconfig.json
└── src/
    ├── app/
    │   ├── contact/page.tsx    # /contact
    │   ├── donate/page.tsx     # /donate
    │   ├── gallery/page.tsx    # /gallery
    │   ├── globals.css
    │   ├── layout.tsx          # Root layout (Navbar + Footer)
    │   ├── page.tsx            # /
    │   ├── prayer-times/page.tsx  # /prayer-times
    │   └── services/page.tsx   # /services
    └── components/
        ├── Footer.tsx          # Address, WhatsApp, map placeholder
        └── Navbar.tsx          # Sticky nav + Donate button
```

## Commands to run

```bash
# From project root (e.g. e:\WEB-cursor\malikdinar)
cd path/to/malikdinar

# Install dependencies (if not already done)
npm install

# Development — opens on http://localhost:3006
npm run dev

# Then open in browser: http://localhost:3006

# Production build
npm run build

# Start production server (also on port 3006)
npm start

# Lint
npm run lint
```

### Website not working?

1. **Run from project root** — `cd` into the folder that contains `package.json` before running `npm run dev`.
2. **Install dependencies** — run `npm install` once.
3. **Open the correct URL** — after `npm run dev`, open **http://localhost:3006** in your browser. The dev server uses port 3006 to avoid conflicts.
4. **Port in use?** — If 3006 is busy, change the port in `package.json` (e.g. `"dev": "next dev -p 3007"`).
5. **Production** — run `npm run build` then `npm start` and open **http://localhost:3006**.

## Routes

| Route           | Page        |
|----------------|-------------|
| `/`            | Home        |
| `/prayer-times`| Prayer Times|
| `/donate`      | Donate      |
| `/services`    | Services    |
| `/gallery`     | Gallery     |
| `/contact`     | Contact     |

## Features

- **Sticky navbar** with mobile hamburger and prominent **Donate** button (top right)
- **Footer** with address, WhatsApp link, quick links, and Google Map embed placeholder
- Per-page `metadata` for SEO
- Mobile-first Tailwind; minimal client JS (only Navbar toggle)
- Static prerender for fast loading

Update `Footer.tsx` and `contact/page.tsx` with your real address and WhatsApp number. Replace the map placeholder with an iframe from Google Maps when ready.
