# THE STUDY EDIT

Shop for digital planners and printables for university students.
Built with Next.js (App Router), TypeScript and Tailwind CSS, hosted on Vercel.

Payment and file delivery happen on an external hosted checkout (Dodo Payments or Whop).
This site shows the products and sends people to the checkout link. It never stores files or card details.

---

## Contents

1. [Run it on your computer](#1-run-it-on-your-computer)
2. [How the project is organised](#2-how-the-project-is-organised)
3. [Add a product](#3-add-a-product)
4. [Set the buy link](#4-set-the-buy-link)
5. [Set up email capture](#5-set-up-email-capture)
6. [Deploy on Vercel](#6-deploy-on-vercel)
7. [Connect your domain](#7-connect-your-domain)
8. [Launch checklist](#8-launch-checklist)
9. [Notes](#9-notes)

---

## 1. Run it on your computer

You need Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in what you need
npm run dev                  # http://localhost:3000
```

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Production build. Also checks every product file and stops with a clear message if something is wrong. |
| `npm start` | Runs the production build locally. |
| `npm run lint` | Checks the code. |
| `npm run typecheck` | Checks TypeScript types. |

---

## 2. How the project is organised

```
app/                    Pages (each folder is a URL)
  page.tsx              Home
  shop/page.tsx         Shop grid with category filter and search
  shop/[slug]/          Product page + its social share image
  about/page.mdx        About (plain Markdown, edit freely)
  faq/ contact/         FAQ and Contact
  (legal)/              Terms, Privacy, Refund policy (Markdown)
  actions/subscribe.ts  Email signup (runs on the server)
  not-found.tsx         404 page
  sitemap.ts robots.ts  SEO files
  globals.css           Colours, dark mode, typography
components/             Reusable pieces (product cards, gallery, buttons…)
content/products/       ONE JSON FILE PER PRODUCT
lib/
  site.ts               Site name, contact email, currency, categories
  checkout.ts           How a buyUrl becomes a checkout (the only place to change for a new payment platform)
  email/                Resend, Mailchimp and Google Sheets adapters
  schema.ts             The rules every product file must follow
public/products/        Product images
assets/og/              Fonts used to draw social share images
scripts/                Google Sheets helper script
```

---

## 3. Add a product

No code changes. Two steps:

**Step 1: add the images**

Create a folder named after the product in `public/products/`, e.g. `public/products/exam-week/`, and put the images in it.

- The **first** image in the list is the cover. It's used on cards, at the top of the gallery and in the social share image.
- JPG, PNG, WebP or AVIF. Portrait images look best (A4 ratio, e.g. 1240 × 1754 px).
- Keep each file under ~500 KB. The site resizes and compresses them automatically, and makes the blurred loading preview for you.

**Step 2: add the product file**

Copy `content/products/semester-exe.json`, rename it to `<slug>.json` (e.g. `exam-week.json`) and edit it.

| Field | Required | Notes |
| --- | --- | --- |
| `slug` | yes | Must match the file name. Lowercase letters, numbers, dashes. Becomes the URL: `/shop/exam-week`. |
| `title` | yes | |
| `tagline` | yes | Short line under the title. |
| `category` | yes | `planners`, `printables` or `templates`. (Categories live in `lib/site.ts`.) |
| `format` | yes | E.g. `"PDF, 12 pages, A4 and US Letter versions"`. |
| `price` | yes | A number like `12` or `12.5`, or `null` while you haven't decided. `null` hides the price. |
| `buyUrl` | yes | Checkout link, or `""` to show **Coming soon** with a waitlist form. |
| `description` | yes | |
| `featured` | no | `true` puts it in the Featured section on the home page. |
| `highlight` | no | `{ "quote": "...", "text": "..." }` for the large quote block. |
| `inside` | no | List of `{ "number", "title", "description" }` for "What's inside". |
| `receive` | yes | List of strings for "What you receive". |
| `faq` | no | List of `{ "question", "answer" }`. |
| `images` | yes | List of `{ "src": "/products/<slug>/file.jpg", "alt": "..." }`. Write alt text that describes the image for someone who can't see it. |

Run `npm run build` (or push to GitHub and let Vercel build). If anything is wrong, such as a typo in a field name, a missing comma or a non-https link, the build stops and tells you which file and field.

If an image file is missing, the site doesn't break. It shows the product title on a blush background and prints a warning in the build log.

---

## 4. Set the buy link

1. In **Dodo Payments** (or **Whop**), create the product, upload the PDF as the digital delivery file, and set the price.
2. Copy the product's hosted **checkout / payment link**. It starts with `https://`.
3. Paste it into the product's JSON file:
   ```json
   "price": 12,
   "buyUrl": "https://checkout.dodopayments.com/buy/pdt_XXXX"
   ```
4. Make sure `price` matches the price in your checkout exactly. The site can't read it from the platform.
5. Deploy. The product page now shows the price, a **Buy now** button, "Instant download after checkout" and "Secure checkout by Dodo Payments" (or Whop).

**Switching platform later:** change the link in the JSON file. If the new platform needs something more, like extra URL parameters or an embedded checkout script, make that change in `lib/checkout.ts` only. Every Buy button goes through it.

**Currency:** prices show in USD. To change it, edit `currency` in `lib/site.ts`. It must match your checkout.

---

## 5. Set up email capture

The signup forms (footer, and "Coming soon" products) save addresses with the provider you choose. Set `EMAIL_PROVIDER` in Vercel (and `.env.local`) to one of the options below.

### Resend (`EMAIL_PROVIDER=resend`)

1. Create an account at resend.com → **API Keys** → create a key with full access.
2. Set `RESEND_API_KEY`.
3. Optional: create a Segment (e.g. "Waitlist") and set `RESEND_SEGMENT_ID` to its ID.

### Mailchimp (`EMAIL_PROVIDER=mailchimp`)

1. **Profile → Extras → API keys** → create a key. Set `MAILCHIMP_API_KEY`. It ends in something like `-us21`. Keep that part.
2. **Audience → Settings → Audience name and defaults** → copy the Audience ID. Set `MAILCHIMP_AUDIENCE_ID`.
3. Each signup is tagged with where it came from (`footer`, `product:semester-exe`). For double opt-in, change `"subscribed"` to `"pending"` in `lib/email/mailchimp.ts`.

### Google Sheets (`EMAIL_PROVIDER=sheets`)

1. Create a Google Sheet. In row 1 type the headers: `Date | Email | Source`.
2. **Extensions → Apps Script**. Delete what's there, paste the contents of `scripts/google-sheets-webhook.gs`, and change `SECRET` to a long random string.
3. **Deploy → New deployment → Web app**. Execute as: **Me**. Who has access: **Anyone**. Deploy and copy the URL.
4. Set `SHEETS_WEBHOOK_URL` to that URL and `SHEETS_WEBHOOK_SECRET` to the same secret.

If you edit the script later, deploy a **new version** (Deploy → Manage deployments → Edit → New version), or the old code keeps running.

### Spam protection

Built in, no setup needed:
- a hidden "honeypot" field that bots fill in and people never see
- submissions faster than 1.5 seconds after the form loads are quietly ignored
- addresses are validated on the server

Recommended for extra protection: **Cloudflare Turnstile** (free). Create a widget at dash.cloudflare.com → Turnstile, add your domain, then set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`. The forms switch it on automatically.

---

## 6. Deploy on Vercel

1. Put this folder in a GitHub repository (github.com → New repository → upload, or `git init && git push`).
2. Go to vercel.com → **Add New → Project** → import the repository. Vercel detects Next.js. Don't change the build settings.
3. Before clicking Deploy, open **Environment Variables** and add the ones from `.env.example` that you use:
   - `NEXT_PUBLIC_SITE_URL`, your final URL (e.g. `https://thestudyedit.com`). Until you have a domain you can leave it out and Vercel's URL is used.
   - `EMAIL_PROVIDER` and that provider's keys.
   - Turnstile keys, if you use it.
4. Click **Deploy**.
5. In the project, open **Analytics → Enable** to turn on Vercel Web Analytics. It's cookie-free, so you don't need a cookie banner for it.

Every push to the `main` branch redeploys the site automatically. To add a product: add the JSON and images, push, done.

---

## 7. Connect your domain

1. In Vercel: **Project → Settings → Domains → Add**, and type your domain (e.g. `thestudyedit.com`). Add `www.thestudyedit.com` too and choose which one redirects to the other.
2. Vercel shows the DNS records to create. Log in to wherever you bought the domain (Namecheap, GoDaddy, Cloudflare…) and add exactly those records: usually an **A** record for the root domain and a **CNAME** for `www`.
3. Wait until Vercel shows **Valid Configuration**. Usually minutes, sometimes a few hours. HTTPS is set up automatically.
4. Set `NEXT_PUBLIC_SITE_URL` to the new domain in Vercel → Settings → Environment Variables, then **Redeploy**. This updates canonical links, the sitemap and social share images.
5. Add the domain in your checkout platform, Turnstile (if used) and Google Search Console (submit `https://yourdomain/sitemap.xml`).

---

## 8. Launch checklist

Search the project for `TODO` to find every placeholder. Placeholders also show on the live site in a dashed box, so you can't miss them.

**Product**
- [ ] Add the 6 SEMESTER.EXE images to `public/products/semester-exe/` with these exact names:
      `cover.jpg`, `01-start-here.jpg`, `03-course-database.jpg`, `04-deadline-radar.jpg`, `05-damage-control.jpg`, `07-study-mode.jpg`
      (or change the names in `content/products/semester-exe.json`)
- [ ] Set `price` in `content/products/semester-exe.json`
- [ ] Set `buyUrl` in the same file, and check the price matches the checkout

**Checkout**
- [ ] Create the product in Dodo Payments or Whop with the PDF attached for delivery
- [ ] Do a test purchase and confirm the download email arrives
- [ ] Confirm the FAQ answer "How do I get my file?" matches what really happens (`app/faq/page.tsx`)
- [ ] Fill in accepted payment methods in the FAQ

**Your details**
- [ ] Contact email in `lib/site.ts` (`contactEmail`)
- [ ] Reply time on the Contact page (`app/contact/page.tsx`)
- [ ] About text: home page (`app/page.tsx`) and `app/about/page.mdx`

**Policies** (`app/(legal)/…/page.mdx`). Have them reviewed. These are drafts, not legal advice.
- [ ] Terms: your name/business, location, checkout platform, licence terms, liability, governing law, date
- [ ] Privacy: checkout platform, email provider, retention, date
- [ ] Refund policy: number of days, and check it matches your checkout platform's own refund rules (as seller of record, its policy applies), date
- [ ] When done, remove the "Draft for review" box from `app/(legal)/layout.tsx`

**Email**
- [ ] Choose a provider, set `EMAIL_PROVIDER` and its keys in Vercel
- [ ] Sign up on the live site with your own address and check it arrives in the list
- [ ] Optional: Turnstile keys

**Domain and SEO**
- [ ] Connect the domain and set `NEXT_PUBLIC_SITE_URL`, then redeploy
- [ ] Enable Vercel Web Analytics
- [ ] Submit the sitemap in Google Search Console
- [ ] Paste a product URL into a social post preview (or opengraph.xyz) to check the share image
- [ ] Run Lighthouse on the live product page (Chrome DevTools → Lighthouse)

---

## 9. Notes

**Colours and contrast.** All colours are defined once in `app/globals.css`. Light mode uses your palette directly. Dark mode follows the visitor's system setting and uses a deep ink background with a lighter rose for accents. Rose `#A9536A` passes WCAG AA for large text but not for small text on blush, so small text and buttons use burgundy (light) or light rose (dark).

**Fonts.** Cormorant Garamond and DM Sans are included in the project (`app/fonts/`, SIL Open Font License), so pages never wait on Google Fonts.

**No fake social proof.** There are no reviews, ratings, sales counts or testimonials anywhere, including the structured data for Google. A product's price only appears in that data once it has both a price and a buy link.

**Analytics alternative.** To use Plausible instead of Vercel Analytics, remove `<Analytics />` and its import from `app/layout.tsx`, remove `@vercel/analytics` from `package.json`, and add Plausible's script tag to the `<head>` with `next/script`.

**Motion.** Only the gallery, lightbox and FAQ animate, and only for visitors who haven't turned on "reduce motion" in their system settings.
