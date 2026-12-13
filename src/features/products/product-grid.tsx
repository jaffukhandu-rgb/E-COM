import { AddButton, SaveButton } from "@/features/shopping/shopping";
import Image from "next/image";
import type { CSSProperties } from "react";
import type { Product } from "@/domain/product";

function ProductCard({ product, index }: { product: Product; index: number }) {
  const palette = { "--tint": product.tint, "--accent": product.accent } as CSSProperties;
  return (
    <article id={`product-${product.id}`} className="collection-card" style={palette}>
      <div className="collection-image">
        <span className="collection-number" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <SaveButton id={product.id} />
        <Image src={product.image} alt={`Spraylite ${product.name} cooking spray can`} width={255} height={990} unoptimized />
      </div>
      <div className="collection-info">
        <h3>{product.name}</h3>
        <p>Demo price <strong>₹{product.demoPriceInr}</strong></p>
      </div>
      <AddButton id={product.id} />
    </article>
  );
}

export function ProductGrid({ products }: { products: readonly Product[] }) {
  return (
    <section id="shop" className="collection-section" aria-labelledby="collection-title">
      <div className="collection-heading">
        <p className="eyebrow collection-kicker">The collection</p>
        <h2 id="collection-title">Find your flavour.</h2>
      </div>
      <div className="collection-grid">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </section>
  );
}
