import Nav from '../components/Nav';
import Hero from '../components/Hero';
import Photo from '../components/Photo';
import Reveal from '../components/Reveal';
import ContactForm from '../components/ContactForm';
import { SITE, PRODUCTS } from '../lib/site';

const Icon = ({ d }) => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);

const highlights = [
  { t: 'Direct Farm Sourcing', d: 'Produce sourced straight from the farms we work with.', i: <path d="M3 21h18M5 21V10l7-6 7 6v11M10 21v-6h4v6" /> },
  { t: 'Contract Farming Partnerships', d: 'Agreements with marginal and large-scale farmers.', i: <path d="M12 3v18M12 8c0-3 2-5 5-5 0 3-2 5-5 5zM12 13c0-3-2-5-5-5 0 3 2 5 5 5z" /> },
  { t: 'Bulk Supply', d: 'Fresh fruits and vegetables in bulk quantities.', i: <path d="M3 7l9-4 9 4-9 4-9-4zM3 7v10l9 4 9-4V7M12 11v10" /> },
  { t: 'Year-Round Availability', d: 'Cultivation planned for consistent supply through the year.', i: <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4M12 8a4 4 0 100 8 4 4 0 000-8z" /> },
];

const steps = [
  ['Understand Your Requirements', 'We understand your product requirements, quantities, quality expectations and delivery schedules.'],
  ['Long-Term Agreements', 'We establish contract farming agreements based on business requirements and market demand.'],
  ['Farm-Planned Cultivation', 'We collaborate with marginal and large-scale farmers to plan cultivation around agreed requirements.'],
  ['Fresh Bulk Supply', 'Fresh produce is sourced directly from farms and supplied according to agreed schedules.'],
];

const eyebrow = 'mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-primary';
const h2 = 'text-3xl font-extrabold leading-tight text-forest sm:text-4xl';

export default function Home() {
  const q = encodeURIComponent(SITE.address);
  return (
    <>
      <Nav />
      <main>
        <Hero />

        <section id="highlights" className="border-b border-sage bg-warm">
          <div className="mx-auto grid max-w-7xl sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h, i) => (
              <Reveal key={h.t} delay={i * 80} className="border-sage px-6 py-10 sm:border-r lg:last:border-r-0 lg:px-8">
                <div className="text-primary"><Icon d={h.i} /></div>
                <h3 className="mt-4 text-lg font-bold text-forest">{h.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/75">{h.d}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="about" className="bg-warm py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
            <Reveal className="relative lg:col-span-6">
              <div className="relative aspect-[4/5] overflow-hidden bg-sage">
                <Photo src="/images/about-farmers.jpg" alt="Farmers working in a vegetable farm in India" />
              </div>
              <div className="absolute -bottom-4 -right-4 -z-10 hidden h-2/3 w-2/3 bg-sage lg:block" />
            </Reveal>
            <Reveal className="lg:col-span-6" delay={120}>
              <p className={eyebrow}>About Samman</p>
              <h2 className={h2}>Building Reliable Connections Between Farms and Businesses.</h2>
              <p className="mt-6 text-lg leading-relaxed text-charcoal/85">Samman collaborates with marginal and large-scale farmers through contract farming agreements to ensure a consistent, year-round supply of fresh fruits and vegetables in bulk quantities.</p>
              <p className="mt-4 text-lg leading-relaxed text-charcoal/85">By aligning cultivation with market demand and business requirements, we work towards building dependable, long-term agricultural supply partnerships.</p>
              <a href="#contact" className="mt-8 inline-flex items-center gap-2 border-b-2 border-primary pb-1 font-semibold text-primary transition-colors hover:border-fresh hover:text-fresh">Get in Touch <span aria-hidden="true">&rarr;</span></a>
            </Reveal>
          </div>
        </section>

        <section id="products" className="bg-sage py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal className="max-w-2xl">
              <p className={eyebrow}>Our Products</p>
              <h2 className={h2}>Fresh Produce, Sourced with Care.</h2>
              <p className="mt-4 text-lg text-charcoal/80">Quality fruits and vegetables supplied in bulk to meet your business requirements.</p>
            </Reveal>
            <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {PRODUCTS.map((p, i) => (
                <Reveal key={p.name} delay={(i % 4) * 70}>
                  <a href="#contact" className="group block overflow-hidden bg-white shadow-sm transition-shadow hover:shadow-lg">
                    <div className="relative aspect-[4/5] overflow-hidden bg-forest/10">
                      <Photo src={p.img} alt={`${p.name} supplied in bulk`} className="transition-transform duration-700 group-hover:scale-110" />
                    </div>
                    <div className="flex items-center justify-between border-t-2 border-transparent px-4 py-4 transition-colors group-hover:border-fresh">
                      <h3 className="font-bold text-forest">{p.name}</h3>
                      <span className="text-primary transition-transform group-hover:translate-x-1" aria-hidden="true">&rarr;</span>
                    </div>
                  </a>
                </Reveal>
              ))}
              <Reveal delay={210}>
                <a href="#contact" className="flex h-full min-h-[200px] flex-col justify-end bg-forest p-6 text-white transition-colors hover:bg-primary">
                  <h3 className="text-xl font-bold">Need a bulk quote?</h3>
                  <p className="mt-2 text-sm text-white/80">Tell us your requirements.</p>
                  <span className="mt-4 font-semibold">Get a Quote &rarr;</span>
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="contract-farming" className="bg-warm py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal className="max-w-2xl">
              <p className={eyebrow}>Contract Farming</p>
              <h2 className={h2}>How Our Contract Farming Works</h2>
            </Reveal>
            <ol className="relative mt-14 ml-4 border-l-2 border-fresh/50 lg:ml-0 lg:grid lg:grid-cols-4 lg:gap-8 lg:border-l-0 lg:border-t-2 lg:pt-10">
              {steps.map(([t, d], i) => (
                <li key={t} className="relative pb-12 pl-8 last:pb-0 lg:pb-0 lg:pl-0">
                  <span className="absolute -left-[21px] top-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white ring-4 ring-warm lg:-top-[61px] lg:left-0">0{i + 1}</span>
                  <Reveal delay={i * 100}>
                    <div className="relative mb-5 aspect-[16/10] overflow-hidden bg-sage">
                      <Photo src={`/images/process/step-${i + 1}.jpg`} alt={t} />
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary">Step 0{i + 1}</p>
                    <h3 className="mt-1 text-xl font-bold text-forest">{t}</h3>
                    <p className="mt-2 leading-relaxed text-charcoal/80">{d}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="relative overflow-hidden bg-forest py-28 lg:py-40">
          <Photo src="/images/farm-to-business.jpg" alt="Harvested fresh produce from the farm" />
          <div className="absolute inset-0 bg-forest/70" />
          <Reveal className="relative mx-auto max-w-4xl px-5 text-center">
            <h2 className="text-4xl font-extrabold text-white sm:text-5xl">From Our Farms to Your Business.</h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/85">Bringing farmers and businesses together through reliable agricultural sourcing and long-term supply partnerships.</p>
            <a href="#contact" className="mt-10 inline-block rounded-md bg-primary px-8 py-3.5 font-semibold text-white transition-colors hover:bg-fresh">Get a Quote</a>
          </Reveal>
        </section>

        <section id="contact" className="bg-sage py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
            <Reveal className="lg:col-span-5">
              <p className={eyebrow}>Contact</p>
              <h2 className={h2}>Let&apos;s Build a Reliable Supply Partnership.</h2>
              <p className="mt-5 text-lg leading-relaxed text-charcoal/85">Looking for a dependable bulk supplier of fresh fruits and vegetables? Tell us your requirements and our team will get in touch.</p>
              <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-charcoal/60">Email</p>
              <a href={`mailto:${SITE.email}`} className="text-lg font-semibold text-primary underline-offset-4 hover:underline">{SITE.email}</a>
            </Reveal>
            <Reveal className="bg-white p-6 shadow-sm sm:p-8 lg:col-span-7" delay={100}>
              <ContactForm />
            </Reveal>
          </div>
        </section>

        <section id="location" className="bg-warm py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal>
              <p className={eyebrow}>Location</p>
              <h2 className={h2}>Find Us</h2>
            </Reveal>
            <Reveal className="mt-10 grid gap-0 overflow-hidden border border-sage lg:grid-cols-3">
              <div className="flex flex-col justify-center bg-white p-8">
                <h3 className="font-bold text-forest">Samman Enterprises</h3>
                <p className="mt-3 leading-relaxed text-charcoal/80">{SITE.address || 'Business address to be added before publishing.'}</p>
                {SITE.address && (
                  <a href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block self-start rounded-md bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-forest">Get Directions</a>
                )}
              </div>
              <div className="relative min-h-[320px] bg-sage lg:col-span-2">
                {SITE.address ? (
                  <iframe title="Samman Enterprises location" src={`https://www.google.com/maps?q=${q}&output=embed`} className="absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center p-6 text-center text-charcoal/60">Map placeholder: set the verified address in lib/site.js to show the Google Map.</div>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-forest text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div className="lg:col-span-1">
            <p className="font-heading text-xl font-extrabold">Samman Enterprises</p>
            <p className="mt-4 text-sm leading-relaxed text-white/75">Reputed suppliers of fresh fruits and vegetables, sourced directly from farms through contract farming agreements.</p>
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-fresh">Navigate</p>
            <ul className="space-y-2 text-sm text-white/80">
              {[['Home', '#home'], ['About Us', '#about'], ['Our Products', '#products'], ['Contract Farming', '#contract-farming'], ['Contact', '#contact']].map(([l, h]) => <li key={h}><a className="hover:text-white" href={h}>{l}</a></li>)}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-fresh">Products</p>
            <ul className="space-y-2 text-sm text-white/80">
              {PRODUCTS.map((p) => <li key={p.name}><a className="hover:text-white" href="#products">{p.name}</a></li>)}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-fresh">Contact</p>
            <a href={`mailto:${SITE.email}`} className="text-sm text-white/80 hover:text-white">{SITE.email}</a>
            {SITE.address && <p className="mt-3 text-sm text-white/80">{SITE.address}</p>}
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs text-white/60">&copy; {new Date().getFullYear()} Samman Enterprises. All rights reserved.</div>
      </footer>
    </>
  );
}
