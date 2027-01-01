import Link from "next/link";
import type { ProductView } from "@/lib/data";
import ProductCard from "./ProductCard";
import Reveal, { SectionHeading } from "./Reveal";

export default function Bestsellers({ products }: { products: ProductView[] }) {
  return (
    <section id="bestsellers" className="scroll-mt-20 bg-milk py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="Featured coffee" title="The cups people come back for" />
          <Reveal delay={0.1}>
            <Link href="/menu" className="inline-flex min-h-11 items-center gap-2 border-b border-espresso pb-1 text-sm text-espresso transition hover:border-caramel hover:text-mocha">
              See the full menu <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}
