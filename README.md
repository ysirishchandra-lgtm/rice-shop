# Harihara Traders — Unofficial Portfolio Web Design & Motion Demonstration

An unofficial, personal, non-commercial web design and frontend motion engineering portfolio demonstration inspired by **Harihara Traders**, a rice wholesaler at **11-4-488, Opposite Life Spring Hospital, Chilkalguda, Secunderabad, Telangana, India**.

> **Portfolio Notice:** This project is strictly a design and frontend engineering demonstration hosted on Vercel Hobby (`$0/month`). Live commercial enquiries (`tel:` links, WhatsApp, and product pricing/orders) are disabled.

## Live Deployment

- **Production URL:** https://hariharatraders.vercel.app/
- **GitHub Repository:** https://github.com/ysirishchandra-lgtm/rice-shop
- **Vercel Project:** `hariharatraders` (`main` branch auto-deployment enabled)

## Technology Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Motion:** GSAP 3.15.1 + ScrollTrigger (standard no-charge license) with `prefers-reduced-motion` support
- **Styling:** Modular CSS with CSS custom properties (`tokens.css`, `base.css`, `sections.css`)
- **Typography:** Cormorant Garamond (headings) & Plus Jakarta Sans (body)
- **Architecture:** Static single-page frontend with zero backend, database, login, or e-commerce dependencies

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

## Configuration & Content

All display text, portfolio disclosures, media paths, and reference links are managed centrally in:

- `src/config/business.ts`

Live commercial contact actions (`commercialEnquiriesEnabled: false`) and unconfirmed catalog/gallery items remain disabled by design.

## Asset & SEO Organization

- `public/assets/brand/` — Official logo lockup (`logo-nav.png`), emblem (`logo-emblem.png`), and Open Graph image (`og-image.png`)
- `public/assets/hero/` — Optimized desktop (`1280×720`) and mobile `4:3` (`720×540`) WebM/MP4 play-once hero videos and WebP stills
- `public/favicon*.png`, `public/apple-touch-icon.png` — Browser icons
- `index.html`, `public/sitemap.xml`, `public/robots.txt` — Canonical URL, Open Graph metadata, `CreativeWork` JSON-LD, and crawl configuration for `https://hariharatraders.vercel.app/`
- `assets-originals/` — Preserved untouched original assets (excluded from Git and `dist/`)

## Deployment (Vercel)

The repository includes `vercel.json` preconfigured for Vite static output (`dist/`) with security headers and immutable caching on `/assets/*`. Pushing to `main` on GitHub automatically triggers a production deployment to **https://hariharatraders.vercel.app/**.
