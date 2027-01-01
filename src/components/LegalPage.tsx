import PageHero from "./PageHero";

export default function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: { h: string; p: string[] }[] }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} tone="oat">
        <p>Last updated {updated}.</p>
      </PageHero>
      <section className="bg-cream pb-24 sm:pb-32">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="mb-10 rounded-2xl bg-oat/70 px-5 py-4 text-sm leading-relaxed text-mocha">
            This is sample text to help you get started. It is not legal advice. Have it reviewed and adapted to your business and local laws before launch.
          </p>
          {sections.map((s) => (
            <div key={s.h} className="mb-10">
              <h2 className="font-serif text-2xl text-espresso">{s.h}</h2>
              {s.p.map((t, i) => <p key={i} className="mt-3 leading-[1.8] text-ink/75">{t}</p>)}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
