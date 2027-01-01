"use client";
import { useActionState } from "react";
import Link from "next/link";
import { saveProduct, type AdminResult } from "@/lib/admin-actions";

type Initial = {
  id?: number;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  categoryId: number | "";
  price: string;
  stock: number;
  image: string;
  temperature: string;
  notes: string;
  bestseller: boolean;
  active: boolean;
};

const input = "min-h-12 w-full rounded-2xl border border-latte bg-cream px-4 text-espresso outline-none focus:border-caramel focus:ring-2 focus:ring-caramel/30 aria-[invalid=true]:border-red-700";

export default function ProductForm({ initial, categories, imageOptions }: { initial: Initial; categories: { id: number; name: string }[]; imageOptions: string[] }) {
  const [state, action, pending] = useActionState<AdminResult | null, FormData>(saveProduct, null);
  const err = (k: string) => state?.fields?.[k];

  const field = (name: keyof Initial, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`f-${name}`} className="mb-2 block text-sm text-mocha">{label}</label>
      <input id={`f-${name}`} name={name} defaultValue={String(initial[name] ?? "")} className={input} aria-invalid={!!err(name)} {...props} />
      {err(name) && <p className="mt-1.5 text-sm text-red-800">{err(name)}</p>}
    </div>
  );

  return (
    <form action={action} className="max-w-3xl space-y-5 rounded-2xl border border-latte/60 bg-milk p-5 sm:p-8">
      {initial.id && <input type="hidden" name="id" value={initial.id} />}
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Name")}
        {field("slug", "Slug (URL)", { placeholder: "iced-vanilla-latte" })}
      </div>
      {field("tagline", "Tagline")}
      <div>
        <label htmlFor="f-description" className="mb-2 block text-sm text-mocha">Description</label>
        <textarea id="f-description" name="description" rows={4} defaultValue={initial.description} className={`${input} py-3`} aria-invalid={!!err("description")} />
        {err("description") && <p className="mt-1.5 text-sm text-red-800">{err("description")}</p>}
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="f-categoryId" className="mb-2 block text-sm text-mocha">Category</label>
          <select id="f-categoryId" name="categoryId" defaultValue={initial.categoryId} className={input} aria-invalid={!!err("categoryId")}>
            <option value="">Choose…</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          {err("categoryId") && <p className="mt-1.5 text-sm text-red-800">{err("categoryId")}</p>}
        </div>
        {field("price", "Price (USD)", { type: "number", step: "0.01", min: "0" })}
        {field("stock", "Stock", { type: "number", step: "1", min: "0" })}
      </div>
      <div>
        <label htmlFor="f-image" className="mb-2 block text-sm text-mocha">Image (/images/... path or images.unsplash.com URL)</label>
        <input id="f-image" name="image" list="image-options" defaultValue={initial.image} className={input} aria-invalid={!!err("image")} placeholder="/images/products/example.jpg" />
        <datalist id="image-options">{imageOptions.map((o) => <option key={o} value={o} />)}</datalist>
        {err("image") && <p className="mt-1.5 text-sm text-red-800">{err("image")}</p>}
        <p className="mt-1.5 text-xs text-ink/55">Add files to <code>public/images/products/</code> and enter the path, or paste an images.unsplash.com URL.</p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="f-temperature" className="mb-2 block text-sm text-mocha">Temperature</label>
          <select id="f-temperature" name="temperature" defaultValue={initial.temperature} className={input}>
            <option value="">Not applicable</option>
            <option value="hot">Hot</option>
            <option value="cold">Iced / cold</option>
          </select>
        </div>
        {field("notes", "Flavour notes (comma separated)")}
      </div>
      <div className="flex flex-wrap gap-6 text-sm">
        <label className="flex min-h-11 items-center gap-2"><input type="checkbox" name="bestseller" defaultChecked={initial.bestseller} className="h-5 w-5 accent-[#79543A]" /> Bestseller (shown on the homepage)</label>
        <label className="flex min-h-11 items-center gap-2"><input type="checkbox" name="active" defaultChecked={initial.active} className="h-5 w-5 accent-[#79543A]" /> Visible on the site</label>
      </div>
      {state && !state.ok && <p role="alert" className="text-sm text-red-800">{state.error}</p>}
      <div className="flex gap-3">
        <button type="submit" disabled={pending} className="min-h-12 rounded-full bg-espresso px-8 text-sm text-milk transition hover:bg-mocha disabled:opacity-60">{pending ? "Saving…" : "Save product"}</button>
        <Link href="/admin/products" className="grid min-h-12 place-items-center rounded-full border border-latte px-6 text-sm hover:bg-oat">Cancel</Link>
      </div>
    </form>
  );
}
