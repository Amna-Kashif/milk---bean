import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JournalCard from "@/components/JournalCard";
import Reveal from "@/components/Reveal";
import { articles, formatDate, getArticle } from "@/lib/journal";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  if (!a) return { title: "Article not found" };
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/journal/${a.slug}` },
    openGraph: { type: "article", title: a.title, description: a.excerpt, publishedTime: a.date, images: [{ url: a.image }] },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const more = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    image: `${site.url}${article.image}`,
    author: { "@type": "Organization", name: "MILK & BEAN" },
    publisher: { "@type": "Organization", name: "MILK & BEAN" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="bg-gradient-to-b from-milk to-cream pb-20 pt-32 sm:pt-40">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Link href="/journal" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm text-mocha transition hover:text-espresso"><span aria-hidden>←</span> Journal</Link>
          <Reveal>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-caramel">
              <span>{article.category}</span><span className="h-px w-6 bg-latte" /><span className="text-ink/50">{article.readMinutes} min read</span>
            </div>
            <h1 className="mt-4 font-serif text-4xl leading-[1.1] text-espresso sm:text-6xl">{article.title}</h1>
            <p className="mt-5 text-xl leading-relaxed text-ink/70">{article.excerpt}</p>
            <p className="mt-4 text-sm text-ink/50">By the MILK &amp; BEAN team · {formatDate(article.date)}</p>
          </Reveal>
        </div>
        <div className="mx-auto mt-12 max-w-5xl px-5 sm:px-8">
          <Reveal>
            <div className="relative aspect-[16/9] overflow-hidden rounded-[1.75rem] bg-oat sm:rounded-[2.25rem]">
              <Image src={article.image} alt={article.imageAlt} fill priority sizes="(min-width: 1024px) 960px, 92vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
        <div className="mx-auto mt-14 max-w-2xl px-5 sm:px-8">
          {article.body.map((b, i) =>
            "h" in b ? (
              <h2 key={i} className="mb-4 mt-12 font-serif text-3xl text-espresso">{b.h}</h2>
            ) : (
              <p key={i} className="mb-6 text-lg leading-[1.85] text-ink/80">{b.p}</p>
            ),
          )}
        </div>
      </article>

      <section className="bg-milk py-20 sm:py-28">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <h2 className="mb-10 font-serif text-3xl text-espresso sm:text-4xl">Keep reading</h2>
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
            {more.map((a, i) => <JournalCard key={a.slug} article={a} index={i} />)}
          </div>
        </div>
      </section>
    </>
  );
}
