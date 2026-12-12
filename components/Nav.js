'use client';
import { useEffect, useState } from 'react';

const links = [
  ['Home', '#home'],
  ['About Us', '#about'],
  ['Our Products', '#products'],
  ['Contract Farming', '#contract-farming'],
  ['Contact', '#contact'],
];

function Leaf() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 4C10 4 4 9 4 16c0 2 .6 3.4 1.2 4C6.5 14 11 11 16 9c-4 3-7 6.5-8.5 11.5C16 20 20 14 20 4z" />
    </svg>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoOk, setLogoOk] = useState(true);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 60);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  const dark = scrolled || open;
  const glass = dark
    ? 'border-white/60 bg-white/65 text-charcoal shadow-lg shadow-black/10'
    : 'border-white/25 bg-white/10 text-white shadow-lg shadow-black/10';

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-6">
      <nav className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-3 backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 sm:px-5 ${scrolled ? 'h-14' : 'h-16'} ${glass}`}>
        <a href="#home" aria-label="Samman Enterprises home" className={`flex items-center gap-2 font-heading text-base font-extrabold tracking-tight sm:text-lg ${dark ? 'text-forest' : 'text-white'}`}>
          {logoOk ? (
            <>
              <img
                src="/images/logo.png"
                alt="Samman logo"
                onError={() => setLogoOk(false)}
                className={`w-auto object-contain transition-all duration-300 ${scrolled ? 'h-11' : 'h-14'} ${dark ? '' : 'brightness-0 invert'}`}
              />
              <span className="hidden sm:inline">Enterprises</span>
            </>
          ) : (
            <>
              <span className={dark ? 'text-primary' : 'text-fresh'}><Leaf /></span>
              Samman Enterprises
            </>
          )}
        </a>
        <div className="hidden items-center gap-7 lg:flex">
          {links.map(([l, h]) => (
            <a key={h} href={h} className={`text-sm font-medium transition-colors ${dark ? 'text-charcoal hover:text-primary' : 'text-white/90 hover:text-white'}`}>{l}</a>
          ))}
          <a href="#contact" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest">Get a Quote</a>
        </div>
        <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className="flex h-11 w-11 items-center justify-center lg:hidden">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>
      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-3xl border border-white/60 bg-white/80 p-5 shadow-lg backdrop-blur-xl lg:hidden">
          {links.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="block border-b border-charcoal/10 py-3.5 font-medium text-charcoal">{l}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="mt-5 block rounded-full bg-primary py-3.5 text-center font-semibold text-white">Get a Quote</a>
        </div>
      )}
    </header>
  );
}
