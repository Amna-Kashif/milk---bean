import { requireAdmin } from "@/lib/admin-auth";
import Image from "next/image";
import Link from "next/link";
import DeleteProductButton from "@/components/admin/DeleteProductButton";
import { getProducts } from "@/lib/data";
import { formatPrice } from "@/lib/pricing";

export default async function AdminProducts() {
  await requireAdmin(); // pages must check auth themselves: layouts render in parallel and are not a security boundary
  const products = await getProducts({ includeInactive: true });
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-serif text-3xl text-espresso">Products</h1>
        <Link href="/admin/products/new" className="min-h-11 rounded-full bg-espresso px-6 py-3 text-sm text-milk transition hover:bg-mocha">Add product</Link>
      </div>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-latte/60 bg-milk">
        <table className="w-full min-w-[44rem] text-left text-sm">
          <thead className="border-b border-latte/50 text-xs uppercase tracking-wider text-ink/55">
            <tr><th className="p-4">Product</th><th className="p-4">Category</th><th className="p-4">Price</th><th className="p-4">Stock</th><th className="p-4">Status</th><th className="p-4 text-right">Actions</th></tr>
          </thead>
          <tbody className="divide-y divide-latte/40">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-oat"><Image src={p.image} alt="" fill sizes="48px" className="object-cover" /></span>
                    <span className="font-medium text-espresso">{p.name}</span>
                  </div>
                </td>
                <td className="p-4 text-ink/70">{p.categoryName}</td>
                <td className="p-4">{formatPrice(p.priceCents)}</td>
                <td className={`p-4 ${p.stock <= 5 ? "text-red-800" : ""}`}>{p.stock}</td>
                <td className="p-4">{p.active ? <span className="rounded-full bg-oat px-3 py-1 text-xs text-mocha">Live</span> : <span className="rounded-full bg-latte/40 px-3 py-1 text-xs text-ink/60">Hidden</span>}</td>
                <td className="p-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link href={`/admin/products/${p.id}`} className="grid min-h-11 place-items-center rounded-full border border-latte px-4 hover:bg-oat">Edit</Link>
                    <DeleteProductButton id={p.id} name={p.name} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
