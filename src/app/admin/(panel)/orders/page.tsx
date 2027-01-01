import { requireAdmin } from "@/lib/admin-auth";
import { desc, inArray } from "drizzle-orm";
import { getDb } from "@/db";
import { ORDER_STATUSES, orderItems, orders } from "@/db/schema";
import { updateOrderStatus } from "@/lib/admin-actions";
import { formatPrice } from "@/lib/pricing";

export default async function AdminOrders() {
  await requireAdmin(); // pages must check auth themselves: layouts render in parallel and are not a security boundary
  const db = getDb();
  const list = await db.select().from(orders).orderBy(desc(orders.createdAt)).limit(100);
  const items = list.length ? await db.select().from(orderItems).where(inArray(orderItems.orderId, list.map((o) => o.id))) : [];
  const byOrder = Map.groupBy(items, (i) => i.orderId);

  return (
    <div>
      <h1 className="font-serif text-3xl text-espresso">Orders</h1>
      <p className="mt-2 text-sm text-ink/60">Order requests from the website. No payment is collected online.</p>
      {list.length === 0 ? (
        <p className="mt-8 rounded-2xl bg-oat/60 p-8 text-center text-ink/65">No orders yet.</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {list.map((o) => (
            <li key={o.id} className="rounded-2xl border border-latte/60 bg-milk p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-serif text-xl text-espresso">#{o.id} · {o.customerName}</p>
                  <p className="text-sm text-ink/60">{o.createdAt.toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })}</p>
                </div>
                <p className="font-serif text-xl text-mocha">{formatPrice(o.totalCents)}</p>
              </div>
              <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
                <div className="space-y-1 text-ink/75">
                  <p><a href={`mailto:${o.email}`} className="underline underline-offset-2">{o.email}</a></p>
                  <p>{o.phone}</p>
                  <p>{o.address}, {o.city}</p>
                  {o.notes && <p className="italic">“{o.notes}”</p>}
                </div>
                <ul className="space-y-1">
                  {(byOrder.get(o.id) ?? []).map((i) => (
                    <li key={i.id} className="flex justify-between gap-3"><span>{i.quantity} × {i.productName}</span><span>{formatPrice(i.unitPriceCents * i.quantity)}</span></li>
                  ))}
                  <li className="flex justify-between border-t border-latte/40 pt-1 text-ink/60"><span>Delivery</span><span>{o.deliveryCents ? formatPrice(o.deliveryCents) : "Free"}</span></li>
                </ul>
              </div>
              <form action={updateOrderStatus} className="mt-4 flex flex-wrap items-center gap-3 border-t border-latte/40 pt-4">
                <input type="hidden" name="id" value={o.id} />
                <label htmlFor={`s-${o.id}`} className="text-sm text-mocha">Status</label>
                <select id={`s-${o.id}`} name="status" defaultValue={o.status} className="min-h-11 rounded-full border border-latte bg-cream px-4 text-sm">
                  {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <button type="submit" className="min-h-11 rounded-full bg-espresso px-5 text-sm text-milk hover:bg-mocha">Update</button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
