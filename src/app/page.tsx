import { CinematicHero } from "@/features/hero/cinematic-hero";
import { ProductStory } from "@/features/storytelling/product-story";
import { ProductGrid } from "@/features/products/product-grid";
import { BrandSections, BrandFAQ } from "@/features/brand/brand-sections";
import { SiteHeader } from "@/shared/layout/site-header";
import { BrandFooter } from "@/shared/layout/brand-footer";
import { catalog } from "@/infrastructure/catalog/products";
import "@/features/brand/brand.css";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content">
        <CinematicHero />
        <ProductStory products={catalog} />
        <ProductGrid products={catalog} />
        <BrandSections products={catalog} />
        <BrandFAQ />
      </main>
      <BrandFooter products={catalog} />
    </>
  );
}
