import Reveal, { TextReveal } from "./Reveal";

export default function PageHero({ eyebrow, title, children, tone = "cream" }: { eyebrow: string; title: string; children?: React.ReactNode; tone?: "cream" | "oat" }) {
  return (
    <section className={`relative overflow-hidden pb-14 pt-36 sm:pb-20 sm:pt-44 ${tone === "oat" ? "bg-oat/70" : "bg-gradient-to-b from-milk to-cream"}`}>
      <div className="pointer-events-none absolute -right-32 -top-20 h-96 w-96 rounded-full bg-latte/25 blur-3xl" />
      <div className="relative mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <Reveal><p className="mb-5 text-xs uppercase tracking-[0.3em] text-caramel">{eyebrow}</p></Reveal>
        <TextReveal as="h1" text={title} className="max-w-4xl font-serif text-5xl leading-[1.05] text-espresso sm:text-6xl lg:text-7xl" />
        {children && (
          <Reveal delay={0.2}>
            <div className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">{children}</div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
