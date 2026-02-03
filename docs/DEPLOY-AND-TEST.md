# MalikDinar Masjid — Live Deploy & Customer Testing Guide

Step-by-step guide to put the site live and get customers to test it.

---

## Step 1: Prerequisites

- [ ] **Git** — Code version-controlled (e.g. GitHub).
- [ ] **Node.js** — v18+ (for local build check).
- [ ] **Vercel account** — Free at [vercel.com](https://vercel.com) (recommended for Next.js).

---

## Step 2: Push Code to GitHub

1. Create a new repository on GitHub (e.g. `malikdinar-masjid`).
2. In your project folder, run:

```bash
git init
git add .
git commit -m "Initial commit — MalikDinar Masjid website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

3. Replace `YOUR_USERNAME` and `YOUR_REPO` with your GitHub username and repo name.

---

## Step 3: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (GitHub login is easiest).
2. Click **Add New…** → **Project**.
3. **Import** your GitHub repo (e.g. `malikdinar-masjid`).
4. Leave **Framework Preset** as **Next.js** and **Root Directory** as `.`.
5. Before deploying, add **Environment Variables** (see Step 4).
6. Click **Deploy**. Wait for the build to finish.

---

## Step 4: Set Environment Variables (Vercel)

In the Vercel project: **Settings** → **Environment Variables**. Add:

| Name | Value | Notes |
|------|--------|--------|
| `ADMIN_PASSWORD` | Your secret password | For `/admin` login. Use a strong password. |
| `ADMIN_SECRET` | Any long random string | For cookie signing (e.g. `openssl rand -hex 32`). |
| `NEXT_PUBLIC_SITE_URL` | `https://your-site.vercel.app` | Optional. Use your **final live URL** (e.g. after custom domain). |

- Apply to **Production** (and Preview if you use admin there).
- After adding/editing, trigger a **Redeploy** (Deployments → ⋮ → Redeploy).

---

## Step 5: Get Your Live URL

- After deploy, Vercel shows a URL like:  
  `https://malikdinar-masjid-xxxx.vercel.app`
- Use this URL for testing. Later you can add a **custom domain** (e.g. `malikdinarmasjid.com`) in **Settings** → **Domains**.

---

## Step 6: Share With Customers for Testing

1. **Send the link**  
   Share the live URL (e.g. in WhatsApp/email):  
   “Please test our masjid website: [paste URL]”

2. **Tell them what to test**  
   Example message:

   - Open the link on **phone and laptop**.
   - Check: **Home**, **Prayer Times**, **Donate**, **Services**, **Gallery**, **News**, **Contact**.
   - Try: **WhatsApp** button, **Donate** page, **Contact** form (if any).
   - Note anything **broken**, **confusing**, or **missing**.

3. **Collect feedback**  
   Ask them to reply with:
   - What worked well
   - What was unclear or wrong
   - Any missing info (e.g. address, phone, timings)

4. **Optional: short checklist**  
   You can send a simple list:
   - [ ] Home page loads, hero and links work  
   - [ ] Prayer times page shows correct times  
   - [ ] Donate page shows bank details  
   - [ ] Contact page shows address and WhatsApp  
   - [ ] Gallery and News open without errors  

---

## Step 7: Optional — Custom Domain

1. In Vercel: **Settings** → **Domains** → **Add** your domain (e.g. `malikdinarmasjid.com`).
2. Follow Vercel’s instructions to set DNS (A/CNAME records at your domain provider).
3. After it’s connected, set **Environment Variable**:  
   `NEXT_PUBLIC_SITE_URL` = `https://malikdinarmasjid.com`  
   Then **Redeploy** so sitemap/SEO use the correct URL.

---

## Quick Reference

| Step | Action |
|------|--------|
| 1 | Prerequisites: Git, Node, Vercel account |
| 2 | Push code to GitHub |
| 3 | Vercel → Import repo → Deploy |
| 4 | Add `ADMIN_PASSWORD`, `ADMIN_SECRET`, optional `NEXT_PUBLIC_SITE_URL` |
| 5 | Copy live URL from Vercel |
| 6 | Share URL + test instructions with customers, collect feedback |
| 7 | (Optional) Add custom domain and set `NEXT_PUBLIC_SITE_URL` |

---

## Troubleshooting

- **Build fails** — Check the build log on Vercel. Common: missing env vars, TypeScript/lint errors. Run `npm run build` locally first.
- **Admin login not working** — Ensure `ADMIN_PASSWORD` and `ADMIN_SECRET` are set in Vercel and you redeployed.
- **Wrong URL in shares/SEO** — Set `NEXT_PUBLIC_SITE_URL` to your final live URL and redeploy.
