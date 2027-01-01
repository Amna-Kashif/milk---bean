import type { Metadata } from "next";
import Image from "next/image";
import Contact from "@/components/Contact";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with MILK & BEAN: questions, catering, wholesale or a coffee recommendation.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { contact, socials } = site;
  const hasLocation = contact.addressLines.length > 0 || contact.hours.length > 0;
  return (
    <>
      <PageHero eyebrow="Say hello" title="We would love to hear from you">
        <p>Questions, catering, wholesale or just a coffee recommendation. Send us a note.</p>
      </PageHero>

      <section className="bg-cream pb-24 sm:pb-32">
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <Reveal className="lg:col-span-7"><Contact /></Reveal>

          <Reveal delay={0.1} className="space-y-8 lg:col-span-5">
            <div>
              <h2 className="font-serif text-2xl text-espresso">Email</h2>
              <a href={`mailto:${contact.email}`} className="mt-2 inline-block text-lg text-mocha underline underline-offset-4 transition hover:text-espresso">{contact.email}</a>
              {contact.phone && <p className="mt-2 text-ink/70">{contact.phone}</p>}
            </div>
            <div>
              <h2 className="font-serif text-2xl text-espresso">Follow along</h2>
              <ul className="mt-3 flex gap-3">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="grid h-11 w-11 place-items-center rounded-full border border-latte text-mocha transition hover:border-caramel hover:bg-oat hover:text-espresso">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={s.icon} /></svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="overflow-hidden rounded-[1.75rem] border border-latte/60 bg-milk">
              <div className="relative aspect-[16/9]">
                <Image src="/images/about/cafe.jpg" alt="Inside the cafe" fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover" />
              </div>
              <div className="p-6">
                <h2 className="font-serif text-2xl text-espresso">Visit us</h2>
                {hasLocation ? (
                  <div className="mt-3 space-y-1 text-ink/75">
                    {contact.addressLines.map((l) => <p key={l}>{l}</p>)}
                    {contact.hours.map((l) => <p key={l} className="text-ink/60">{l}</p>)}
                    {contact.mapsUrl && <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block rounded-full bg-espresso px-6 py-3 text-sm text-milk transition hover:bg-mocha">Get directions</a>}
                  </div>
                ) : (
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">Location and opening hours will appear here. Add them in <code className="rounded bg-oat px-1.5 py-0.5 text-xs">src/lib/site.ts</code>.</p>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
