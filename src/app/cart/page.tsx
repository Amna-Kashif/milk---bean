"use client";
import Image from "next/image";
import Link from "next/link";
import { formatPrice, FREE_DELIVERY_CENTS } from "@/lib/pricing";
import { useCart } from "@/components/CartProvider";
import QtyStepper from "@/components/QtyStepper";

export default function CartPage() {
  const { ready, lines, subtotalCents, deliveryCents, totalCents, setQty, remove, clear } = useCart();

  return (
    <section className="min-h-[70vh] bg-cream pb-24 pt-32 sm:pt-40">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-10">
        <h1 className="font-serif text-4xl text-espresso sm:text-5xl">Your cart</h1>

        {!ready ? (
          <p className="mt-10 text-ink/60">Loading your cart…</p>
        ) : lines.length === 0 ? (
          <div className="mt-12 rounded-[2rem] bg-oat/60 px-6 py-16 text-center">
            <p className="font-serif text-2xl text-espresso">Your cart is empty</p>
            <p className="mt-2 text-ink/65">Let us fix that with something delicious.</p>
            <Link href="/menu" className="mt-8 inline-block rounded-full bg-espresso px-8 py-3.5 text-sm text-milk transition hover:bg-mocha">Browse the menu</Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-3">
            <ul className="min-w-0 space-y-4 lg:col-span-2">
              {lines.map((l) => (
                <li key={l.slug} className="flex flex-col gap-4 rounded-[1.5rem] border border-latte/50 bg-milk p-4 sm:flex-row sm:items-center sm:p-5">
                  <div className="flex items-center gap-4 sm:flex-1">
                    <Link href={`/product/${l.slug}`} className="relative h-24 w-20 shrink-0 overflow-hidden rounded-2xl bg-oat">
                      <Image src={l.image} alt={l.name} fill sizes="80px" className="object-cover" />
                    </Link>
                    <div className="min-w-0">
                      <Link href={`/product/${l.slug}`} className="font-serif text-lg leading-snug text-espresso hover:text-mocha">{l.name}</Link>
                      <p className="text-sm text-ink/60">{formatPrice(l.priceCents)} each</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 sm:flex-nowrap sm:justify-end sm:gap-4">
                    <QtyStepper qty={l.qty} onChange={(n) => setQty(l.slug, n)} label={`Quantity of ${l.name}`} />
                    <p className="ml-auto min-w-16 text-right font-serif text-lg text-mocha sm:ml-0 sm:w-20">{formatPrice(l.priceCents * l.qty)}</p>
                    <button type="button" onClick={() => remove(l.slug)} aria-label={`Remove ${l.name}`} className="grid h-11 w-11 place-items-center rounded-full text-ink/50 transition hover:bg-oat hover:text-espresso">✕</button>
                  </div>
                </li>
              ))}
              <li><button type="button" onClick={clear} className="min-h-11 text-sm text-mocha underline underline-offset-4 hover:text-espresso">Clear cart</button></li>
            </ul>

            <aside className="h-fit rounded-[1.75rem] border border-latte/60 bg-milk p-7 lg:sticky lg:top-28">
              <h2 className="font-serif text-2xl text-espresso">Order summary</h2>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between"><dt className="text-ink/70">Subtotal</dt><dd>{formatPrice(subtotalCents)}</dd></div>
                <div className="flex justify-between"><dt className="text-ink/70">Delivery</dt><dd>{deliveryCents === 0 ? "Free" : formatPrice(deliveryCents)}</dd></div>
                <div className="flex justify-between border-t border-latte/60 pt-4 text-base"><dt className="font-medium">Total</dt><dd className="font-serif text-xl text-espresso">{formatPrice(totalCents)}</dd></div>
              </dl>
              {deliveryCents > 0 && <p className="mt-4 text-xs text-ink/60">Add {formatPrice(FREE_DELIVERY_CENTS - subtotalCents)} more for free delivery.</p>}
              <Link href="/checkout" className="mt-6 block rounded-full bg-espresso px-6 py-4 text-center text-sm text-milk transition hover:bg-mocha">Continue to checkout</Link>
              <Link href="/menu" className="mt-2 block py-3 text-center text-sm text-mocha underline underline-offset-4">Keep shopping</Link>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
