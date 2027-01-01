import { and, asc, desc, eq, ne, type SQL } from "drizzle-orm";
import { getDb } from "@/db";
import { categories, products, type Section } from "@/db/schema";

/** Neon is reached over HTTPS; retry briefly on transient network failures. */
async function retry<T>(fn: () => Promise<T>, tries = 3): Promise<T> {
  let last: unknown;
  for (let i = 0; i < tries; i++) {
    try {
      return await fn();
    } catch (e) {
      last = e;
      await new Promise((r) => setTimeout(r, 250 * (i + 1)));
    }
  }
  throw last;
}

export type ProductView = {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  priceCents: number;
  image: string;
  temperature: "hot" | "cold" | null;
  notes: string[];
  bestseller: boolean;
  stock: number;
  active: boolean;
  categoryId: number;
  categorySlug: string;
  categoryName: string;
  section: Section;
};

const select = {
  id: products.id,
  slug: products.slug,
  name: products.name,
  tagline: products.tagline,
  description: products.description,
  priceCents: products.priceCents,
  image: products.image,
  temperature: products.temperature,
  notes: products.notes,
  bestseller: products.bestseller,
  stock: products.stock,
  active: products.active,
  categoryId: products.categoryId,
  categorySlug: categories.slug,
  categoryName: categories.name,
  section: categories.section,
};

export async function getCategories() {
  return retry(() => getDb().select().from(categories).orderBy(asc(categories.sortOrder)));
}

export async function getProducts(opts: { section?: Section; category?: string; bestseller?: boolean; limit?: number; includeInactive?: boolean } = {}) {
  const conds: SQL[] = [];
  if (!opts.includeInactive) conds.push(eq(products.active, true));
  if (opts.section) conds.push(eq(categories.section, opts.section));
  if (opts.category) conds.push(eq(categories.slug, opts.category));
  if (opts.bestseller) conds.push(eq(products.bestseller, true));
  const build = () =>
    getDb()
      .select(select)
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .where(conds.length ? and(...conds) : undefined)
    .orderBy(asc(categories.sortOrder), asc(products.sortOrder), asc(products.id));
  return (await retry(() => (opts.limit ? build().limit(opts.limit) : build()))) as ProductView[];
}

export async function getProductBySlug(slug: string, includeInactive = false) {
  const rows = (await retry(() => getDb()
    .select(select)
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .where(includeInactive ? eq(products.slug, slug) : and(eq(products.slug, slug), eq(products.active, true)))
    .limit(1))) as ProductView[];
  return rows[0] ?? null;
}

export async function getProductById(id: number) {
  const rows = (await retry(() => getDb()
    .select(select)
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .where(eq(products.id, id))
    .limit(1))) as ProductView[];
  return rows[0] ?? null;
}

export async function getRelated(product: ProductView, limit = 4) {
  return (await retry(() => getDb()
    .select(select)
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .where(and(eq(products.active, true), eq(categories.section, product.section), ne(products.id, product.id)))
    .orderBy(desc(products.bestseller), asc(products.sortOrder))
    .limit(limit))) as ProductView[];
}
