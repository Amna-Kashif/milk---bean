"use client";
import { useState } from "react";
import Image from "next/image";
import { subscribeNewsletter } from "@/lib/actions";
import { emailSchema } from "@/lib/validation";
import Reveal from "./Reveal";

export default function Newsletter({ compact = false }: { compact?: boolean }) {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "");
    const check = emailSchema.safeParse(email);
    if (!check.success) return setError(check.error.issues[0].message);
    setError("");
    setStatus("loading");
    const res = await subscribeNewsletter(email);
    if (res.ok) setStatus("done");
    else {
      setStatus("idle");
      setError(res.error);
    }
  }

  const form =
    status === "done" ? (
      <p className="rounded-full bg-oat px-6 py-4 text-center text-mocha" role="status">Thank you. You are on the list ☕</p>
    ) : (
      <form onSubmit={onSubmit} noValidate className={`flex flex-col gap-3 ${compact ? "" : "sm:flex-row"}`}>
        <label htmlFor={compact ? "nl-email-f" : "nl-email"} className="sr-only">Email address</label>
        <input id={compact ? "nl-email-f" : "nl-email"} name="email" type="email" autoComplete="email" placeholder="you@example.com"
          aria-invalid={!!error} aria-describedby={error ? "nl-error" : undefined}
          className="min-h-12 min-w-0 flex-1 rounded-full border border-latte bg-milk px-6 text-espresso outline-none transition placeholder:text-ink/40 focus:border-caramel focus:ring-2 focus:ring-caramel/30" />
        <button type="submit" disabled={status === "loading"} className="min-h-12 rounded-full bg-espresso px-8 text-sm text-milk transition hover:bg-mocha disabled:opacity-60">
          {status === "loading" ? "Subscribing…" : "Subscribe"}
        </button>
      </form>
    );

  return (
    <div>
      {form}
      {error && <p id="nl-error" role="alert" className="mt-3 text-sm text-red-800">{error}</p>}
    </div>
  );
}

export function NewsletterSection() {
  return (
    <section id="newsletter" className="scroll-mt-20 overflow-hidden bg-oat/70 py-20 sm:py-28">
      <div className="mx-auto grid max-w-[90rem] items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] sm:aspect-[16/10]">
            <Image src="/images/about/pourover.jpg" alt="Hot water being poured over coffee grounds" fill sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-caramel">Stay in the loop</p>
          <h2 className="font-serif text-4xl leading-[1.1] text-espresso sm:text-5xl">Fresh pours, straight to your inbox</h2>
          <p className="mt-4 max-w-lg text-lg text-ink/70">New drinks, seasonal blends and the occasional treat. No spam, ever.</p>
          <div className="mt-8 max-w-lg"><Newsletter /></div>
        </Reveal>
      </div>
    </section>
  );
}
