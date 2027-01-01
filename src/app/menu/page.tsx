import type { Metadata } from "next";
import Menu from "@/components/Menu";
import PageHero from "@/components/PageHero";
import { getCategories, getProducts } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Menu",
  description: "Hot coffee, iced coffee, signature drinks, espresso, frappes and seasonal specials from MILK & BEAN.",
  alternates: { canonical: "/menu" },
};

export default async function MenuPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const [products, cats] = await Promise.all([getProducts({ section: "drinks" }), getCategories()]);
  const drinkCats = cats.filter((c) => c.section === "drinks");
  return (
    <>
      <PageHero eyebrow="The menu" title="Find your ritual">
        <p>Iced or steaming, sweet or bold. Every drink is poured by hand.</p>
      </PageHero>
      <Menu products={products} categories={drinkCats.map((c) => ({ slug: c.slug, name: c.name, description: c.description }))} initialCategory={category ?? "all"} />
    </>
  );
}
