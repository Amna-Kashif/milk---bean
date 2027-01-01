import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ShopBrowser from "@/components/ShopBrowser";
import { getProducts } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop",
  description: "Shop MILK & BEAN coffee, whole bean bags, fresh bakery and merchandise.",
  alternates: { canonical: "/shop" },
};

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const products = await getProducts();
  return (
    <>
      <PageHero eyebrow="The shop" title="Take a little magic home">
        <p>Coffee, whole beans, fresh bakery and small things for your daily ritual.</p>
      </PageHero>
      <ShopBrowser products={products} initialCategory={category ?? "all"} />
    </>
  );
}
