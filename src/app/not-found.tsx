import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-cream px-6 pt-24 text-center">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-caramel">Error 404</p>
        <h1 className="mt-4 font-serif text-5xl text-espresso sm:text-6xl">This cup is empty</h1>
        <p className="mx-auto mt-4 max-w-md text-ink/70">The page you are looking for does not exist or has moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-full bg-espresso px-8 py-3.5 text-sm text-milk transition hover:bg-mocha">Back home</Link>
          <Link href="/menu" className="rounded-full border border-espresso/25 px-8 py-3.5 text-sm text-espresso transition hover:bg-oat">View the menu</Link>
        </div>
      </div>
    </section>
  );
}
