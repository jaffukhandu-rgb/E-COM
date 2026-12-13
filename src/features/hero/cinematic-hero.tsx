"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DESKTOP_SEQUENCE, MOBILE_SEQUENCE, frameUrl } from "./frame-config";
import { createFrameLoader } from "./frame-loader";

export function CinematicHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add({
      mobile: "(max-width: 767px)",
      desktop: "(min-width: 768px)",
      reduce: "(prefers-reduced-motion: reduce)",
    }, ({ conditions }) => {
      if (conditions?.reduce) return;
      const sequence = conditions?.mobile ? MOBILE_SEQUENCE : DESKTOP_SEQUENCE;
      canvas.width = sequence.width;
      canvas.height = sequence.height;
      const loader = createFrameLoader(sequence, image => {
        ctx.drawImage(image, 0, 0);
        if (!section.dataset.frameReady) section.dataset.frameReady = "true";
      });

      section.dataset.scrollActive = "true";
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        onUpdate: self => loader.seek(self.progress),
      });
      loader.seek(trigger.progress);

      return () => {
        trigger.kill();
        loader.dispose();
        delete section.dataset.frameReady;
        delete section.dataset.scrollActive;
      };
    });
    return () => mm.revert();
  },[]);
  return <section ref={sectionRef} className="cinematic-hero" aria-labelledby="hero-title">
    <div className="hero-stage">
      <div className="hero-media" aria-hidden="true">
        {/* Adjacent still remains available even if the first animation frame fails. */}
        <picture>
          <source media="(max-width: 767px)" srcSet={frameUrl(MOBILE_SEQUENCE, 1)} />
          <img src={frameUrl(DESKTOP_SEQUENCE, 1)} alt="" fetchPriority="high" />
        </picture>
        <canvas ref={canvasRef} className="hero-canvas" />
      </div>
      <div className="hero-copy">
        <p className="eyebrow">Spraylite cooking sprays</p>
        <h1 id="hero-title">Every great meal starts with <em>a spray.</em></h1>
        <p className="hero-description">Four varieties for the way you cook.</p>
        <a className="hero-cta" href="#shop">Shop the range <span aria-hidden="true">↗</span></a>
      </div>
      <p className="hero-scroll-hint" aria-hidden="true">
        <span>↓</span> Scroll to explore
      </p>
    </div>
  </section>;
}
