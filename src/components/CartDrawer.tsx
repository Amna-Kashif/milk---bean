"use client";
import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { formatPrice, FREE_DELIVERY_CENTS } from "@/lib/pricing";
import { useCart } from "./CartProvider";
import QtyStepper from "./QtyStepper";

export default function CartDrawer() {
  const { drawerOpen, closeDrawer, lines, subtotalCents, deliveryCents, totalCents, setQty, remove, count } = useCart();

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeDrawer();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [drawerOpen, closeDrawer]);

  const remaining = Math.max(0, FREE_DELIVERY_CENTS - subtotalCents);
  const progress = Math.min(100, (subtotalCents / FREE_DELIVERY_CENTS) * 100);

  return (
    <AnimatePresence>
      {drawerOpen && (
        <motion.div className="fixed inset-0 z-[120]" initial={{ opacity: 1 }} exit={{ opacity: 1 }}>
          <motion.div className="absolute inset-0 bg-espresso/40 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeDrawer} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-latte/50 px-6 py-5">
              <h2 className="font-serif text-2xl text-espresso">Your cart {count > 0 && <span className="text-base text-mocha">({count})</span>}</h2>
              <button type="button" onClick={closeDrawer} aria-label="Close cart" className="grid h-11 w-11 place-items-center rounded-full text-espresso transition hover:bg-oat">
                ✕
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <p className="font-serif text-2xl text-espresso">Your cart is empty</p>
                <p className="mt-2 text-ink/65">Something creamy, perhaps?</p>
                <Link href="/menu" onClick={closeDrawer} className="mt-7 rounded-full bg-espresso px-8 py-3.5 text-sm text-milk transition hover:bg-mocha">
                  Browse the menu
                </Link>
              </div>
            ) : (
              <>
                <div className="px-6 pt-4">
                  <p className="text-xs text-mocha">{remaining > 0 ? `Add ${formatPrice(remaining)} more for free delivery` : "You have free delivery"}</p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-oat">
                    <motion.div className="h-full rounded-full bg-caramel" animate={{ width: `${progress}%` }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} />
                  </div>
                </div>
                <ul className="flex-1 divide-y divide-latte/40 overflow-y-auto px-6">
                  {lines.map((l) => (
                    <li key={l.slug} className="flex gap-4 py-5">
                      <Link href={`/product/${l.slug}`} onClick={closeDrawer} className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-oat">
                        <Image src={l.image} alt={l.name} fill sizes="80px" loading="eager" className="object-cover" />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-serif text-base leading-snug text-espresso">{l.name}</p>
                          <button type="button" onClick={() => remove(l.slug)} aria-label={`Remove ${l.name}`} className="-mr-2 -mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink/45 transition hover:bg-oat hover:text-espresso">
                            ✕
                          </button>
                        </div>
                        <p className="text-sm text-ink/60">{formatPrice(l.priceCents)}</p>
                        <div className="mt-auto flex items-center justify-between pt-2">
                          <QtyStepper qty={l.qty} onChange={(n) => setQty(l.slug, n)} label={`Quantity of ${l.name}`} compact />
                          <p className="font-serif text-base text-mocha">{formatPrice(l.priceCents * l.qty)}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-latte/50 bg-milk px-6 py-5">
                  <dl className="space-y-1.5 text-sm">
                    <div className="flex justify-between"><dt className="text-ink/65">Subtotal</dt><dd>{formatPrice(subtotalCents)}</dd></div>
                    <div className="flex justify-between"><dt className="text-ink/65">Delivery</dt><dd>{deliveryCents === 0 ? "Free" : formatPrice(deliveryCents)}</dd></div>
                    <div className="flex justify-between pt-2 text-base"><dt className="font-medium">Total</dt><dd className="font-serif text-xl text-espresso">{formatPrice(totalCents)}</dd></div>
                  </dl>
                  <Link href="/checkout" onClick={closeDrawer} className="mt-4 block rounded-full bg-espresso py-4 text-center text-sm text-milk transition hover:bg-mocha">
                    Checkout
                  </Link>
                  <Link href="/cart" onClick={closeDrawer} className="mt-1 block py-3 text-center text-sm text-mocha underline underline-offset-4">
                    View full cart
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
