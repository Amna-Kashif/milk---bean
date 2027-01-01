import Image from "next/image";
import Link from "next/link";
import { formatDate, type Article } from "@/lib/journal";
import Reveal from "./Reveal";

export default function JournalCard({ article, index = 0, large = false }: { article: Article; index?: number; large?: boolean }) {
  return (
    <Reveal delay={(index % 3) * 0.08}>
      <article className="group">
        <Link href={`/journal/${article.slug}`} className="block">
          <div className={`relative overflow-hidden rounded-[1.5rem] bg-oat ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
            <Image src={article.image} alt={article.imageAlt} fill sizes={large ? "(min-width: 1024px) 60vw, 92vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"} className="object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-105" />
          </div>
          <div className="mt-5 flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-caramel">
            <span>{article.category}</span>
            <span className="h-px w-6 bg-latte" />
            <span className="text-ink/50">{article.readMinutes} min read</span>
          </div>
          <h3 className={`mt-3 font-serif leading-snug text-espresso transition-colors group-hover:text-mocha ${large ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{article.title}</h3>
          <p className="mt-3 line-clamp-3 leading-relaxed text-ink/65">{article.excerpt}</p>
          <p className="mt-3 text-xs text-ink/45">{formatDate(article.date)}</p>
        </Link>
      </article>
    </Reveal>
  );
}
