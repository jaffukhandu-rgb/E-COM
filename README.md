# Spraylite — E-commerce homepage

Frontend assessment prototype for a responsive cooking spray storefront. No real checkout, accounts, backend, or payment processing.

## Development

Requires Node.js 22 LTS and npm.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run typecheck`, `npm run lint`, and `npm run build` before deployment.

## Architecture

Next.js App Router, React, TypeScript, Tailwind CSS and GSAP ScrollTrigger. Feature-oriented presentation; domain types and rules; application-level shopping state; infrastructure for static catalog and local storage. The cinematic canvas is separate from shopping state.

## Assets

Extract the supplied Spraylite Brand Assets and Hero Frames archives into the repository root, preserving `public/images/`. The desktop sequence has 124 frames; mobile has 62. The first phase intentionally does not publish the original brand assets or generated footage; commercial reuse rights are unverified.

## Status

Initial foundation in progress. Product storytelling, cart/wishlist UI and deployment are subsequent phases. Prices will be illustrative, not live prices. This is an independent assessment demo, not the official store.
