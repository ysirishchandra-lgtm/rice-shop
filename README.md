# Harihara Traders — Public Promotional Website

A lightweight, static public promotional website for **Harihara Traders**, a rice wholesaler at **11-4-488, Opposite Life Spring Hospital, Chilkalguda, Secunderabad, Telangana, India**.

## Technology Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Modular CSS with CSS custom properties (`tokens.css`, `base.css`, `sections.css`)
- **Typography:** Cormorant Garamond (headings) & Plus Jakarta Sans (body)
- **Architecture:** Static single-page site with zero backend, database, login, or e-commerce dependencies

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

## Updating Business Information

All public store data, contact channels, products, and gallery entries are managed in a single configuration file:

- `src/config/business.ts`

Conditional sections (`Products`, `RiceStory`, `Gallery`) and unconfirmed contact actions (`whatsappNumber`, `operatingHours`) remain automatically hidden until genuine entries are added to `businessConfig`.

## Asset Organization

- `public/assets/brand/` — Runtime brand lockup (`logo-nav.png`) and Open Graph image (`og-image.png`)
- `public/assets/hero/` — Optimized responsive WebP hero images (`hero-rice-1344.webp`, `hero-rice-960.webp`, `hero-rice-mobile-768.webp`)
- `public/favicon*.png`, `public/apple-touch-icon.png`, `public/robots.txt` — Browser icons and crawl configuration
- `assets-originals/` — Preserved untouched original generated logo and hero files (kept outside `public/` so they are not shipped in `dist/`)

## Deployment (Vercel — Pending Owner Approval)

The repository includes `vercel.json` preconfigured for Vite static output (`dist/`) with security and asset-caching headers.

When ready to deploy:
1. Import the project into Vercel (Framework Preset: `Vite`, Output Directory: `dist`).
2. Once the production domain is live, uncomment and set the domain in:
   - `index.html` (`<link rel="canonical">` and `<meta property="og:url">`)
   - `public/sitemap.xml` (create from the template below) and add `Sitemap: https://YOUR-DOMAIN/sitemap.xml` to `public/robots.txt`.

### Sitemap Template (Create after production domain confirmation)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://YOUR-PRODUCTION-DOMAIN/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

## Remaining Business Information

- Confirmed rice varieties, descriptions, pack sizes, and studio product photography
- WhatsApp Business number confirmation
- Business operating hours and weekly closed day
- Genuine owner-supplied shop exterior, interior, rice bag, and display photographs
- Production domain name for final canonical URL and `sitemap.xml`
