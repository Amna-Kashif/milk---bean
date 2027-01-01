import type { MetadataRoute } from "next";
import { dbConfigured } from "@/db";
import { getProducts } from "@/lib/data";
import { articles } from "@/lib/journal";
import { site } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url.replace(/\/$/, "");
  const statics = ["", "/menu", "/shop", "/about", "/journal", "/contact", "/privacy-policy", "/terms"].map((p) => ({ url: `${base}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 }));
  const journal = articles.map((a) => ({ url: `${base}/journal/${a.slug}`, lastModified: a.date, priority: 0.5 }));
  let prods: MetadataRoute.Sitemap = [];
  if (dbConfigured()) {
    try {
      prods = (await getProducts()).map((p) => ({ url: `${base}/product/${p.slug}`, priority: 0.6 }));
    } catch {
      /* sitemap still works without products */
    }
  }
  return [...statics, ...journal, ...prods];
}
