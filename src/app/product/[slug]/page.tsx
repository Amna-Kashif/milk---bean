import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCart from "@/components/AddToCart";
import ProductCard, { TempBadge } from "@/components/ProductCard";
import Reveal, { RevealImage } from "@/components/Reveal";
import { getProductBySlug, getProducts, getRelated } from "@/lib/data";
import { formatPrice } from "@/lib/pricing";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  if (!p) return { title: "Product not found" };
  return {
    title: p.name,
    description: p.tagline ? `${p.tagline} ${p.description}`.slice(0, 160) : p.description.slice(0, 160),
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: { title: p.name, description: p.tagline, images: [{ url: p.image }] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const [related, pairing] = await Promise.all([getRelated(product, 4), product.section === "drinks" ? getProducts({ category: "bakery", limit: 3 }) : Promise.resolve([])]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: `${site.url}${product.image}`,
    brand: { "@type": "Brand", name: "MILK & BEAN" },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: (product.priceCents / 100).toFixed(2),
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };
  const backHref = product.section === "drinks" ? `/menu?category=${product.categorySlug}` : `/shop?category=${product.categorySlug}`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-gradient-to-b from-milk to-cream pb-20 pt-28 sm:pt-36">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-ink/55">
            <Link href="/" className="hover:text-espresso">Home</Link> <span aria-hidden>/</span>{" "}
            <Link href={backHref} className="hover:text-espresso">{product.categoryName}</Link> <span aria-hidden>/</span>{" "}
            <span className="text-espresso">{product.name}</span>
          </nav>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <RevealImage src={product.image} alt={product.name} sizes="(min-width: 1024px) 56vw, 92vw" priority className="aspect-[4/5] w-full sm:aspect-[5/4] lg:aspect-[6/7]" rounded="rounded-[2rem]" />
            </div>
            <div className="lg:col-span-5 lg:pt-6">
              <Reveal>
                <div className="flex flex-wrap items-center gap-3">
                  <TempBadge t={product.temperature} />
                  <span className="text-xs uppercase tracking-[0.25em] text-caramel">{product.categoryName}</span>
                </div>
                <h1 className="mt-5 font-serif text-4xl leading-[1.08] text-espresso sm:text-5xl">{product.name}</h1>
                <p className="mt-3 text-lg italic text-mocha">{product.tagline}</p>
                <p className="mt-6 font-serif text-3xl text-espresso">{formatPrice(product.priceCents)}</p>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/75">{product.description}</p>
                {product.notes.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {product.notes.map((n) => <li key={n} className="rounded-full border border-latte bg-milk px-4 py-1.5 text-sm text-mocha">{n}</li>)}
                  </ul>
                )}
                <div className="mt-9 border-t border-latte/60 pt-8">
                  <AddToCart product={product} />
                </div>
                <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
                  <div className="rounded-2xl bg-oat/60 p-4"><dt className="text-ink/55">Delivery</dt><dd className="mt-1 text-espresso">Free over $40</dd></div>
                  <div className="rounded-2xl bg-oat/60 p-4"><dt className="text-ink/55">Availability</dt><dd className="mt-1 text-espresso">{product.stock > 0 ? "In stock" : "Sold out"}</dd></div>
                </dl>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {pairing.length > 0 && (
        <section className="bg-cream py-20 sm:py-24">
          <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-caramel">Better together</p>
            <h2 className="mb-10 font-serif text-3xl text-espresso sm:text-4xl">Pairs well with</h2>
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {pairing.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="bg-milk py-20 sm:py-28">
          <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
            <h2 className="mb-10 font-serif text-3xl text-espresso sm:text-4xl">You may also love</h2>
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p, i) => <ProductCard key={p.slug} product={p} index={i} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
