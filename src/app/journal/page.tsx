import type { Metadata } from "next";
import JournalBrowser from "@/components/JournalBrowser";
import PageHero from "@/components/PageHero";
import { articles } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Journal",
  description: "Brewing guides, recipes and stories from the world of coffee, by MILK & BEAN.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  return (
    <>
      <PageHero eyebrow="The coffee journal" title="Stories worth a second cup">
        <p>Brewing guides, recipes and quiet thoughts about coffee.</p>
      </PageHero>
      <JournalBrowser articles={articles} />
    </>
  );
}
