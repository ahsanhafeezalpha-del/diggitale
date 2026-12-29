# diggitale — agency website

A Next.js App Router website for **diggitale**, a digital agency offering web and mobile
development, UI/UX, SEO, social media, Meta/Google Ads, voice agents and AI automation.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run build && npm start` for production.

## Pages

- `/` — clean, dense home overview: shared top navbar, hero, trust strip, results/KPIs and charts,
  approach, delivery standards, process, testimonials and contact CTA. Full services and projects
  are reached from the navbar.
- `/services` — full six-service catalog with deliverables, approach and process.
- `/projects` — complete category-first portfolio with all 14 projects and interactive filters.
- `/contact` — compact contact form (opens a pre-filled email to `Info@digggitale.com`).

All four pages share the same sticky `PageNav` (`Home | Services | Projects | Contact us` +
`Email us`) at the top, with the current page highlighted.

## Structure

```
app/
  layout.tsx            metadata, viewport, critical resource preloads
  icon.svg              browser tab favicon (Next auto-detects this file)
  opengraph-image.tsx   generated 1200x630 social preview card
  robots.ts             /robots.txt
  sitemap.ts            /sitemap.xml (all four routes)
  page.tsx              home composition
  services/page.tsx     /services route
  projects/page.tsx     /projects route
  contact/page.tsx      /contact route
  globals.css           design tokens, hero CSS, section styles, responsive tiers
components/
  Hero.tsx              hero comp with agency copy
  SiteHeader.tsx        brand, burger, nav pill and CTA (client)
  HeroVideo.tsx         server-rendered background video/poster
  PageNav.tsx           shared sticky top navigation for every page
  PageHero.tsx          shared intro hero for subpages
  TrustBar.tsx          project name strip
  ServicesDetail.tsx    full service catalog on /services
  Approach.tsx          design → build → grow split
  Standards.tsx         verifiable delivery standards on home
  Work.tsx              full category-first portfolio on /projects (client)
  ContactPanel.tsx      compact contact form on /contact (client)
  Results.tsx           KPI figures and portfolio/growth charts
  Process.tsx           four-step process band
  Testimonials.tsx      client testimonial cards
  FinalCta.tsx          contact panel
  SiteFooter.tsx        services, work and contact details
  Icons.tsx             inline SVG set
  Reveal.tsx            CSS-native scroll reveals
  StructuredData.tsx    home page JSON-LD graph
  BreadcrumbData.tsx    subpage breadcrumb JSON-LD
lib/
  site.ts               site URL / name / email constants
  portfolio.ts          all portfolio categories and projects
```

## Adding portfolio projects

All work lives in one exported `categories` array in `lib/portfolio.ts` (re-exported from
`components/Work.tsx`). Add a project object to any category's `projects` array (or add a whole
new category) and the cards, counts, filters, home KPIs and industry chart update automatically.
Each project needs `name`, `description`, an `image` URL for its preview screenshot, and a `hue`
used as the thumbnail's loading background; `href` is optional for preview-only work.

Current categories (14 projects): Food & Hospitality (2), Fitness (2), Real Estate (1),
E-commerce (1), Portfolio (1), Education (1), Streaming (1), AI & Chatbots (1), Mobility (1),
Healthcare (1), Gaming (1), Voice Agents (1), AI Automation (1).

Chinese food item 6 was skipped as requested — no image or URL was provided. Voice Agents and
AI Automation use local placeholder images and `https://example.com` URLs marked with TODO
comments in `lib/portfolio.ts`; replace those when the real assets are ready. Geometry Wars
plays its provided video on the card.

## Contact details

- Info: `Info@digggitale.com`

Phone numbers and pricing packages are intentionally omitted. Navigation CTAs lead to
`/contact` or directly to `mailto:Info@digggitale.com`.

## Figures and testimonials

`components/Results.tsx` derives its project, industry and service-mix figures directly from the
`categories` array in `lib/portfolio.ts`, so they stay accurate when you add projects. The
growth-curve SVG is an illustrative model (labelled as such on the page) — replace it with
verified client analytics when available. `components/Testimonials.tsx` currently holds sample
quotes marked `TODO`; replace the `testimonials` array with approved client feedback before
publishing.

## SEO

- `app/layout.tsx`: canonical URL, title template, meta description, keywords, Open Graph,
  Twitter card, robots directives and `display=swap` for Inter.
- Each subpage defines its own canonical, title, description and Open Graph metadata, plus
  `BreadcrumbList` JSON-LD.
- `lib/site.ts`: `NEXT_PUBLIC_SITE_URL` drives canonical URLs, structured data, `robots.txt` and
  `sitemap.xml`. **Set this to your real domain before deploying** (default is a placeholder).
- `components/StructuredData.tsx`: home page JSON-LD `@graph` with Organization, WebSite,
  ProfessionalService (service catalog) and FAQPage. Derived from real portfolio and services —
  no invented reviews or pricing.
- `app/opengraph-image.tsx`: generated 1200×630 branded social preview card.
- `app/robots.ts` and `app/sitemap.ts`: auto-generated `/robots.txt` and `/sitemap.xml`.
- Project screenshots have descriptive `alt` text; the hero background video uses
  `preload="none"` with a tiny preloaded WebP poster to keep LCP fast.

Sample testimonials in `components/Testimonials.tsx` are intentionally excluded from review
structured data until real, approved client quotes are added.

## Performance, SSR & caching

- The homepage is generated as standalone HTML during `npm run build`. The build script renders
  the production page, removes Next.js bootstrap/flight scripts, and writes `public/home.html`;
  production rewrites `/` to that file. Its links use normal full-page navigation, and no Next.js
  JavaScript chunks are downloaded for the homepage. JSON-LD and the small desktop-video loader
  are retained.
- Other routes remain static Next.js pages. `SiteHeader`, `Work` and `ContactPanel` are the
  interactive client components; `HeroVideo` and `Reveal` are server-rendered.
- `app/globals.css` is emitted as a Next.js stylesheet asset. The self-hosted font and hero poster
  are preloaded, with the poster prioritized for first paint.
- `next.config.ts` sets `Cache-Control`: immutable 1-year caching for `/_next/static` and public
  assets, and `public, max-age=60, s-maxage=3600, stale-while-revalidate=86400` for HTML pages
  (instant repeat visits + CDN caching with background refresh). Also enables gzip/brotli
  compression and removes `X-Powered-By`.
- Cloudinary URLs in `lib/portfolio.ts` go through `cld()`, which adds `f_auto,q_auto` so the CDN
  negotiates WebP/AVIF and optimal quality without a Next image server. All below-fold images use
  `loading="lazy"` and `decoding="async"`.
- LCP optimisations: self-hosted variable Inter (`public/fonts/inter-latin.woff2`, 48 kB) with
  `@font-face` in `app/globals.css`; `public/hero-poster.webp` (18 kB vs the original 968 kB PNG)
  is preloaded at `fetchPriority="high"`. The 4.7 MB background video is poster-only on mobile
  and delayed on desktop; Save-Data, slow-2g and reduced-motion users keep the poster.
- No unused `preconnect` hints: the hero poster and font are same-origin preloads, and external
  media loads after LCP.
- `app/globals.css` uses `content-visibility: auto` with `contain-intrinsic-size` on scrolling
  sections and CSS view timelines for scroll reveals, without a client observer.

Run only one Next process at a time: `npm run dev` for development, or `npm run build && npm start`
for production caching. Running both against the same `.next` directory corrupts its chunks.

## Design units

- `--u` is the original hero unit: `min(100vw / 1280, 100vh / 960)` with a `100dvh` override.
- `--su` is the width-tied section unit used by the scrolling sections, so they keep their
  proportions regardless of viewport height. Mobile hero type still uses the floored `--t`.
