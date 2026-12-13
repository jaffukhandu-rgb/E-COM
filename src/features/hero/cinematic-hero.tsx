"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DESKTOP_SEQUENCE, MOBILE_SEQUENCE, frameIndex, frameUrl } from "./frame-config";

export function CinematicHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add({mobile:"(max-width: 767px)", desktop:"(min-width: 768px)", reduce:"(prefers-reduced-motion: reduce)"}, context => {
      const { mobile, reduce } = context.conditions!;
      const sequence = mobile ? MOBILE_SEQUENCE : DESKTOP_SEQUENCE;
      let disposed = false;
      let trigger: ScrollTrigger | undefined;
      let desired = 0;
      let drawn = -1;
      let next = 1;
      const loaded = new Map<number,HTMLImageElement>();
      const pending = new Set<HTMLImageElement>();
      canvas.width = sequence.width;
      canvas.height = sequence.height;
      function draw() {
        if (disposed || !loaded.size) return;
        let best = -1;
        let distance = Infinity;
        for (const index of loaded.keys()) {
          const d = Math.abs(index-desired);
          if (d < distance) { best = index; distance = d; }
        }
        if (best === drawn) return;
        const image = loaded.get(best);
        if (!image) return;
        ctx!.clearRect(0,0,sequence.width,sequence.height);
        ctx!.drawImage(image,0,0,sequence.width,sequence.height);
        drawn = best;
      }
      function load(index: number,onDone: (ok: boolean)=>void) {
        const image = new Image();
        pending.add(image);
        image.onload = () => {
          pending.delete(image);
          if (disposed) return;
          loaded.set(index,image);
          draw();
          onDone(true);
        };
        image.onerror = () => { pending.delete(image); if (!disposed) onDone(false); };
        image.src = frameUrl(sequence,index);
      }
      function pump() {
        if (disposed || next >= sequence.count) return;
        load(next++,pump);
      }
      load(0,ok => {
        if (!ok || disposed) return;
        section.dataset.frameReady = "true";
        if (reduce) return;
        section.dataset.scrollActive = "true";
        trigger = ScrollTrigger.create({
          trigger:section,start:"top top",end:"bottom bottom",
          onUpdate:self => { desired=frameIndex(self.progress,sequence.count); draw(); }
        });
        desired=frameIndex(trigger.progress,sequence.count);
        draw();
        for (let i=0;i<4;i++) pump();
      });
      return () => {
        disposed=true;
        trigger?.kill();
        for (const image of pending) { image.onload=null; image.onerror=null; image.src=""; }
        pending.clear(); loaded.clear();
        delete section.dataset.frameReady;
        delete section.dataset.scrollActive;
        ctx.clearRect(0,0,canvas.width,canvas.height);
      };
    });
    return () => mm.revert();
  },[]);
  return <section ref={sectionRef} className="cinematic-hero" aria-labelledby="hero-title">
    <div className="hero-stage">
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true"/>
      <div className="hero-copy">
        <p className="eyebrow text-[#f2c438]">THE FIRST SPRAY</p>
        <h1 id="hero-title">Every great meal starts with <em>a spray.</em></h1>
        <p className="hero-description">Less oil. More control. Better taste.</p>
        <a className="hero-cta" href="#shop">Shop the range <span aria-hidden="true">↗</span></a>
      </div>
      <p className="hero-scroll-hint" aria-hidden="true">Scroll to explore <span>↓</span></p>
    </div>
  </section>;
}
