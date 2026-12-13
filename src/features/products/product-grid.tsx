import Image from "next/image";
import type { Product } from "@/domain/product";

export function ProductGrid({products}:{products:readonly Product[]}) {
  return <section id="shop" className="collection-section" aria-labelledby="collection-title">
    <div className="collection-heading">
      <div><p className="eyebrow collection-kicker">THE SPRAYLITE COLLECTION</p><h2 id="collection-title">Find your flavour.</h2></div>
      <p>Four varieties. Endless everyday inspiration.</p>
    </div>
    <div className="collection-grid">
      {products.map((product,index)=><article className="collection-card" key={product.id}>
        <div className="collection-image" style={{backgroundColor:product.tint}}>
          <span className="collection-number" aria-hidden="true">0{index+1}</span>
          <Image src={product.image} alt={`Spraylite ${product.name} cooking spray`} width={220} height={520} sizes="(max-width: 767px) 40vw, 22vw" unoptimized />
        </div>
        <div className="collection-info"><span className="collection-dot" style={{background:product.accent}} aria-hidden="true"/><div><h3>{product.name}</h3><p>Cooking spray</p></div></div>
      </article>)}
    </div>
  </section>;
}
