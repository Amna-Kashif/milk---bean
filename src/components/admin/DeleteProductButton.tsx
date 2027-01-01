"use client";
import { deleteProduct } from "@/lib/admin-actions";

export default function DeleteProductButton({ id, name }: { id: number; name: string }) {
  return (
    <form
      action={deleteProduct}
      onSubmit={(e) => {
        if (!confirm(`Delete "${name}"? If it appears in past orders it will be hidden instead.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="min-h-11 rounded-full border border-red-800/30 px-4 text-red-800 transition hover:bg-red-50">Delete</button>
    </form>
  );
}
