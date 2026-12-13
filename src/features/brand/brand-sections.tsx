import Image from "next/image";
import type { Product } from "@/domain/product";

const highlights = [
  { title: "Spray, not pour", description: "A spray-format cooking oil for your everyday kitchen routine.", icon: "spray" },
  { title: "Find your flavour", description: "Explore Olive Oil, Butter Flavour, Natural and Rice Bran Oil.", icon: "range" },
  { title: "Everyday inspiration", description: "From breakfast ideas to evening meals, discover a variety for your cooking style.", icon: "pan" },
] as const;

function HighlightIcon({ kind }: { kind: typeof highlights[number]["icon"] }) {
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "spray" && <>
        <rect x="7" y="16" width="15" height="25" rx="4" />
        <path d="M11 16V9h11v7M22 11h4M28 12l10-5M29 16h12M28 20l10 5" />
      </>}
      {kind === "range" && <>
        <rect x="5" y="9" width="15" height="13" rx="3" /><rect x="28" y="9" width="15" height="13" rx="3" />
        <rect x="5" y="29" width="15" height="13" rx="3" /><rect x="28" y="29" width="15" height="13" rx="3" />
      </>}
      {kind === "pan" && <>
        <path d="M6 24h28v5a12 12 0 0 1-12 12h-4A12 12 0 0 1 6 29v-5ZM34 26l9-5M14 18c-3-4 3-5 0-9M23 18c-3-4 3-5 0-9" />
      </>}
    </svg>
  );
}

export function BrandSections({ products }: { products: readonly Product[] }) {
  return (
    <>
      <section className="brand-benefits brand-container" id="why-spraylite" aria-labelledby="benefits-title">
        <div className="brand-section-intro">
          <div>
            <p className="eyebrow brand-kicker">The Spraylite approach</p>
            <h2 id="benefits-title">A little spray.<br />A world of possibilities.</h2>
          </div>
          <p>Four distinctive cooking sprays, one simple format. Explore the collection and find inspiration for your next meal.</p>
        </div>
        <div className="brand-highlight-grid">
          {highlights.map((item, index) => (
            <article className="brand-highlight" key={item.title}>
              <div className="brand-highlight-top">
                <span className="brand-icon"><HighlightIcon kind={item.icon} /></span>
                <span aria-hidden="true">0{index + 1}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="brand-editorial" aria-labelledby="editorial-title">
        <div className="brand-editorial-inner">
          <div className="brand-editorial-copy">
            <p className="eyebrow">From your first meal to your last</p>
            <h2 id="editorial-title">Make the everyday <em>your own.</em></h2>
            <p>Breakfast pancakes, a colourful lunch or dinner with friends. Find a cooking spray to match the moment.</p>
            <a className="brand-action" href="#shop">Explore the collection <span aria-hidden="true">↗</span></a>
          </div>
          <div className="brand-lineup">
            {products.map(product => (
              <div className="brand-lineup-product" key={product.id}>
                <div className="brand-lineup-image">
                  <Image src={product.image} alt={`Spraylite ${product.name} cooking spray`} width={255} height={990} unoptimized />
                </div>
                <span>{product.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const questions = [
  { question: "Which Spraylite varieties are featured?", answer: "This collection showcases Olive Oil, Butter Flavour, Natural and Rice Bran Oil cooking sprays." },
  { question: "How should I use a cooking spray?", answer: "Always follow the directions, storage information and safety warnings on the original product label. The serving suggestions on this page are for inspiration." },
  { question: "Where can I find ingredients and nutritional information?", answer: "Refer to the original packaging for the complete ingredient list, allergen information and nutrition facts. This demonstration does not provide verified nutrition or health claims." },
  { question: "Are the displayed prices official?", answer: "No. Prices and stock quantities on this website are illustrative assessment values, not official retail prices or live inventory." },
  { question: "Can I place an order through this website?", answer: "This is an independent frontend assessment, not a live store. You can explore products, add them to your cart and save favourites, but checkout and payments are not available." },
  { question: "Will my cart and wishlist be saved?", answer: "Yes, when browser storage is available. Your selections are stored locally on this browser and device. Clearing site data or using a different browser may remove or change your saved selections." },
] as const;

export function BrandFAQ() {
  return (
    <section className="brand-faq brand-container" id="faq" aria-labelledby="faq-title">
      <div className="brand-faq-intro">
        <p className="eyebrow brand-kicker">Good to know</p>
        <h2 id="faq-title">A few things<br />you might ask.</h2>
        <p>Get to know the range and how this demonstration storefront works.</p>
        <a className="brand-text-link" href="#shop">Back to the collection <span aria-hidden="true">↗</span></a>
      </div>
      <div className="brand-questions">
        {questions.map(({ question, answer }) => (
          <details key={question} className="brand-question">
            <summary>{question}<span aria-hidden="true" className="brand-question-icon" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
