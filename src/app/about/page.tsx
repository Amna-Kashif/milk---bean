import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal, { RevealImage, SectionHeading, TextReveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Our Story",
  description: "The story, philosophy, ingredients and process behind MILK & BEAN specialty coffee.",
  alternates: { canonical: "/about" },
};

const philosophy = [
  { t: "Milk is an ingredient", d: "Texture and temperature decide whether a latte feels silky or flat. We steam every jug to order." },
  { t: "Sweetness over strength", d: "We roast and brew for balance and sweetness, so you taste the coffee, not just the caffeine." },
  { t: "Slow is a feature", d: "A good cup should not be rushed. We make each drink by hand, one at a time." },
];

const ingredients = [
  { t: "Beans", d: "Selected for flavour and roasted in small batches.", img: "/images/about/beans.jpg", alt: "Dark roasted coffee beans" },
  { t: "Milk", d: "Fresh whole milk and plant-based options that steam beautifully.", img: "/images/cold-coffee/milk-swirl.jpg", alt: "Milk being poured into coffee" },
  { t: "Everything else", d: "Real vanilla, real chocolate, honey and spices. Nothing artificial.", img: "/images/bakery/pairing.jpg", alt: "Latte and croissant on a cafe table" },
];

const process = [
  { n: "01", t: "Grow & harvest", d: "Coffee cherries are picked at peak ripeness on high-altitude farms.", img: "/images/about/harvest.jpg", alt: "Hands picking ripe red coffee cherries" },
  { n: "02", t: "Roast", d: "Green coffee is roasted in small batches, tuned bean by bean.", img: "/images/about/roaster.jpg", alt: "A coffee roaster cooling freshly roasted beans" },
  { n: "03", t: "Grind & extract", d: "Ground to order and extracted with care for a sweet, balanced shot.", img: "/images/hot-coffee/hot-poster.jpg", alt: "Espresso pouring from a portafilter" },
  { n: "04", t: "Pour", d: "Milk is steamed to silk and poured by hand. Every cup is finished with care.", img: "/images/hot-coffee/latte-art-making.jpg", alt: "Latte art being poured into a white cup" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Our story" title="More than coffee. It's a feeling.">
        <p>MILK &amp; BEAN began with a simple idea: the best coffee moments are soft, slow and a little bit magical.</p>
      </PageHero>

      <section className="overflow-x-clip bg-cream pb-24 sm:pb-32">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <RevealImage src="/images/about/cafe.jpg" alt="A warm, modern cafe interior with tables and pendant lights" sizes="(min-width: 1280px) 1200px, 92vw" parallax={6} priority className="aspect-[4/3] w-full sm:aspect-[16/8]" rounded="rounded-[2rem] sm:rounded-[2.5rem]" />
          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4"><SectionHeading eyebrow="Brand history" title="Where it began" /></div>
            <Reveal className="space-y-5 text-lg leading-relaxed text-ink/75 lg:col-span-7 lg:col-start-6">
              <p>It started with the smell of beans being ground and the hiss of milk turning to silk, and the quiet pause just before the first sip. We built MILK &amp; BEAN around that pause.</p>
              <p>We wanted coffee that felt as good as it tasted: creamy iced drinks that look as beautiful as they are refreshing, and rich, aromatic espresso for the mornings that need it.</p>
              <p className="text-sm text-mocha/80">This page contains sample brand copy. Replace it with your own founding story.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-oat/70 py-24 sm:py-32">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <SectionHeading eyebrow="Coffee philosophy" title="Three things we believe" />
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {philosophy.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.1}>
                <div className="border-t-2 border-caramel pt-6">
                  <h3 className="font-serif text-2xl text-espresso">{p.t}</h3>
                  <p className="mt-3 leading-relaxed text-ink/70">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-milk py-24 sm:py-32">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <SectionHeading eyebrow="Our ingredients" title="Simple, honest, premium" center />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {ingredients.map((g, i) => (
              <Reveal key={g.t} delay={i * 0.1}>
                <RevealImage src={g.img} alt={g.alt} sizes="(min-width: 768px) 30vw, 92vw" className="aspect-[4/5] w-full" />
                <h3 className="mt-5 font-serif text-2xl text-espresso">{g.t}</h3>
                <p className="mt-2 text-ink/70">{g.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-24 sm:py-32">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <SectionHeading eyebrow="Our process" title="From farm to the last sip" />
          <div className="mt-16 space-y-20 sm:space-y-28">
            {process.map((s, i) => (
              <div key={s.n} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                <div className={`lg:row-start-1 lg:col-span-6 ${i % 2 ? "lg:col-start-7" : "lg:col-start-1"}`}>
                  <RevealImage src={s.img} alt={s.alt} sizes="(min-width: 1024px) 46vw, 92vw" parallax={4} className="aspect-[4/3] w-full" rounded="rounded-[2rem]" />
                </div>
                <div className={`lg:row-start-1 lg:col-span-5 ${i % 2 ? "lg:col-start-1" : "lg:col-start-8"}`}>
                  <span className="font-serif text-6xl text-latte">{s.n}</span>
                  <TextReveal as="h3" text={s.t} className="mt-2 font-serif text-4xl text-espresso" />
                  <Reveal delay={0.1}><p className="mt-4 max-w-md text-lg leading-relaxed text-ink/70">{s.d}</p></Reveal>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-espresso py-20 text-center text-milk sm:py-28">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="font-serif text-4xl sm:text-5xl">Taste the difference</h2>
          <p className="mt-4 text-latte">Find your favourite on the menu, or take a bag of beans home.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/menu" className="rounded-full bg-milk px-8 py-4 text-sm text-espresso transition hover:bg-latte">Explore the menu</Link>
            <Link href="/shop" className="rounded-full border border-latte/50 px-8 py-4 text-sm text-milk transition hover:bg-mocha/40">Visit the shop</Link>
          </div>
        </div>
      </section>
    </>
  );
}
