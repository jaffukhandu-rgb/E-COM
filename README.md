# Spraylite — E-commerce homepage

Independent frontend assessment prototype for a responsive cooking spray storefront. No real checkout, accounts, backend or payments.

## Setup
Requires Node.js 22 LTS and npm.
```sh
npm install
npm run dev
```
Open http://localhost:3000. Brand assets and hero frames are already in public/images/. Run npm run lint, npm run typecheck and npm run build before deployment.

## Architecture
Next.js App Router, React, TypeScript, Tailwind CSS, GSAP ScrollTrigger + Canvas, locally bundled Manrope and DM Sans via Fontsource.
- src/app: route composition and global styling.
- src/features: cinematic hero, product storytelling and product grid.
- src/domain: framework-independent product types.
- src/infrastructure: static catalog (shopping storage to follow).
- src/shared: shared layout.
- Application-level Context/reducer for shopping is planned for the next phase.

## Animation
Desktop: 124 frames at 1260x720; mobile: 62 frames at 672x576. The canvas loader prioritizes nearby frames with four concurrent requests and bounded image cache. Reduced-motion users see the first frame. The separate GSAP product story crossfades four original product images with changing colours, illustrated decorative motifs, and copy. Short viewports and reduced-motion users receive a normal vertical sequence. All shopping and navigation links remain ordinary anchors.

## Status
Phase 3: original logo and product photography, premium layout, scroll-driven product storytelling. Cart, wishlist, final content and deployment are pending. Prices and product claims are not verified. Original brand photos and generated footage reuse rights remain unverified. Browser and production build verification pending.
