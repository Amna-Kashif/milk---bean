"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { articleCategories, type Article } from "@/lib/journal";
import JournalCard from "./JournalCard";

export default function JournalBrowser({ articles }: { articles: Article[] }) {
  const [cat, setCat] = useState<string>("All");
  const list = articles.filter((a) => cat === "All" || a.category === cat);
  const [first, ...rest] = list;

  return (
    <section className="bg-cream pb-24 sm:pb-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div role="group" aria-label="Journal categories" className="-mx-5 mb-12 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {["All", ...articleCategories].map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`min-h-11 whitespace-nowrap rounded-full border px-5 text-sm transition ${cat === c ? "border-espresso bg-espresso text-milk" : "border-latte text-mocha hover:border-caramel hover:text-espresso"}`}>
              {c}
            </button>
          ))}
        </div>
        {list.length === 0 ? (
          <p className="rounded-3xl bg-oat/60 px-6 py-16 text-center text-ink/65">No articles in this category yet.</p>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div key={cat} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
              <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
                <div className="lg:col-span-8"><JournalCard article={first} large /></div>
                {rest[0] && <div className="lg:col-span-4 lg:pt-10"><JournalCard article={rest[0]} index={1} /></div>}
              </div>
              {rest.length > 1 && (
                <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.slice(1).map((a, i) => <JournalCard key={a.slug} article={a} index={i} />)}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
