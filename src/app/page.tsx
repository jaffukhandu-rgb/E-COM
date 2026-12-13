import { CinematicHero } from "@/features/hero/cinematic-hero";
import { ProductStory } from "@/features/storytelling/product-story";
import { ProductGrid } from "@/features/products/product-grid";
import { SiteHeader } from "@/shared/layout/site-header";
import { catalog } from "@/infrastructure/catalog/products";

export default function Home() {
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <SiteHeader />
    <main id="main-content">
      <CinematicHero />
      <ProductStory products={catalog}/>
      <ProductGrid products={catalog}/>
    </main>
    <footer className="border-t border-black/10 px-6 py-8 text-center text-sm text-neutral-600">Spraylite • Independent frontend assessment prototype</footer>
  </>;
}
