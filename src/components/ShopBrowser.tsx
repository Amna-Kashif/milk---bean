"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ProductView } from "@/lib/data";
import ProductCard from "./ProductCard";

const FILTERS = [
  { key: "all", label: "Everything" },
  { key: "drinks", label: "Coffee" },
  { key: "bakery", label: "Bakery" },
  { key: "coffee-beans", label: "Coffee Beans" },
  { key: "merchandise", label: "Merchandise" },
];
const SORTS = [
  { key: "featured", label: "Featured" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "name", label: "Name: A to Z" },
];

export default function ShopBrowser({ products, initialCategory }: { products: ProductView[]; initialCategory: string }) {
  const [filter, setFilter] = useState(FILTERS.some((f) => f.key === initialCategory) ? initialCategory : "all");
  const [sort, setSort] = useState("featured");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const out = products.filter((p) => {
      const inCat = filter === "all" || (filter === "drinks" ? p.section === "drinks" : p.categorySlug === filter);
      const inText = !needle || `${p.name} ${p.tagline} ${p.description} ${p.categoryName} ${p.notes.join(" ")}`.toLowerCase().includes(needle);
      return inCat && inText;
    });
    if (sort === "price-asc") out.sort((a, b) => a.priceCents - b.priceCents);
    else if (sort === "price-desc") out.sort((a, b) => b.priceCents - a.priceCents);
    else if (sort === "name") out.sort((a, b) => a.name.localeCompare(b.name));
    else out.sort((a, b) => Number(b.bestseller) - Number(a.bestseller));
    return out;
  }, [products, filter, sort, q]);

  return (
    <section className="bg-cream pb-24 sm:pb-32">
      <div className="sticky top-20 z-30 border-b border-latte/40 bg-cream/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[90rem] flex-col gap-3 px-5 py-3 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div role="group" aria-label="Product categories" className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {FILTERS.map((f) => (
              <button key={f.key} type="button" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)} className={`min-h-11 whitespace-nowrap rounded-full px-5 text-sm transition ${filter === f.key ? "bg-espresso text-milk" : "text-mocha hover:bg-oat hover:text-espresso"}`}>
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <label className="relative flex-1 lg:w-64 lg:flex-none">
              <span className="sr-only">Search products</span>
              <svg className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mocha/60" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" className="min-h-11 w-full rounded-full border border-latte bg-milk pl-11 pr-4 text-sm text-espresso outline-none transition placeholder:text-ink/40 focus:border-caramel focus:ring-2 focus:ring-caramel/30" />
            </label>
            <label className="shrink-0">
              <span className="sr-only">Sort products</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="min-h-11 rounded-full border border-latte bg-milk px-4 text-sm text-espresso outline-none focus:border-caramel focus:ring-2 focus:ring-caramel/30">
                {SORTS.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
              </select>
            </label>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[90rem] px-5 pt-10 sm:px-8 lg:px-12">
        <p className="mb-8 text-sm text-ink/55" role="status">{list.length} {list.length === 1 ? "product" : "products"}</p>
        {list.length === 0 ? (
          <div className="rounded-3xl bg-oat/60 px-6 py-16 text-center">
            <p className="font-serif text-2xl text-espresso">Nothing found</p>
            <p className="mt-2 text-ink/65">Try a different search or category.</p>
            <button type="button" onClick={() => { setQ(""); setFilter("all"); }} className="mt-6 min-h-11 rounded-full border border-espresso/25 px-6 text-sm text-espresso hover:bg-espresso hover:text-milk">Clear filters</button>
          </div>
        ) : (
          <motion.div layout className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {list.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
