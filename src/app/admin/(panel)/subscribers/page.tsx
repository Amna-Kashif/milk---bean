import { requireAdmin } from "@/lib/admin-auth";
import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { newsletterSubscribers } from "@/db/schema";
import { deleteSubscriber } from "@/lib/admin-actions";

export default async function AdminSubscribers() {
  await requireAdmin(); // pages must check auth themselves: layouts render in parallel and are not a security boundary
  const rows = await getDb().select().from(newsletterSubscribers).orderBy(desc(newsletterSubscribers.createdAt));
  return (
    <div>
      <h1 className="font-serif text-3xl text-espresso">Newsletter subscribers</h1>
      <p className="mt-2 text-sm text-ink/60">{rows.length} subscribed</p>
      {rows.length === 0 ? <p className="mt-8 rounded-2xl bg-oat/60 p-8 text-center text-ink/65">No subscribers yet.</p> : (
        <ul className="mt-6 divide-y divide-latte/40 rounded-2xl border border-latte/60 bg-milk">
          {rows.map((r) => (
            <li key={r.id} className="flex items-center justify-between gap-3 p-4 text-sm">
              <div className="min-w-0"><p className="truncate">{r.email}</p><p className="text-xs text-ink/50">{r.createdAt.toLocaleDateString("en-US", { dateStyle: "medium" })}</p></div>
              <form action={deleteSubscriber}><input type="hidden" name="id" value={r.id} /><button type="submit" className="min-h-11 rounded-full border border-red-800/30 px-4 text-red-800 hover:bg-red-50">Remove</button></form>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
