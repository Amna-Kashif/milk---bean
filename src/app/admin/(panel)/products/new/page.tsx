import { requireAdmin } from "@/lib/admin-auth";
import ProductForm from "@/components/admin/ProductForm";
import { seedProducts } from "@/db/seed-data";
import { getCategories } from "@/lib/data";

export default async function NewProduct() {
  await requireAdmin(); // pages must check auth themselves: layouts render in parallel and are not a security boundary
  const cats = await getCategories();
  return (
    <div>
      <h1 className="mb-6 font-serif text-3xl text-espresso">Add product</h1>
      <ProductForm
        categories={cats.map((c) => ({ id: c.id, name: c.name }))}
        imageOptions={seedProducts.map((p) => p.image)}
        initial={{ name: "", slug: "", tagline: "", description: "", categoryId: "", price: "", stock: 20, image: "", temperature: "", notes: "", bestseller: false, active: true }}
      />
    </div>
  );
}
