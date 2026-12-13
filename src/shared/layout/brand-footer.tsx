import Image from "next/image";
import type { Product } from "@/domain/product";

export function BrandFooter({ products }: { products: readonly Product[] }) {
  return (
    <footer className="brand-footer">
      <div className="brand-footer-grid">
        <div>
          <a className="brand-footer-logo" href="#main-content" aria-label="Spraylite home">
            <Image src="/images/branding/logo.png" alt="Spraylite" width={86} height={74} unoptimized />
          </a>
          <p className="brand-footer-tagline">Every great meal starts with a spray.</p>
        </div>
        <nav aria-label="Explore Spraylite">
          <h2>Explore</h2>
          <ul>
            <li><a href="#main-content">Home</a></li>
            <li><a href="#discover">Discover</a></li>
            <li><a href="#shop">Collection</a></li>
            <li><a href="#why-spraylite">Why Spraylite?</a></li>
            <li><a href="#faq">FAQs</a></li>
          </ul>
        </nav>
        <nav aria-label="Product collection">
          <h2>The collection</h2>
          <ul>
            {products.map(product => (
              <li key={product.id}><a href={`#product-${product.id}`}>{product.name}</a></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="brand-footer-bottom">
        <p>Independent frontend assessment. Product prices and stock quantities are illustrative. This is not an official Spraylite store; no orders or payments are processed.</p>
        <a href="#main-content">Back to top <span aria-hidden="true">↑</span></a>
      </div>
    </footer>
  );
}
