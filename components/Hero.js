'use client';
import { useEffect, useRef } from 'react';
import Photo from './Photo';

export default function Hero() {
  const bg = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf;
    const f = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (bg.current && window.scrollY < 900) bg.current.style.transform = `translateY(${window.scrollY * 0.2}px)`;
      });
    };
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  return (
    <section id="home" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-forest">
      <div ref={bg} className="absolute inset-x-0 -top-16 bottom-0 will-change-transform">
        <Photo src="/images/hero.png" alt="Green farm field at harvest time" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/5 to-black/70" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-10 pt-32 lg:px-8 lg:pb-14">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/80">Fresh from the farm</p>
        <p aria-hidden="true" className="select-none font-heading text-[19vw] font-extrabold uppercase leading-[0.85] tracking-tighter text-warm lg:text-[15vw]">Samman</p>
        <p aria-hidden="true" className="mt-2 text-sm font-semibold uppercase tracking-[0.5em] text-white/80 sm:text-base">Enterprises</p>

        <div className="mt-10 grid items-end gap-8 lg:grid-cols-12">
          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl lg:col-span-6">
            Fresh Produce. Strong Partnerships. Reliable Supply.
          </h1>
          <div className="flex gap-4 rounded-xl border border-white/20 bg-black/35 p-3 backdrop-blur-md lg:col-span-6">
            <div className="relative hidden aspect-[4/3] w-40 shrink-0 overflow-hidden rounded-lg bg-forest/50 sm:block">
              <Photo src="/images/process/step-4.png" alt="Fresh produce crates" />
            </div>
            <div className="flex flex-col justify-between gap-4 p-1">
              <p className="text-sm leading-relaxed text-white/90">
                Reputed suppliers of fresh fruits and vegetables, working directly with farmers to deliver consistent, year-round bulk supply to businesses.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href="#products" className="rounded-md bg-fresh px-6 py-3 text-center text-sm font-semibold text-forest transition-colors hover:bg-white">Explore Our Products</a>
                <a href="#contact" className="rounded-md border border-white/70 px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-white hover:text-forest">Get a Quote</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <a href="#highlights" aria-label="Scroll down" className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 text-white/70 lg:block">
        <svg className="animate-bounce" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
      </a>
    </section>
  );
}
