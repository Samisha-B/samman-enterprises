'use client';
import { useRef } from 'react';
import Photo from './Photo';

export default function ProductCarousel({ products }) {
  const track = useRef(null);
  const scroll = (dir) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * Math.min(340, el.clientWidth * 0.8), behavior: 'smooth' });
  };

  return (
    <div>
      <div ref={track} className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-4 [scrollbar-width:none] lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden">
        {products.map((p) => (
          <a key={p.name} href="#contact" className="group w-[72%] shrink-0 snap-start sm:w-[300px] lg:w-[calc(25%-12px)]">
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-xl bg-forest/10">
              <Photo src={p.img} alt={`${p.name} supplied in bulk`} className="transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="flex items-center justify-between rounded-b-xl bg-forest px-5 py-4 text-white transition-colors group-hover:bg-primary">
              <div>
                <p className="text-[11px] uppercase tracking-widest text-white/60">Bulk supply</p>
                <h3 className="mt-0.5 text-lg font-bold">{p.name}</h3>
              </div>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">&rarr;</span>
            </div>
          </a>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-center gap-4">
        <button onClick={() => scroll(-1)} aria-label="Previous products" className="flex h-11 w-11 items-center justify-center rounded-full border border-forest/30 text-forest transition-colors hover:bg-forest hover:text-white">&larr;</button>
        <a href="#contact" className="rounded-full bg-primary px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest">Get a Quote</a>
        <button onClick={() => scroll(1)} aria-label="Next products" className="flex h-11 w-11 items-center justify-center rounded-full border border-forest/30 text-forest transition-colors hover:bg-forest hover:text-white">&rarr;</button>
      </div>
    </div>
  );
}
