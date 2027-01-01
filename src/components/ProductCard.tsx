"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { ProductView } from "@/lib/data";
import { formatPrice } from "@/lib/pricing";
import { useCart } from "./CartProvider";

export function TempBadge({ t }: { t: "hot" | "cold" | null }) {
  if (!t) return null;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-milk/90 px-3 py-1 text-[11px] uppercase tracking-widest text-mocha backdrop-blur">
      <span className={`h-1.5 w-1.5 rounded-full ${t === "hot" ? "bg-caramel" : "bg-[#9db7bd]"}`} />
      {t === "hot" ? "Hot" : "Iced"}
    </span>
  );
}

export default function ProductCard({ product, index = 0, priority = false }: { product: ProductView; index?: number; priority?: boolean }) {
  const { add } = useCart();
  const [flash, setFlash] = useState(false);
  const soldOut = product.stock <= 0;

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(false), 1400);
    return () => clearTimeout(t);
  }, [flash]);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.2 } }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8, delay: (index % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      <Link href={`/product/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-oat" aria-label={`${product.name}, ${formatPrice(product.priceCents)}`}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <TempBadge t={product.temperature} />
          {product.bestseller && <span className="rounded-full bg-espresso/90 px-3 py-1 text-[11px] uppercase tracking-widest text-milk">Bestseller</span>}
        </div>
        {soldOut && (
          <div className="absolute inset-0 grid place-items-center bg-cream/70 backdrop-blur-[2px]">
            <span className="rounded-full bg-milk px-5 py-2 text-sm text-mocha">Sold out</span>
          </div>
        )}
      </Link>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-serif text-xl leading-snug text-espresso">
            <Link href={`/product/${product.slug}`} className="transition-colors hover:text-mocha">{product.name}</Link>
          </h3>
          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-ink/60">{product.tagline}</p>
        </div>
        <p className="shrink-0 font-serif text-lg text-mocha">{formatPrice(product.priceCents)}</p>
      </div>
      <button
        type="button"
        disabled={soldOut}
        onClick={() => {
          add({ slug: product.slug, name: product.name, priceCents: product.priceCents, image: product.image, temperature: product.temperature });
          setFlash(true);
        }}
        className="mt-4 min-h-11 rounded-full border border-espresso/20 px-5 text-sm text-espresso transition hover:border-espresso hover:bg-espresso hover:text-milk disabled:cursor-not-allowed disabled:opacity-40"
        aria-live="polite"
      >
        {soldOut ? "Sold out" : flash ? "Added ✓" : "Add to cart"}
      </button>
    </motion.article>
  );
}
