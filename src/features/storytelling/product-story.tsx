"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Product } from "@/domain/product";
import { stories } from "./story-content";
import { IngredientArt } from "./ingredient-art";

export function ProductStory({products}:{products:readonly Product[]}) {
  const rootRef=useRef<HTMLElement>(null);
  useEffect(()=>{
    const root=rootRef.current;
    if(!root || products.length<2) return;
    gsap.registerPlugin(ScrollTrigger);
    const panels=Array.from(root.querySelectorAll<HTMLElement>(".story-panel"));
    const bars=Array.from(root.querySelectorAll<HTMLElement>(".story-meter-segment"));
    if(panels.length!==products.length) return;
    const mm=gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference) and (min-height: 540px)",()=>{
      root.dataset.enhanced="true";
      gsap.set(panels,{opacity:0});
      gsap.set(panels[0],{opacity:1});
      gsap.set(bars,{opacity:.25});
      gsap.set(bars[0],{opacity:1});
      const tl=gsap.timeline({defaults:{ease:"power1.inOut"}});
      for(let i=1;i<panels.length;i++){
        const t=i-0.28;
        const next=panels[i];
        const previous=panels[i-1];
        tl.to(previous,{opacity:0,duration:.56},t)
          .to(next,{opacity:1,duration:.56},t)
          .fromTo(next.querySelector(".story-bottle"),{y:42,rotation:9,scale:.93},{y:0,rotation:-7,scale:1,duration:.56,immediateRender:false},t)
          .fromTo(next.querySelector(".story-copy"),{y:24},{y:0,duration:.56,immediateRender:false},t)
          .fromTo(next.querySelector(".ingredient-art"),{scale:.88,rotation:-6},{scale:1,rotation:0,duration:.56,immediateRender:false},t)
          .to(bars[i-1],{opacity:.25,duration:.56},t)
          .to(bars[i],{opacity:1,duration:.56},t);
      }
      // Hold the first and final compositions briefly before leaving the section.
      tl.to({},{duration:.35});
      const trigger=ScrollTrigger.create({trigger:root,start:"top top",end:"bottom bottom",animation:tl,scrub:.4,invalidateOnRefresh:true});
      let frame=0;
      const refresh=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>ScrollTrigger.refresh());};
      const observer=new ResizeObserver(refresh);
      const hero=document.querySelector(".cinematic-hero");
      if(hero) observer.observe(hero);
      refresh();
      return ()=>{
        observer.disconnect();
        cancelAnimationFrame(frame);
        trigger.kill();
        tl.kill();
        delete root.dataset.enhanced;
      };
    });
    return ()=>mm.revert();
  },[products]);
  return <section ref={rootRef} id="discover" className="product-story" aria-label="Discover the four Spraylite varieties" style={{"--story-count":products.length} as CSSProperties}>
    <div className="story-stage">
      {products.map((product,index)=>{
        const story=stories[product.id];
        return <article key={product.id} className="story-panel" style={{"--story-bg":story.background,"--story-glow":story.glow,"--story-light":story.light} as CSSProperties}>
          <div className="story-inner">
            <div className="story-copy">
              <p className="eyebrow story-kicker">DISCOVER THE RANGE <span> / 0{index+1}</span></p>
              <h2>{story.headline}</h2>
              <p className="story-name">{product.name} Cooking Spray</p>
              <p className="story-description">{story.description}</p>
            </div>
            <div className="story-visual">
              <span className="story-ingredient-label" aria-hidden="true">{story.ingredient}</span>
              <IngredientArt motif={story.motif}/>
              <Image className="story-bottle" src={product.image} alt={`Spraylite ${product.name} cooking spray`} width={360} height={800} sizes="(max-width: 767px) 40vw, 25vw" unoptimized />
              <span className="story-shadow" aria-hidden="true"/>
            </div>
          </div>
        </article>;
      })}
      <div className="story-controls">
        <div className="story-meter" aria-hidden="true">{products.map(p=><span key={p.id} className="story-meter-segment"/>)}</div>
        <span className="story-scroll-text" aria-hidden="true">Scroll to discover</span>
        <a href="#shop" className="story-shop">Shop the collection <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </section>;
}
