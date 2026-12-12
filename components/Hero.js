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
        if (bg.current && window.scrollY < 900) bg.current.style.transform = `translateY(${window.scrollY * 0.25}px)`;
      });
    };
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden bg-forest">
      <div ref={bg} className="absolute inset-x-0 -top-20 bottom-0 will-change-transform">
        <Photo src="/images/hero.jpg" alt="Farm field at harvest time" />
      </div>
      <div className="absolute inset-0 bg-forest/70" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-32 lg:px-8">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-fresh">Fresh from the farm</p>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
          Fresh Produce. Strong Partnerships. Reliable Supply.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
          Reputed suppliers of fresh fruits and vegetables, working directly with farmers to deliver consistent, year-round bulk supply to businesses.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a href="#products" className="rounded-md bg-primary px-8 py-3.5 text-center font-semibold text-white transition-colors hover:bg-fresh">Explore Our Products</a>
          <a href="#contact" className="rounded-md border border-white/70 px-8 py-3.5 text-center font-semibold text-white transition-colors hover:bg-white hover:text-forest">Get a Quote</a>
        </div>
      </div>
      <a href="#highlights" aria-label="Scroll down" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80">
        <svg className="animate-bounce" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
      </a>
    </section>
  );
}
