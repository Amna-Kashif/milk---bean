import { requireAdmin } from "@/lib/admin-auth";
import { notFound } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import { seedProducts } from "@/db/seed-data";
import { getCategories, getProductById } from "@/lib/data";

export default async function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin(); // pages must check auth themselves: layouts render in parallel and are not a security boundary
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [p, cats] = await Promise.all([getProductById(id), getCategories()]);
  if (!p) notFound();
  return (
    <div>
      <h1 className="mb-6 font-serif text-3xl text-espresso">Edit {p.name}</h1>
      <ProductForm
        categories={cats.map((c) => ({ id: c.id, name: c.name }))}
        imageOptions={seedProducts.map((s) => s.image)}
        initial={{ id: p.id, name: p.name, slug: p.slug, tagline: p.tagline, description: p.description, categoryId: p.categoryId, price: (p.priceCents / 100).toFixed(2), stock: p.stock, image: p.image, temperature: p.temperature ?? "", notes: p.notes.join(", "), bestseller: p.bestseller, active: p.active }}
      />
    </div>
  );
}
