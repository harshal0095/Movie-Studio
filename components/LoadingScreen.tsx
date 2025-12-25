
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const LoadingScreen: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.to(textRef.current, { opacity: 1, y: 0, duration: 1.5, ease: "power4.out" })
      .to(barRef.current, { scaleX: 1, duration: 2, ease: "power2.inOut" }, "-=0.5")
      .to(containerRef.current, { y: '-100%', duration: 1, ease: "power4.inOut" });
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 z-[10000] bg-black flex flex-col items-center justify-center overflow-hidden">
      <div className="relative">
        <h1 ref={textRef} className="cinematic-font text-2xl md:text-5xl tracking-[0.5em] opacity-0 translate-y-10">
          AESTHETIX <span className="text-amber-500">STUDIOS</span>
        </h1>
        <div className="mt-8 w-full h-[1px] bg-zinc-900">
          <div ref={barRef} className="h-full bg-amber-500 origin-left scale-x-0"></div>
        </div>
      </div>
      <div className="absolute bottom-12 flex flex-col items-center gap-4">
        <div className="text-[8px] tracking-[0.4em] text-zinc-600 uppercase">
          Initializing Audio Engine & Multiverse Connection...
        </div>
        <div className="text-[10px] tracking-[0.2em] text-amber-500/40 font-bold uppercase animate-pulse">
          Use headphones for the full cinematic experience
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
