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
    <footer className="site-footer">
      <span>Spraylite · Independent frontend assessment</span>
      <a href="#main-content">Back to top <span aria-hidden="true">↑</span></a>
    </footer>
  </>;
}
