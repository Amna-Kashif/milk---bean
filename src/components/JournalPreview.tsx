import Link from "next/link";
import { articles } from "@/lib/journal";
import JournalCard from "./JournalCard";
import Reveal, { SectionHeading } from "./Reveal";

export default function JournalPreview() {
  return (
    <section id="journal" className="scroll-mt-20 bg-milk py-24 sm:py-32">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow="The coffee journal" title="Stories worth a second cup" />
          <Reveal delay={0.1}>
            <Link href="/journal" className="inline-flex min-h-11 items-center gap-2 border-b border-espresso pb-1 text-sm text-espresso transition hover:border-caramel">
              Read the journal <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {articles.slice(0, 3).map((a, i) => <JournalCard key={a.slug} article={a} index={i} />)}
        </div>
      </div>
    </section>
  );
}
