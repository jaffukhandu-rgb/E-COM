"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Product } from "@/domain/product";
import { stories } from "./story-content";

const numberLabel = (value: number) => String(value).padStart(2, "0");

function animateStory(root: HTMLElement) {
  const panels = Array.from(root.querySelectorAll<HTMLElement>(".story-panel"));
  const steps = root.querySelectorAll(".story-meter-segment");
  const numbers = root.querySelectorAll(".story-index span");
  if (panels.length < 2 || steps.length !== panels.length) return;

  let timeline: gsap.core.Timeline | undefined;
  try {
    timeline = gsap.timeline({ paused: true, defaults: { ease: "power1.inOut" } });
    root.dataset.enhanced = "true";
    for (let i = 1; i < panels.length; i++) {
      const t = i - 0.28;
      const previous = panels[i - 1];
      const next = panels[i];
      // Keep an opaque backdrop underneath the dissolve. Copy leaves before
      // the next title appears, in either direction of scroll.
      timeline
        .to(next, { opacity: 1, duration: 0.56 }, t)
        .to(previous.querySelector(".story-copy"), { opacity: 0, y: -10, duration: 0.26 }, t)
        .to(previous.querySelector(".story-bottle"), { opacity: 0, yPercent: -3, duration: 0.32 }, t)
        .fromTo(next.querySelector(".story-bottle"),
          { opacity: 0, yPercent: 4, rotation: 2 },
          { opacity: 1, yPercent: 0, rotation: 0, duration: 0.38, immediateRender: false }, t + 0.18)
        .fromTo(next.querySelector(".story-copy"),
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.28, immediateRender: false }, t + 0.28)
        .to(steps[i], { scaleX: 1, duration: 0.56 }, t)
        .set(numbers[i - 1], { opacity: 0 }, t + 0.28)
        .set(numbers[i], { opacity: 1 }, t + 0.28)
        .set(previous, { opacity: 0 }, t + 0.56);
    }
    timeline.to({}, { duration: 0.35 });
    const trigger = ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: "bottom bottom",
      animation: timeline,
      scrub: 0.2,
    });
    return () => {
      trigger.kill();
      delete root.dataset.enhanced;
    };
  } catch (error) {
    delete root.dataset.enhanced;
    timeline?.revert();
    console.warn("Could not start product animation. Showing all varieties.", error);
  }
}

export function ProductStory({ products }: { products: readonly Product[] }) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference) and (min-height: 540px)", () => animateStory(root));
    return () => media.revert();
  }, [products]);

  return (
    <section ref={rootRef} id="discover" className="product-story" aria-label="Discover the range"
      style={{ "--story-count": products.length } as CSSProperties}>
      <div className="story-stage">
        {products.map(product => {
          const story = stories[product.id];
          const palette = {
            "--story-bg": story.background,
            "--story-glow": story.glow,
            "--story-light": story.light,
          } as CSSProperties;
          return (
            <article key={product.id} className="story-panel" style={palette}>
              <div className="story-inner">
                <div className="story-copy">
                  <p className="eyebrow story-kicker">Spraylite cooking spray</p>
                  <h2>{product.name}</h2>
                  <p className="story-description">{story.description}</p>
                </div>
                <div className="story-visual">
                  <Image className="story-bottle" src={product.image}
                    alt={`Spraylite ${product.name} cooking spray`} width={255} height={990} unoptimized />
                </div>
              </div>
            </article>
          );
        })}
        <div className="story-controls">
          <div className="story-meter" aria-hidden="true">
            <span className="story-index">
              {products.map((p, i) => <span key={p.id}>{numberLabel(i + 1)}</span>)}
            </span>
            <div className="story-track">
              {products.map(p => <span className="story-meter-segment" key={p.id} />)}
            </div>
            <span>{numberLabel(products.length)}</span>
          </div>
          <a href="#shop" className="story-shop">View collection <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
  );
}
