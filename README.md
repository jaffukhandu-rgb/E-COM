# Spraylite — E-commerce homepage

Independent frontend developer hiring assessment: a responsive, cinematic cooking-spray storefront built with Next.js. This is a demonstration, not the official Spraylite website or a live shop.

## Getting started

Requires Node.js 22 or newer and npm. Install the committed dependency versions:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. All required visual assets are included in `public/images/`.

## Features

- Scroll-controlled cinematic Canvas hero with forward and reverse playback.
- Four scroll-driven product stories with static fallbacks and reduced-motion support.
- Responsive product collection, cart and wishlist.
- Add products with a single click, then adjust their actual cart quantities directly on the product cards. Remaining illustrative stock and per-product cart counts update together; removing the last unit restores the Add to cart button. Move favourites to cart and calculate a demo subtotal.
- Browser-local persistence with defensive validation and in-memory fallback.
- Accessible native shopping dialogs, keyboard controls and status feedback.
- Brand highlights, product lineup, native FAQ disclosures and footer navigation.

## Technical architecture

Next.js App Router, React, TypeScript, Tailwind CSS, GSAP ScrollTrigger, Canvas and locally bundled Manrope and DM Sans.

```text
src/
  app/              Route composition, layout, global styles
  domain/           Framework-independent product and shopping types, reducer, selectors
  features/
    hero/           Cinematic playback, frame configuration, frame loader
    storytelling/   Product copy and reversible GSAP transitions
    products/       Server-rendered collection and product cards
    shopping/       Context provider, interactive controls, native dialogs
    brand/          Static brand content and FAQ
  infrastructure/
    catalog/        Centralized product data and demo prices
    storage/        Validated LocalStorage adapter
  shared/layout/    Header and footer
```

Server-rendered page content is composed with small client-side animation and shopping components. The shopping reducer stays independent of React and storage. The catalogue is the source of product details and prices; persisted storage does not supply prices.

## Animation and performance

The hero has 124 desktop WebP frames (1260 × 720) and 62 mobile frames (672 × 576). The frame loader uses directional prefetching, an urgent request slot, a maximum of four simultaneous requests, and bounded caches (18 desktop, 14 mobile). It prioritizes scroll position over displaying every intermediate frame on slow networks. An adjacent static poster remains available when animation cannot start. The product story uses reversible GSAP transitions and falls back to readable stacked content for reduced motion and short viewports. No additional dependencies are required for the static brand sections.

## Metadata, SEO and sharing

The Next.js Metadata API sets the page title, description, canonical production URL, favicon, robots directive, Open Graph metadata and Twitter card. A built-in Open Graph image route generates a 1200 × 630 PNG for sharing. Collection and storytelling product images have descriptive alt text; decorative hero visuals and redundant drawer thumbnails retain empty alt attributes intentionally.

The assessment uses `noindex, nofollow` to request exclusion from search results. The robots.txt file permits crawling so compliant crawlers can discover the noindex directive. A sitemap is deliberately omitted. This is not access control: the live URL and assets remain publicly accessible.

## Verification

```sh
npm run typecheck
npm run lint
npm run build
npm run start
```

Manual acceptance checks:

- Desktop, tablet and mobile widths: 320, 375, 393, 768, 1024, 1440 and 1920 pixels.
- Hero and product animation forward/reverse; reduced motion and short landscape.
- Direct section links and footer navigation.
- Add products, modify quantities, remove, save favourites, move favourites to cart.
- Reload persistence, invalid storage recovery, empty states and keyboard dialog dismissal.
- FAQ keyboard interaction, product image visibility and no document-level horizontal overflow.

Phases 1–3 were reported passing local Chromium checks, typecheck and production builds. Phase 4 adds static content and requires a fresh local production build and responsive review. Physical Android/iOS, Safari/Firefox and Lighthouse verification remain pending.

## Deployment

Import this GitHub repository into Vercel, choose the Next.js framework preset, use the repository root and the committed lockfile. No environment variables, database or external service are required. Verify the production URL after deployment.

## Scope and assets

All four prices are explicitly labelled demo values. Stock is simulated catalogue data; the available-to-add quantity reflects the current browser's cart, not real-time inventory. Existing saved quantities above the illustrative cap are clamped on restoration. Cart and wishlist are local to a browser; there is no checkout, payment processing, authentication or backend. Product nutrition, health claims and official retail prices are not verified. Original product photography, logo and generated cinematic footage are used for this assessment; permission for public/commercial reuse has not been independently verified.
