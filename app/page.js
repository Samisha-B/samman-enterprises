import ContactForm from '../components/ContactForm';

const products = [
  { name: 'Carrot', emoji: '🥕' },
  { name: 'Cucumber', emoji: '🥒' },
  { name: 'Bottle Gourd', emoji: '🥬' },
  { name: 'Ridge Gourd', emoji: '🌿' },
  { name: 'Tomato', emoji: '🍅' },
  { name: 'Watermelon', emoji: '🍉' },
  { name: 'Papaya', emoji: '🥭' },
];

const steps = [
  { t: 'Share your requirement', d: 'Tell us the produce, volumes and delivery schedule you need.' },
  { t: 'Long-term agreement', d: 'We sign a contract farming agreement matched to market demand.' },
  { t: 'Farm-planned cultivation', d: 'Marginal and large-scale farmers grow to your requirement.' },
  { t: 'Fresh bulk delivery', d: 'Produce moves straight from the farm to you, all year round.' },
];

const why = [
  'Direct from farms, no layers in between',
  'Year-round supply in bulk quantity',
  'Contract farming planned around market demand',
  'Trusted by quick-commerce delivery platforms',
];

export default function Home() {
  return (
    <main>
      <header className="sticky top-0 z-10 border-b bg-white/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="text-xl font-bold text-leaf-700">Samman Enterprises</a>
          <div className="hidden gap-6 text-sm font-medium sm:flex">
            <a href="#about">About</a>
            <a href="#products">Products</a>
            <a href="#process">How it works</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <section id="top" className="bg-gradient-to-b from-leaf-100 to-white">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-leaf-700">Contract farming</p>
          <h1 className="text-4xl font-extrabold text-leaf-900 sm:text-6xl">Fresh fruits &amp; vegetables, straight from the farm</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
            Reputed bulk supplier to quick-commerce delivery platforms, with long-term contract farming built around your demand.
          </p>
          <a href="#contact" className="mt-8 inline-block rounded-lg bg-leaf-700 px-8 py-3 font-semibold text-white hover:bg-leaf-900">Get a quote</a>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-leaf-900">About us</h2>
        <p className="mt-6 text-lg leading-relaxed text-gray-600">
          Samman collaborates with marginal and large scale farmers with contract farming agreements for year around supply of fresh fruits and vegetables in bulk quantity.
        </p>
      </section>

      <section id="products" className="bg-leaf-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold text-leaf-900">Our products</h2>
          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((p) => (
              <div key={p.name} className="rounded-2xl bg-white p-6 text-center shadow-sm transition hover:shadow-md">
                <div className="text-5xl">{p.emoji}</div>
                <h3 className="mt-3 font-semibold">{p.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold text-leaf-900">How contract farming works</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.t} className="rounded-2xl border p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-leaf-600 font-bold text-white">{i + 1}</div>
              <h3 className="mt-4 font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-gray-600">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-leaf-900 py-16 text-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {why.map((w) => (
            <p key={w} className="rounded-xl bg-white/10 p-5 font-medium">✓ {w}</p>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold text-leaf-900">Contact us</h2>
        <p className="mt-3 text-center text-gray-600">
          Email: <a className="text-leaf-700 underline" href="mailto:enterprisessamman@gmail.com">enterprisessamman@gmail.com</a>
        </p>
        <div className="mt-10"><ContactForm /></div>
      </section>

      <footer className="border-t py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Samman Enterprises. All rights reserved.
      </footer>
    </main>
  );
}
