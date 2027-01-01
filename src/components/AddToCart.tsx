"use client";
import { useState } from "react";
import Link from "next/link";
import type { ProductView } from "@/lib/data";
import { formatPrice } from "@/lib/pricing";
import { useCart } from "./CartProvider";
import QtyStepper from "./QtyStepper";

export default function AddToCart({ product }: { product: ProductView }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const max = Math.max(1, Math.min(20, product.stock));
  const soldOut = product.stock <= 0;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <QtyStepper qty={qty} onChange={(n) => { setQty(n); setAdded(false); }} label={`Quantity of ${product.name}`} max={max} />
        <button
          type="button"
          disabled={soldOut}
          onClick={() => {
            add({ slug: product.slug, name: product.name, priceCents: product.priceCents, image: product.image, temperature: product.temperature }, qty);
            setAdded(true);
          }}
          className="min-h-12 flex-1 rounded-full bg-espresso px-8 text-sm text-milk transition hover:bg-mocha disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none"
        >
          {soldOut ? "Sold out" : `Add to cart · ${formatPrice(product.priceCents * qty)}`}
        </button>
      </div>
      <p className="mt-3 min-h-5 text-sm text-mocha" role="status">
        {added && <>Added to your cart. <Link href="/cart" className="underline underline-offset-4">View cart</Link></>}
        {!added && !soldOut && product.stock <= 5 && `Only ${product.stock} left`}
      </p>
    </div>
  );
}
