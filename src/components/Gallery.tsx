import Image from "next/image";
import { site } from "@/lib/site";
import Reveal from "./Reveal";

const shots = [
  { src: "/images/products/iced-vanilla-latte.jpg", alt: "Iced vanilla latte" },
  { src: "/images/bakery/croissant-coffee.jpg", alt: "Latte and croissants" },
  { src: "/images/hot-coffee/latte-art-making.jpg", alt: "Latte art being poured" },
  { src: "/images/products/cold-brew-cream.jpg", alt: "Cold brew in a glass jar" },
  { src: "/images/about/barista.jpg", alt: "Barista pouring milk" },
  { src: "/images/products/signature-latte.jpg", alt: "Signature latte on a saucer" },
];

/** Photo strip that links out to Instagram (set the real handle in src/lib/site.ts). */
export default function Gallery() {
  const ig = site.socials.find((s) => s.name === "Instagram")?.href ?? "#";
  return (
    <section aria-labelledby="gallery-title" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-caramel">Moments</p>
            <h2 id="gallery-title" className="font-serif text-4xl text-espresso sm:text-5xl">Follow the magic</h2>
          </div>
          <a href={ig} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 border-b border-espresso pb-1 text-sm text-espresso transition hover:border-caramel">
            Find us on Instagram <span aria-hidden>↗</span>
          </a>
        </Reveal>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {shots.map((s, i) => (
            <li key={s.src}>
              <Reveal delay={i * 0.06}>
                <a href={ig} target="_blank" rel="noopener noreferrer" aria-label={`${s.alt} on Instagram`} className="group relative block aspect-square overflow-hidden rounded-2xl bg-oat">
                  <Image src={s.src} alt={s.alt} fill sizes="(min-width: 1024px) 15vw, (min-width: 640px) 31vw, 46vw" className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110" />
                  <span className="absolute inset-0 bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/25" />
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
