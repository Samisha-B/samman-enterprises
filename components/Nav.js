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
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? 'bg-warm/95 shadow-sm backdrop-blur' : 'bg-transparent'}`}>
      <nav className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-300 lg:px-8 ${scrolled ? 'h-14' : 'h-[72px]'}`}>
        <a href="#home" className={`flex items-center gap-2 font-heading text-lg font-extrabold tracking-tight ${scrolled || open ? 'text-forest' : 'text-white'}`}>
          <span className={scrolled || open ? 'text-primary' : 'text-fresh'}><Leaf /></span>
          Samman Enterprises
        </a>
        <div className="hidden items-center gap-8 lg:flex">
          {links.map(([l, h]) => (
            <a key={h} href={h} className={`text-sm font-medium transition-colors ${scrolled ? 'text-charcoal hover:text-primary' : 'text-white/90 hover:text-white'}`}>{l}</a>
          ))}
          <a href="#contact" className="rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-fresh">Get a Quote</a>
        </div>
        <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className={`flex h-11 w-11 items-center justify-center lg:hidden ${scrolled || open ? 'text-forest' : 'text-white'}`}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>
      {open && (
        <div className="border-t border-sage bg-warm px-5 pb-6 pt-2 lg:hidden">
          {links.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="block border-b border-sage py-3.5 font-medium text-charcoal">{l}</a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="mt-5 block rounded-md bg-primary py-3.5 text-center font-semibold text-white">Get a Quote</a>
        </div>
      )}
    </header>
  );
}
