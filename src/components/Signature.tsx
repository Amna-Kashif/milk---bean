import Image from "next/image";
import Link from "next/link";
import type { ProductView } from "@/lib/data";
import { formatPrice } from "@/lib/pricing";
import Reveal, { SectionHeading } from "./Reveal";
import { TempBadge } from "./ProductCard";

export default function Signature({ products }: { products: ProductView[] }) {
  return (
    <section id="signature" className="scroll-mt-20 bg-oat/70 py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Signature collection" title="The drinks we are known for" center>
          Three recipes we have refined until they felt exactly right.
        </SectionHeading>
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {products.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.1}>
              <Link href={`/product/${p.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[2rem] bg-espresso">
                <Image src={p.image} alt={p.name} fill sizes="(min-width: 1024px) 30vw, 92vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/10 to-transparent" />
                <div className="absolute left-5 top-5"><TempBadge t={p.temperature} /></div>
                <div className="absolute inset-x-0 bottom-0 p-7 text-milk">
                  <p className="font-serif text-3xl leading-tight">{p.name}</p>
                  <p className="mt-2 text-sm text-latte">{p.tagline}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="font-serif text-xl">{formatPrice(p.priceCents)}</span>
                    <span className="inline-flex items-center gap-2 text-sm transition-transform duration-500 group-hover:translate-x-1">Discover <span aria-hidden>→</span></span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
