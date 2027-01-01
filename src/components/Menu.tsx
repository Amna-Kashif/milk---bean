"use client";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import type { ProductView } from "@/lib/data";
import ProductCard from "./ProductCard";

type Cat = { slug: string; name: string; description: string };

/** Menu page browser: category filters (works without reload) plus a hot/cold toggle. */
export default function Menu({ products, categories, initialCategory }: { products: ProductView[]; categories: Cat[]; initialCategory: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const valid = categories.some((c) => c.slug === initialCategory);
  const [cat, setCat] = useState(valid ? initialCategory : "all");
  const [temp, setTemp] = useState<"all" | "hot" | "cold">("all");

  const select = (slug: string) => {
    setCat(slug);
    router.replace(slug === "all" ? pathname : `${pathname}?category=${slug}`, { scroll: false });
  };

  const visible = products.filter((p) => (cat === "all" || p.categorySlug === cat) && (temp === "all" || p.temperature === temp));
  const current = categories.find((c) => c.slug === cat);

  const chip = (active: boolean) => `relative min-h-11 whitespace-nowrap rounded-full px-5 text-sm transition-colors ${active ? "text-milk" : "text-mocha hover:text-espresso"}`;

  return (
    <section className="bg-cream pb-24 sm:pb-32">
      <div className="sticky top-20 z-30 border-b border-latte/40 bg-cream/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[90rem] flex-col gap-3 px-5 py-3 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <LayoutGroup id="menu-cats">
            <div role="tablist" aria-label="Menu categories" className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {[{ slug: "all", name: "All" }, ...categories].map((c) => (
                <button key={c.slug} role="tab" type="button" aria-selected={cat === c.slug} onClick={() => select(c.slug)} className={chip(cat === c.slug)}>
                  {cat === c.slug && <motion.span layoutId="menu-pill" className="absolute inset-0 rounded-full bg-espresso" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative">{c.name}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
          <div role="group" aria-label="Temperature" className="flex shrink-0 gap-1 self-start rounded-full border border-latte bg-milk p-1">
            {(["all", "hot", "cold"] as const).map((t) => (
              <button key={t} type="button" aria-pressed={temp === t} onClick={() => setTemp(t)} className={`min-h-9 rounded-full px-4 text-xs uppercase tracking-widest transition ${temp === t ? "bg-oat text-espresso" : "text-mocha/70 hover:text-espresso"}`}>
                {t === "all" ? "Any" : t === "hot" ? "Hot" : "Iced"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[90rem] px-5 pt-12 sm:px-8 lg:px-12">
        <div className="mb-10 min-h-16">
          <h2 className="font-serif text-3xl text-espresso sm:text-4xl">{current ? current.name : "The full menu"}</h2>
          <p className="mt-2 max-w-xl text-ink/65">{current ? current.description : "Every drink, poured by hand."}</p>
        </div>
        {visible.length === 0 ? (
          <p className="rounded-3xl bg-oat/60 px-6 py-16 text-center text-ink/65">Nothing matches those filters. Try another category or temperature.</p>
        ) : (
          <motion.div layout className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {visible.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
