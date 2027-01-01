"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="grid min-h-[70vh] place-items-center bg-cream px-6 pt-24 text-center">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-caramel">Something spilled</p>
        <h1 className="mt-4 font-serif text-4xl text-espresso sm:text-5xl">We could not load this page</h1>
        <p className="mx-auto mt-4 max-w-md text-ink/70">Please try again in a moment.</p>
        <button type="button" onClick={reset} className="mt-8 rounded-full bg-espresso px-8 py-3.5 text-sm text-milk transition hover:bg-mocha">Try again</button>
      </div>
    </section>
  );
}
