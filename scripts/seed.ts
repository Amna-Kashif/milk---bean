import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { eq } from "drizzle-orm";
import * as schema from "../src/db/schema";
import { seedCategories, seedProducts } from "../src/db/seed-data";

for (const f of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(f);
  } catch {
    /* not present */
  }
}
if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is missing.");
  process.exit(1);
}

const db = drizzle(neon(process.env.DATABASE_URL), { schema });

async function main() {
  // Insert-only: never overwrites edits made in the admin dashboard.
  await db.insert(schema.categories).values(seedCategories).onConflictDoNothing();
  const cats = await db.select().from(schema.categories);
  const catId = new Map(cats.map((c) => [c.slug, c.id]));

  let added = 0;
  for (const [i, p] of seedProducts.entries()) {
    const existing = await db.select({ id: schema.products.id }).from(schema.products).where(eq(schema.products.slug, p.slug));
    if (existing.length) continue;
    await db.insert(schema.products).values({
      slug: p.slug,
      name: p.name,
      tagline: p.tagline,
      description: p.description,
      categoryId: catId.get(p.category)!,
      priceCents: p.priceCents,
      image: p.image,
      temperature: p.temperature ?? null,
      notes: p.notes,
      bestseller: p.bestseller ?? false,
      stock: p.stock,
      sortOrder: i,
    });
    added++;
  }
  console.log(`Seed complete: ${cats.length} categories, ${added} new products (${seedProducts.length - added} already present).`);
}

main().catch((e) => {
  console.error("Seed failed:", e.message);
  process.exit(1);
});
