import { CinematicHero } from "@/features/hero/cinematic-hero";
import { SiteHeader } from "@/shared/layout/site-header";
import { catalog } from "@/infrastructure/catalog/products";
export default function Home() {
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <SiteHeader />
    <main id="main-content">
      <CinematicHero />
      <section id="shop" className="mx-auto max-w-6xl px-6 py-20">
        <p className="eyebrow text-[#6a713b]">THE COLLECTION</p>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight">Find your flavour.</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {catalog.map(product => <article key={product.id} className="rounded-2xl bg-white p-4">
            <div className="mb-4 flex h-36 items-center justify-center rounded-xl text-sm font-semibold" style={{backgroundColor:product.tint,color:"#253024"}}>{product.name}</div>
            <h3 className="font-semibold">{product.name}</h3>
            <p className="mt-1 text-sm text-neutral-600">Cooking spray</p>
          </article>)}
        </div>
      </section>
    </main>
    <footer className="border-t border-black/10 px-6 py-8 text-center text-sm text-neutral-600">Spraylite • Independent frontend assessment prototype</footer>
  </>;
}
