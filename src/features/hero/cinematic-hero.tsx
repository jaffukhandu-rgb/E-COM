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
      const radius = mobile ? 8 : 12;
      let disposed = false;
      let trigger: ScrollTrigger | undefined;
      let desired = 0;
      let drawn = -1;
      const loaded = new Map<number,HTMLImageElement>();
      const pending = new Map<number,HTMLImageElement>();
      const failed = new Set<number>();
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
      function trim() {
        for (const index of loaded.keys()) {
          if (Math.abs(index-desired)>radius && index!==drawn) loaded.delete(index);
        }
      }
      function load(index: number,onDone: (ok: boolean)=>void) {
        const image = new Image();
        image.decoding="async";
        pending.set(index,image);
        image.onload = () => {
          pending.delete(index);
          if (disposed) return;
          loaded.set(index,image);
          draw();
          trim();
          onDone(true);
        };
        image.onerror = () => {
          pending.delete(index);
          if (!disposed) { failed.add(index); onDone(false); }
        };
        image.src = frameUrl(sequence,index);
      }
      function pump() {
        if (disposed || reduce) return;
        const candidates: number[]=[];
        for (let delta=0;delta<=radius;delta++) {
          candidates.push(desired+delta);
          if(delta) candidates.push(desired-delta);
        }
        for (const index of candidates) {
          if(pending.size>=4) break;
          if(index<0 || index>=sequence.count || pending.has(index) || loaded.has(index) || failed.has(index)) continue;
          load(index,pump);
        }
      }
      function seek(progress: number) {
        desired=frameIndex(progress,sequence.count);
        draw();
        trim();
        pump();
      }
      load(0,ok => {
        if (!ok || disposed) return;
        section.dataset.frameReady = "true";
        if (reduce) return;
        section.dataset.scrollActive = "true";
        trigger = ScrollTrigger.create({
          trigger:section,start:"top top",end:"bottom bottom",
          onUpdate:self => seek(self.progress)
        });
        seek(trigger.progress);
      });
      return () => {
        disposed=true;
        trigger?.kill();
        for (const image of pending.values()) { image.onload=null; image.onerror=null; image.src=""; }
        pending.clear(); loaded.clear(); failed.clear();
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
