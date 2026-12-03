# ConSentinel — landing page

A Next.js App Router landing page built from the original pixel-measured hero comp.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run build && npm start` for a production build.

## Structure

```
app/
  layout.tsx      metadata, viewport, Google Fonts, pre-paint entrance class
  page.tsx        page composition
  globals.css     design tokens, exact hero CSS, section styles, responsive tiers
components/
  Hero.tsx            the original 1280×960 hero comp
  SiteHeader.tsx      brand, burger, nav pill and primary CTA (client)
  HeroVideo.tsx       background plate with reduced-motion sync (client)
  Entrance.tsx        original WAAPI entrance timeline (client)
  TrustBar.tsx        trust strip
  Features.tsx        four feature cards
  Protection.tsx      sentinel engine / AI section
  Metrics.tsx         dark proof band
  Pricing.tsx         three plans with billing toggle (client)
  FinalCta.tsx        closing conversion panel
  SiteFooter.tsx      footer
  Icons.tsx           inline SVG set
  Reveal.tsx          IntersectionObserver scroll reveals (client)
```

## Design units

- `--u` is the untouched hero unit: `min(100vw / 1280, 100vh / 960)` with a `100dvh` override.
  Every hero dimension, offset and optical `--sx` value is preserved exactly.
- `--su` is the new section unit: width-tied and capped, so scrolling sections keep their
  measured proportions regardless of viewport height. Mobile reading type in the hero still
  uses the original floored `--t`.

## Note on scrolling

The original single-viewport comp used `body{overflow:hidden}` and a fixed `.page`. Here the
hero is a 100vh/100dvh stage (`.page{position:relative}`) and the document scrolls to the
additional sections. Everything inside the hero is unchanged.
