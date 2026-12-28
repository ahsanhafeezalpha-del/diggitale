# diggitale — agency landing page

A Next.js App Router landing page for **diggitale**, a digital agency offering web and mobile
development, UI/UX, SEO, social media and Meta/Google Ads.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run build && npm start` for production.

## Structure

```
app/
  layout.tsx      metadata, viewport, Google Fonts, pre-paint entrance class
  icon.svg        browser tab favicon (Next auto-detects this file)
  page.tsx        page composition
  globals.css     design tokens, hero CSS, section styles, responsive tiers
components/
  Hero.tsx            hero comp with agency copy
  SiteHeader.tsx      brand, burger, nav pill and CTA (client)
  HeroVideo.tsx       background plate with reduced-motion sync (client)
  Entrance.tsx        WAAPI entrance timeline (client)
  TrustBar.tsx        project name strip
  Features.tsx        four service cards
  Approach.tsx        design → build → grow split
  Work.tsx            category-first portfolio with live project links (client)
  Process.tsx         four-step process band
  Results.tsx         KPI figures and portfolio/growth charts
  Testimonials.tsx    client testimonial cards
  FinalCta.tsx        contact panel
  SiteFooter.tsx      services, work and contact details
  Icons.tsx           inline SVG set
  Reveal.tsx          IntersectionObserver scroll reveals (client)
```

## Adding portfolio projects

All work lives in one exported `categories` array at the top of `components/Work.tsx`. Add a
project object to any category's `projects` array (or add a whole new category) and the cards,
counts and filters update automatically. Each project needs `name`, `description`, `href`, an
`image` URL for its preview screenshot, and a `hue` used as the thumbnail's loading background.

Current categories (14 projects): Food & Hospitality (2), Fitness (2), Real Estate (1),
E-commerce (1), Portfolio (1), Education (1), Streaming (1), AI & Chatbots (1), Mobility (1),
Healthcare (1), Gaming (1), Voice Agents (1), AI Automation (1).

Chinese food item 6 was skipped as requested — no image or URL was provided. Voice Agents and
AI Automation use local placeholder images and `https://example.com` URLs marked with TODO
comments in `components/Work.tsx`; replace those when the real assets are ready. Geometry Wars
plays its provided video on the card.

## Contact details

- Info: `Info@digggitale.com`

Phone numbers and pricing packages are intentionally omitted. The "Get a quote" CTA and
"Let's grow your business" panel both lead to `mailto:Info@digggitale.com`.

## Figures and testimonials

`components/Results.tsx` derives its project, industry and service-mix figures directly from the
`categories` array in `components/Work.tsx`, so they stay accurate when you add projects. The
growth-curve SVG is an illustrative model (labelled as such on the page) — replace it with
verified client analytics when available. `components/Testimonials.tsx` currently holds sample
quotes marked `TODO`; replace the `testimonials` array with approved client feedback before
publishing.

## Design units

- `--u` is the original hero unit: `min(100vw / 1280, 100vh / 960)` with a `100dvh` override.
- `--su` is the width-tied section unit used by the scrolling sections, so they keep their
  proportions regardless of viewport height. Mobile hero type still uses the floored `--t`.
