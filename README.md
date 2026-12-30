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
- `/services` — eight-service catalog with deliverables. Each card links to its own service page.
- `/services/[slug]` — one indexable page per service (8 total: web development, mobile apps,
  UI/UX design, SEO, social media, Meta & Google Ads, voice agents, AI automation) with scope,
  capabilities, quick facts, related case studies, matching testimonials, FAQs, related services,
  `Service` + `FAQPage` JSON-LD and three-level breadcrumbs.
- `/projects` — complete category-first portfolio with all 16 projects and interactive filters.
- `/projects/[slug]` — one indexable case study per project (16 total) with challenge, approach,
  highlights, project facts, external live link, related services and related work, plus
  `CreativeWork` JSON-LD and three-level breadcrumbs.
- `/contact` — compact contact form (opens a pre-filled email to `Info@digggitale.com`).

Every page shares the same sticky `PageNav` (`Home | Services | Projects | Contact us` +
`Email us`) at the top, with the current section highlighted.

## Structure

```
app/
  layout.tsx                metadata, viewport, font preload, site-wide Organization JSON-LD
  icon.svg                  browser tab favicon (Next auto-detects this file)
  opengraph-image.tsx       generated 1200x630 social preview card
  robots.ts                 /robots.txt
  sitemap.ts                /sitemap.xml (all routes, including every service and case study)
  page.tsx                  home composition
  services/page.tsx         /services route
  services/[slug]/page.tsx  /services/[slug] service detail pages
  projects/page.tsx         /projects route
  projects/[slug]/page.tsx  /projects/[slug] case study pages
  contact/page.tsx          /contact route
  globals.css               design tokens, hero CSS, section styles, responsive tiers
components/
  Hero.tsx                  hero comp with agency copy
  SiteHeader.tsx            brand, burger, nav pill and CTA (client)
  HeroBackdrop.tsx          server-rendered hero poster image
  PageNav.tsx               shared sticky top navigation for every page
  PageHero.tsx              shared intro hero for subpages
  TrustBar.tsx              project name strip
  ServicesDetail.tsx        full service catalog on /services
  Approach.tsx              design → build → grow split
  Standards.tsx             verifiable delivery standards on home
  Work.tsx                  full category-first portfolio on /projects (client)
  ContactPanel.tsx          compact contact form on /contact (client)
  Results.tsx               KPI figures and portfolio/growth charts
  Process.tsx               four-step process band
  Testimonials.tsx          client testimonial cards (filtered by service slug)
  FinalCta.tsx              contact panel
  SiteFooter.tsx            services, featured case studies and contact details
  Icons.tsx                 inline SVG set
  Reveal.tsx                CSS-native scroll reveals
  OrganizationData.tsx      site-wide Organization + WebSite JSON-LD
  StructuredData.tsx        home ProfessionalService + FAQPage JSON-LD graph
  BreadcrumbData.tsx        two-level subpage breadcrumb JSON-LD
lib/
  site.ts                   site URL / name / alternate names / email constants
  portfolio.ts              all portfolio categories and projects (single source of truth)
  services.ts               all eight services: copy, deliverables, capabilities, facts, FAQs
```

## Adding services and portfolio projects

**Services:** add an entry to `services` in `lib/services.ts`. The `/services` catalog, the
service route, the footer, the sitemap, the home structured data and related-service links all
update automatically.

**Portfolio:** all work lives in one exported `categories` array in `lib/portfolio.ts`
(re-exported from `components/Work.tsx`). Add a project object to any category's `projects`
array (or add a whole new category) and cards, counts, filters, case-study pages, KPIs and
industry chart update automatically. Each project needs `name`, `description`, `challenge`,
`approach`, `highlights`, an `image` URL for its preview screenshot, and a `hue` used as the
thumbnail's loading background; `href` is optional for preview-only work. Slugs are generated
from the project name unless a `slug` is provided.

Current categories (16 projects across 14 industries): Food & Hospitality (2), Fitness (2),
Beauty (1), Real Estate (1), E-commerce (1), Portfolio (1), Education (1), Streaming (1),
AI & Chatbots (1), Mobility (1), Healthcare (1), Gaming (1), Voice Agents (1), AI Automation (1).
13 projects have live links; Geometry Wars has a playable video preview; Voice Agents and AI
Automation are preview-only until their real assets are ready (replace the local placeholder
images in `lib/portfolio.ts` when available).

## Contact details

- Info: `Info@digggitale.com`

Phone numbers and pricing packages are intentionally omitted. Navigation CTAs lead to
`/contact` or directly to `mailto:Info@digggitale.com`.

## Figures and testimonials

`components/Results.tsx` and `components/Standards.tsx` derive project, industry, live-link and
service-mix figures directly from `lib/portfolio.ts`, so they stay accurate when work is added.
The growth-curve SVG is an illustrative model (labelled as such on the page) — replace it with
verified client analytics when available. Testimonials in `components/Testimonials.tsx` and
`lib/services.ts` are sample quotes; replace them with approved client feedback before
publishing.

## SEO

- `app/layout.tsx`: canonical URL, title template, meta description, keywords, Open Graph,
  Twitter card, robots directives, font preload and the site-wide `Organization` + `WebSite`
  JSON-LD. `Organization.name` is `diggitale` with `alternateName` `["digggitale",
  "digggitale.com"]` so branded searches for both spellings consolidate to one entity.
- Each static page defines its own canonical, title, description and Open Graph metadata, plus
  `BreadcrumbList` JSON-LD. Service pages add `Service` + `FAQPage`; case studies add
  `CreativeWork`. All reference `${SITE_URL}/#organization`.
- `lib/site.ts`: `NEXT_PUBLIC_SITE_URL` drives canonical URLs, structured data, `robots.txt` and
  `sitemap.xml` (defaults to `https://www.digggitale.com`).
- `app/sitemap.ts` lists home, `/services`, all 8 service pages, `/projects`, all 16 case-study
  pages and `/contact`.
- `app/robots.ts` allows all crawlers and points to `/sitemap.xml`.
- `app/opengraph-image.tsx`: generated 1200×630 branded social preview card.
- Project screenshots have descriptive `alt` text; the hero uses a compact preloaded WebP
  poster.

After deploying, submit `https://www.digggitale.com/sitemap.xml` in Google Search Console and
Baidu Webmaster Tools.

## Performance, SSR & caching

- The homepage is generated as standalone HTML during `npm run build`. The build script renders
  the production page, removes Next.js bootstrap/flight scripts, inlines `app/globals.css` into a
  `<style>` tag, and writes `public/home.html`; production rewrites `/` to that file. Its links use
  normal full-page navigation, and no Next.js JavaScript chunks or render-blocking stylesheet
  requests are needed for the homepage. JSON-LD is retained.
- Other routes remain static Next.js pages (`dynamic = "force-static"`). `SiteHeader`, `Work` and
  `ContactPanel` are the interactive client components; `HeroBackdrop`, `Reveal`, service pages
  and case studies are server-rendered.
- `app/globals.css` is emitted as a Next.js stylesheet asset for subpages and inlined into `/` for
  a single-round-trip first paint. The hero backdrop avoids full-viewport CSS filters and above-the-fold
  glass keeps both `-webkit-backdrop-filter` and `backdrop-filter` with lighter blur radii (20/16 px)
  so software rasterisation does not delay FCP; body text uses default `text-rendering`.
- The self-hosted font and hero poster are preloaded in HTML and via a `Link` response header, with
  the poster prioritized for first paint; on high-latency connections this starts the download before
  the HTML head arrives.
- `next.config.ts` sets `Cache-Control`: immutable 1-year caching for `/_next/static` and public
  assets, and `public, max-age=60, s-maxage=3600, stale-while-revalidate=86400` for HTML pages
  including `/services/[slug]` and `/projects/[slug]`. Also enables gzip/brotli compression,
  removes `X-Powered-By` and adds `X-Content-Type-Options` / `Referrer-Policy`.
- Cloudinary URLs in `lib/portfolio.ts` go through `cld()`, which adds `f_auto,q_auto` so the CDN
  negotiates WebP/AVIF and optimal quality without a Next image server. All below-fold images use
  `loading="lazy"` and `decoding="async"`.
- LCP optimisations: self-hosted variable Inter (`public/fonts/inter-latin.woff2`, 48 kB) with
  `@font-face` in `app/globals.css`; `public/hero-poster.webp` (18 kB vs the original 968 kB PNG)
  is loaded at high priority. The hero stays on this poster at every viewport, avoiding the
  4.7 MB video download and its ongoing visual updates.
- No unused `preconnect` hints: the hero poster and font are same-origin preloads, and external
  project media is below the fold.
- `app/globals.css` uses `content-visibility: auto` with `contain-intrinsic-size` on scrolling
  sections and CSS view timelines for scroll reveals, without a client observer.

Run only one Next process at a time: `npm run dev` for development, or `npm run build && npm start`
for production caching. Running both against the same `.next` directory corrupts its chunks.

## Design units

- `--u` is the original hero unit: `min(100vw / 1280, 100vh / 960)` with a `100dvh` override.
- `--su` is the width-tied section unit used by the scrolling sections, so they keep their
  proportions regardless of viewport height. Mobile hero type still uses the floored `--t`.
