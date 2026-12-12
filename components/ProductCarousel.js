import Photo from './Photo';

function Card({ p, hidden }) {
  return (
    <a
      href="#contact"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className="group mr-4 block w-[240px] shrink-0 sm:w-[290px]"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-t-xl bg-forest/10">
        <Photo src={p.img} alt={hidden ? '' : `${p.name} supplied in bulk`} className="transition-transform duration-700 group-hover:scale-110" />
      </div>
      <div className="flex items-center justify-between rounded-b-xl bg-forest px-5 py-4 text-white transition-colors group-hover:bg-primary">
        <div>
          <p className="text-[11px] uppercase tracking-widest text-white/60">Bulk supply</p>
          <h3 className="mt-0.5 text-lg font-bold">{p.name}</h3>
        </div>
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">&rarr;</span>
      </div>
    </a>
  );
}

export default function ProductCarousel({ products }) {
  return (
    <div>
      <div className="marquee marquee-mask -mx-5 overflow-hidden lg:-mx-8">
        <div className="marquee-track flex w-max">
          {products.map((p) => <Card key={p.name} p={p} />)}
          {products.map((p) => <Card key={`dup-${p.name}`} p={p} hidden />)}
        </div>
      </div>
      <div className="mt-8 text-center">
        <a href="#contact" className="inline-block rounded-full bg-primary px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest">Get a Quote</a>
      </div>
    </div>
  );
}
