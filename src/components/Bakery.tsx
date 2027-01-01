import Image from "next/image";
import Link from "next/link";
import type { ProductView } from "@/lib/data";
import { formatPrice } from "@/lib/pricing";
import Reveal, { RevealImage, TextReveal } from "./Reveal";

export default function Bakery({ products }: { products: ProductView[] }) {
  return (
    <section id="bakery" className="scroll-mt-20 overflow-x-clip bg-milk py-24 sm:py-32">
      <div className="mx-auto grid max-w-[90rem] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        <div className="lg:col-span-5">
          <Reveal><p className="mb-5 text-xs uppercase tracking-[0.3em] text-caramel">Coffee &amp; baked goods</p></Reveal>
          <TextReveal as="h2" text="Better together." className="font-serif text-4xl leading-[1.08] text-espresso sm:text-5xl lg:text-6xl" />
          <Reveal delay={0.15} className="mt-6 max-w-md text-lg leading-relaxed text-ink/75">
            A buttery croissant with a flat white. A warm cookie with a cold brew. Pastries baked fresh to sit beside the coffee you love.
          </Reveal>
          <ul className="mt-10 divide-y divide-latte/50 border-y border-latte/50">
            {products.map((p, i) => (
              <Reveal key={p.slug} delay={0.1 + i * 0.07}>
                <li>
                  <Link href={`/product/${p.slug}`} className="group flex items-center gap-4 py-4">
                    <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-oat">
                      <Image src={p.image} alt="" fill sizes="64px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-serif text-lg text-espresso">{p.name}</span>
                      <span className="block truncate text-sm text-ink/60">{p.tagline}</span>
                    </span>
                    <span className="font-serif text-mocha">{formatPrice(p.priceCents)}</span>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.2} className="mt-8">
            <Link href="/shop?category=bakery" className="inline-flex min-h-11 items-center gap-2 border-b border-espresso pb-1 text-sm text-espresso transition hover:border-caramel">
              Shop the bakery <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>

        <div className="relative lg:col-span-7">
          <RevealImage src="/images/bakery/croissant-coffee.jpg" alt="A latte with leaf art beside fresh croissants on a slate board" sizes="(min-width: 1024px) 56vw, 92vw" parallax={5} className="aspect-[5/4] w-full" rounded="rounded-[2rem]" />
          <Reveal delay={0.3} className="absolute -bottom-8 left-4 hidden w-40 sm:block lg:-left-10 lg:w-52">
            <RevealImage src="/images/bakery/cookies-wide.jpg" alt="Chocolate chip cookies, one partly eaten" sizes="208px" className="aspect-square w-full border-[6px] border-milk shadow-xl" rounded="rounded-[1.5rem]" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
