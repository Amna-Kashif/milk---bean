import Link from "next/link";
import Reveal, { RevealImage, TextReveal } from "./Reveal";

/** Homepage brand-story section. */
export default function About() {
  return (
    <section id="story" className="scroll-mt-20 overflow-x-clip bg-cream py-24 sm:py-32">
      <div className="mx-auto grid max-w-[90rem] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        <div className="relative lg:col-span-6">
          <RevealImage src="/images/about/barista.jpg" alt="A barista pouring steamed milk into cups at the counter" sizes="(min-width: 1024px) 46vw, 92vw" parallax={6} className="aspect-[4/5] w-full" rounded="rounded-[2rem]" />
          <Reveal delay={0.3} className="absolute -bottom-8 right-2 hidden w-44 sm:block lg:-right-8 lg:w-56">
            <RevealImage src="/images/about/pourover.jpg" alt="A pour-over coffee being brewed" sizes="224px" className="aspect-[4/5] w-full border-[6px] border-cream shadow-xl" rounded="rounded-[1.5rem]" />
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal><p className="mb-5 text-xs uppercase tracking-[0.3em] text-caramel">Our story</p></Reveal>
          <TextReveal as="h2" text="More Than Coffee. It's a Feeling." className="font-serif text-4xl leading-[1.08] text-espresso sm:text-5xl lg:text-6xl" />
          <Reveal delay={0.15} className="mt-8 space-y-5 text-lg leading-relaxed text-ink/75">
            <p>It starts with the smell of beans being ground, the hiss of milk turning to silk, and the quiet pause before the first sip. We built MILK &amp; BEAN around that pause.</p>
            <p>Every cup is poured by hand, with beans we choose for sweetness and milk we treat as an ingredient, not an afterthought. Because the best coffee moments are soft, slow and a little bit magical.</p>
          </Reveal>
          <Reveal delay={0.25} className="mt-10">
            <Link href="/about" className="inline-flex min-h-12 items-center rounded-full border border-espresso/25 px-8 text-sm text-espresso transition hover:border-espresso hover:bg-espresso hover:text-milk">
              Read our story
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
