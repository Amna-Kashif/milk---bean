import Image from "next/image";
import Link from "next/link";
import Reveal, { SectionHeading } from "./Reveal";

const panels = [
  { href: "/menu?category=cold-coffee", label: "Iced", title: "Cold & creamy", text: "Clear ice, cold milk and slow-poured espresso.", img: "/images/cold-coffee/cold-poster.jpg", alt: "Cream being poured into an iced coffee" },
  { href: "/menu?category=hot-coffee", label: "Hot", title: "Warm & velvety", text: "Silky microfoam, poured by hand, made for both hands.", img: "/images/hot-coffee/latte-art-making.jpg", alt: "Latte art in a white cup" },
];

/** Hot or iced? A big, simple fork in the road. */
export default function Ritual() {
  return (
    <section id="ritual" className="scroll-mt-20 bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Choose your ritual" title="Hot or iced today?" center />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:gap-8">
          {panels.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12}>
              <Link href={p.href} className="group relative block aspect-[4/5] overflow-hidden rounded-[2rem] bg-espresso sm:aspect-[5/6] lg:aspect-[4/4.4]">
                <Image src={p.img} alt={p.alt} fill sizes="(min-width: 768px) 46vw, 92vw" className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-milk sm:p-10">
                  <span className="inline-block rounded-full bg-milk/90 px-3 py-1 text-[11px] uppercase tracking-widest text-mocha">{p.label}</span>
                  <h3 className="mt-4 font-serif text-4xl sm:text-5xl">{p.title}</h3>
                  <p className="mt-2 max-w-sm text-latte">{p.text}</p>
                  <span className="mt-6 inline-flex items-center gap-3 border-b border-milk/60 pb-1 text-sm transition-all duration-500 group-hover:gap-5">
                    Explore {p.label.toLowerCase()} coffee <span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
