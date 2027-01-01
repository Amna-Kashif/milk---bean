import Reveal, { SectionHeading } from "./Reveal";

const reasons = [
  { n: "01", title: "Freshly Selected Beans", text: "Chosen for flavour first, roasted in small batches and ground to order, so every cup tastes alive." },
  { n: "02", title: "Premium Ingredients", text: "Real milk, real vanilla, real chocolate. Plant-based options that taste just as good." },
  { n: "03", title: "Crafted With Care", text: "Every drink is poured by hand, with the right temperature, texture and a little bit of patience." },
  { n: "04", title: "Beautiful Coffee Experiences", text: "From the first aroma to the last sip, we design the small moments that make a coffee feel special." },
];

export default function WhyUs() {
  return (
    <section id="why" className="scroll-mt-20 bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <SectionHeading eyebrow="Why MILK & BEAN" title="Small details, big difference" />
        <div className="mt-16 grid gap-x-12 gap-y-0 md:grid-cols-2">
          {reasons.map((r, i) => (
            <Reveal key={r.n} delay={(i % 2) * 0.1}>
              <div className="group flex gap-6 border-t border-latte/60 py-9 transition-colors hover:border-caramel">
                <span className="font-serif text-4xl text-latte transition-colors duration-500 group-hover:text-caramel sm:text-5xl">{r.n}</span>
                <div>
                  <h3 className="font-serif text-2xl text-espresso">{r.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-ink/70">{r.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
