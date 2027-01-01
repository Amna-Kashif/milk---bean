import type { Metadata } from "next";
import Hero from "@/components/Hero";
import CoffeeCraft from "@/components/CoffeeCraft";
import Bestsellers from "@/components/Bestsellers";
import About from "@/components/About";
import Signature from "@/components/Signature";
import Bakery from "@/components/Bakery";
import WhyUs from "@/components/WhyUs";
import Marquee from "@/components/Marquee";
import Ritual from "@/components/Ritual";
import Gallery from "@/components/Gallery";
import JournalPreview from "@/components/JournalPreview";
import { NewsletterSection } from "@/components/Newsletter";
import { getProducts } from "@/lib/data";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: `${site.name} — ${site.tagline}` },
  description: site.description,
  alternates: { canonical: "/" },
};

export default async function Home() {
  const [featured, signature, bakery] = await Promise.all([
    getProducts({ bestseller: true, limit: 8 }),
    getProducts({ category: "signature" }),
    getProducts({ category: "bakery" }),
  ]);
  return (
    <>
      <Hero />
      <Marquee />
      <Ritual />
      <Bestsellers products={featured.slice(0, 4)} />
      <CoffeeCraft />
      <About />
      <Signature products={signature} />
      <Bakery products={bakery} />
      <WhyUs />
      <JournalPreview />
      <Gallery />
      <NewsletterSection />
    </>
  );
}
