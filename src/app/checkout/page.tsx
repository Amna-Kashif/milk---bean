"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/pricing";
import { useCart } from "@/components/CartProvider";
import { placeOrder } from "@/lib/actions";
import { fieldErrors, orderCustomerSchema } from "@/lib/validation";

const input = "min-h-12 w-full rounded-2xl border border-latte bg-cream px-5 text-espresso outline-none transition placeholder:text-ink/40 focus:border-caramel focus:ring-2 focus:ring-caramel/30 aria-[invalid=true]:border-red-700";

const fields = [
  { name: "name", label: "Full name", type: "text", auto: "name" },
  { name: "email", label: "Email", type: "email", auto: "email" },
  { name: "phone", label: "Phone", type: "tel", auto: "tel" },
  { name: "address", label: "Delivery address", type: "text", auto: "street-address" },
  { name: "city", label: "City", type: "text", auto: "address-level2" },
] as const;

export default function CheckoutPage() {
  const { ready, lines, subtotalCents, deliveryCents, totalCents, clear } = useCart();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState<{ id: number; total: number } | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget));
    const check = orderCustomerSchema.safeParse(raw);
    if (!check.success) {
      setErrors(fieldErrors(check.error));
      setFormError("");
      return;
    }
    setErrors({});
    setFormError("");
    setLoading(true);
    const res = await placeOrder({ customer: check.data, items: lines.map((l) => ({ slug: l.slug, qty: l.qty })) });
    setLoading(false);
    if (res.ok) {
      setDone({ id: res.orderId, total: res.totalCents });
      clear();
    } else {
      setErrors(res.fields ?? {});
      setFormError(res.error);
    }
  }

  if (done) {
    return (
      <section className="min-h-[70vh] bg-cream pb-24 pt-40">
        <div role="status" className="mx-auto max-w-xl rounded-[2rem] bg-oat/70 px-8 py-14 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-caramel">Order request received</p>
          <h1 className="mt-3 font-serif text-4xl text-espresso">Thank you</h1>
          <p className="mt-5 text-ink/75">
            Your request <strong>#{done.id}</strong> ({formatPrice(done.total)}) has been saved. <strong>No payment has been taken.</strong> We will contact you to confirm your order and arrange payment and delivery.
          </p>
          <Link href="/" className="mt-8 inline-block rounded-full bg-espresso px-8 py-3.5 text-sm text-milk transition hover:bg-mocha">Back to home</Link>
        </div>
      </section>
    );
  }

  if (ready && lines.length === 0) {
    return (
      <section className="min-h-[70vh] bg-cream px-6 pb-24 pt-40 text-center">
        <h1 className="font-serif text-4xl text-espresso">Nothing to check out</h1>
        <p className="mt-3 text-ink/65">Your cart is empty.</p>
        <Link href="/menu" className="mt-8 inline-block rounded-full bg-espresso px-8 py-3.5 text-sm text-milk">Browse the menu</Link>
      </section>
    );
  }

  return (
    <section className="min-h-[70vh] bg-cream pb-24 pt-32 sm:pt-40">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-10">
        <h1 className="font-serif text-4xl text-espresso sm:text-5xl">Checkout</h1>
        <p className="mt-3 max-w-2xl rounded-2xl bg-oat/70 px-5 py-3 text-sm text-mocha">
          This is an order request. We do not take payment online yet. Submit your details and we will contact you to confirm and arrange payment.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-5">
          <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-[2rem] border border-latte/60 bg-milk p-6 sm:p-9 lg:col-span-3">
            {fields.map((f) => (
              <div key={f.name}>
                <label htmlFor={`o-${f.name}`} className="mb-2 block text-sm text-mocha">{f.label}</label>
                <input id={`o-${f.name}`} name={f.name} type={f.type} autoComplete={f.auto} className={input} aria-invalid={!!errors[f.name]} aria-describedby={errors[f.name] ? `o-${f.name}-e` : undefined} />
                {errors[f.name] && <p id={`o-${f.name}-e`} className="mt-1.5 text-sm text-red-800">{errors[f.name]}</p>}
              </div>
            ))}
            <div>
              <label htmlFor="o-notes" className="mb-2 block text-sm text-mocha">Order notes (optional)</label>
              <textarea id="o-notes" name="notes" rows={3} className={`${input} py-3`} />
            </div>
            {formError && <p role="alert" className="text-sm text-red-800">{formError}</p>}
            <button type="submit" disabled={loading || !ready} className="min-h-12 w-full rounded-full bg-espresso px-8 text-sm text-milk transition hover:bg-mocha disabled:opacity-60 sm:w-auto">
              {loading ? "Sending…" : `Send order request · ${formatPrice(totalCents)}`}
            </button>
          </form>

          <aside className="h-fit rounded-[1.75rem] border border-latte/60 bg-milk p-7 lg:col-span-2">
            <h2 className="font-serif text-2xl text-espresso">Your order</h2>
            <ul className="mt-5 space-y-4 text-sm">
              {lines.map((l) => (
                <li key={l.slug} className="flex items-center gap-3">
                  <span className="relative h-14 w-12 shrink-0 overflow-hidden rounded-lg bg-oat"><Image src={l.image} alt="" fill sizes="48px" className="object-cover" /></span>
                  <span className="min-w-0 flex-1">{l.qty} × {l.name}</span>
                  <span className="shrink-0">{formatPrice(l.priceCents * l.qty)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-5 space-y-2 border-t border-latte/60 pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-ink/70">Subtotal</dt><dd>{formatPrice(subtotalCents)}</dd></div>
              <div className="flex justify-between"><dt className="text-ink/70">Delivery</dt><dd>{deliveryCents === 0 ? "Free" : formatPrice(deliveryCents)}</dd></div>
              <div className="flex justify-between pt-2 text-base"><dt className="font-medium">Total</dt><dd className="font-serif text-xl text-espresso">{formatPrice(totalCents)}</dd></div>
            </dl>
            <Link href="/cart" className="mt-5 inline-block text-sm text-mocha underline underline-offset-4">Edit cart</Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
