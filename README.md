# Harihara Traders — Commercial Public Promotional Website

A lightweight, static commercial promotional website for **Harihara Traders**, a rice wholesaler and retailer located at **11-4-488, Opposite Life Spring Hospital, Chilkalguda, Secunderabad, Telangana, India**.

## Commercial Business Details

- **Business Name:** Harihara Traders
- **Category:** Rice Wholesaler & Retailer
- **Telephone:** `+91 9000319234` (`tel:+919000319234`)
- **Address:** 11-4-488, Opposite Life Spring Hospital, Chilkalguda, Secunderabad, Telangana, India
- **Google Maps Listing:** [Harihara Traders on Google Maps](https://www.google.com/maps/place/Harihara+Traders/data=!4m2!3m1!1s0x3bcb996702f66461:0x6663474ce9cbe0e)

## Hosting Separation (Cloudflare Commercial vs Vercel Portfolio)

- **Commercial Production (`main` -> Cloudflare Workers Static Assets):** Hosted on **Cloudflare Workers Free** (`https://hariharatraders.ysirishchandra.workers.dev/`), whose Self-Serve Subscription Agreement permits commercial static promotional websites with unlimited free static asset bandwidth. Pushing to `main` automatically deploys to Cloudflare Workers.
- **Preserved Portfolio Snapshot (`portfolio-vercel` -> Vercel Hobby):** The previous non-commercial portfolio demonstration remains preserved on the `portfolio-vercel` branch / `portfolio-vercel-v1` tag, with Vercel's GitHub integration disconnected so commercial commits to `main` never trigger Vercel Hobby builds.

## Technology Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Motion Engineering:** GSAP 3.15.1 + ScrollTrigger (standard no-charge license) with `prefers-reduced-motion` support and interactive video playback fallback
- **Styling:** Modular CSS with CSS custom properties (`tokens.css`, `base.css`, `sections.css`)
- **Typography:** Cormorant Garamond (headings) & Plus Jakarta Sans (body)
- **Architecture:** Static single-page promotional site with zero backend, database, login, shopping cart, or payment systems

## Local Development

Ensure Node.js LTS (`v20.19+` or `v22+`) is installed.

```powershell
# Install dependencies
npm.cmd install

# Start local development server
npm.cmd run dev
```

## Production Build & Local Preview

```powershell
# TypeScript verification
npm.cmd run typecheck

# Build production bundle into dist/
npm.cmd run build

# Preview production build locally
npm.cmd run preview
```

## Video Optimization & Asset Maintenance

All store contact details, copy, media paths, and optional sections are configured centrally in `src/config/business.ts`:

- `public/assets/brand/` — Official logo lockup (`logo-nav.png`), emblem (`logo-emblem.png`), and Open Graph image (`og-image.png`)
- `public/assets/hero/` — FFmpeg-optimized audio-free, fast-start hero videos (`harihara-cinematic-hero.webm` / `.mp4` for desktop `16:9` at `1280×720`; `harihara-cinematic-hero-mobile.webm` / `.mp4` for mobile `4:3` at `720×540`) paired with WebP settle stills (`hero-video-final.webp`, `hero-video-mobile-final.webp`)
- `public/favicon*.png`, `public/apple-touch-icon.png` — Application and browser icons
- `assets-originals/` — Preserved untouched original logo, hero photograph, and Gemini source video (excluded from Git and `dist/`)

Conditional sections (`products`, `riceStory`, `gallery`, `whatsappNumber`, `operatingHours`) remain automatically hidden until verified store content is provided.

## Cloudflare Workers Static Assets & Headers

- **GitHub Integration:** Connected to `ysirishchandra-lgtm/rice-shop` (`main` branch, `npm run build` followed by `npx wrangler deploy`).
- **Configuration (`wrangler.jsonc`):** Deploys static output from `./dist` with `"not_found_handling": "single-page-application"` and `workers_dev` enabled.
- **Headers (`public/_headers`):** Configures `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, and `Referrer-Policy: strict-origin-when-cross-origin` across all routes; sets `Cache-Control: public, max-age=31536000, immutable` on content-hashed Vite `/assets/*` bundles; and overrides replaceable unhashed media under `/assets/hero/*` and `/assets/brand/*` to `public, max-age=86400, must-revalidate`.
- **SEO Files:** Canonical URL, Open Graph metadata, `WholesaleStore` JSON-LD, `public/sitemap.xml`, and `public/robots.txt`.

## Remaining Business Information

- Confirmed rice varieties, descriptions, pack sizes, and studio product photography
- WhatsApp Business availability confirmation for `+91 9000319234`
- Business operating hours and weekly closed day
- Genuine owner-supplied storefront, interior, rice bag, and display photographs
