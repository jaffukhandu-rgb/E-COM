# Spraylite — E-commerce homepage

Independent frontend assessment for a responsive cooking spray storefront. No real checkout, accounts, backend or payments.

## Setup
Requires Node.js 22 LTS and npm.
1. Extract the supplied Brand Assets and Hero Frames archives into this repository root, preserving public/images/.
2. Run npm install, then npm run dev. Open http://localhost:3000.
3. Run npm run lint, npm run typecheck and npm run build before deployment.

## Architecture
Next.js App Router, React, TypeScript, Tailwind CSS, GSAP ScrollTrigger + Canvas.
- src/app: route composition and global styling.
- src/features: feature-level UI and animation.
- src/domain: framework-independent product types.
- src/infrastructure: static catalog and later storage.
- src/shared: shared layout and UI.
- Application-level Context/reducer for shopping is planned for the next phase.

## Hero
Desktop: 124 frames at 1260x720. Mobile: 62 frames at 672x576. Separate responsive frame sets, first-frame-first loading, four concurrent requests, closest available frame while loading, cleanup on breakpoint change and unmount, reduced-motion still, no sticky scroll if first frame fails.

## Status
Phase 1 foundation and cinematic hero implementation. Catalog layout is a skeleton, not finished shopping UI. Logo and product assets are not yet integrated; original imagery and frames must be imported separately. Fonts are system fallbacks until brand typography is integrated. No production build or browser test has been performed yet. No prices or product claims have been invented. Commercial reuse rights for supplied brand photos and generated footage have not been verified.
