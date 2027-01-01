import { requireAdmin } from "@/lib/admin-auth";
import Link from "next/link";
import { count, desc, eq, lte, and } from "drizzle-orm";
import { getDb } from "@/db";
import { contactMessages, newsletterSubscribers, orders, products } from "@/db/schema";
import { formatPrice } from "@/lib/pricing";

export default async function Dashboard() {
  await requireAdmin(); // pages must check auth themselves: layouts render in parallel and are not a security boundary
  const db = getDb();
  const [[p], [o], [s], [m], low, recent] = await Promise.all([
    db.select({ n: count() }).from(products),
    db.select({ n: count() }).from(orders).where(eq(orders.status, "inquiry")),
    db.select({ n: count() }).from(newsletterSubscribers),
    db.select({ n: count() }).from(contactMessages).where(eq(contactMessages.read, false)),
    db.select({ id: products.id, name: products.name, stock: products.stock }).from(products).where(and(eq(products.active, true), lte(products.stock, 5))).limit(8),
    db.select().from(orders).orderBy(desc(orders.createdAt)).limit(5),
  ]);
  const stats = [
    { label: "Products", value: p.n, href: "/admin/products" },
    { label: "New order requests", value: o.n, href: "/admin/orders" },
    { label: "Subscribers", value: s.n, href: "/admin/subscribers" },
    { label: "Unread messages", value: m.n, href: "/admin/messages" },
  ];
  return (
    <div>
      <h1 className="font-serif text-3xl text-espresso">Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((x) => (
          <Link key={x.label} href={x.href} className="rounded-2xl border border-latte/60 bg-milk p-5 transition hover:border-caramel">
            <p className="text-sm text-ink/60">{x.label}</p>
            <p className="mt-2 font-serif text-4xl text-espresso">{x.value}</p>
          </Link>
        ))}
      </div>
      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <section className="rounded-2xl border border-latte/60 bg-milk p-5">
          <h2 className="font-serif text-xl text-espresso">Latest order requests</h2>
          {recent.length === 0 ? <p className="mt-4 text-sm text-ink/60">No orders yet.</p> : (
            <ul className="mt-4 divide-y divide-latte/40 text-sm">
              {recent.map((r) => (
                <li key={r.id} className="flex items-center justify-between gap-3 py-3">
                  <span>#{r.id} · {r.customerName}</span>
                  <span className="text-ink/60">{r.status}</span>
                  <span className="font-medium">{formatPrice(r.totalCents)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="rounded-2xl border border-latte/60 bg-milk p-5">
          <h2 className="font-serif text-xl text-espresso">Low stock (5 or fewer)</h2>
          {low.length === 0 ? <p className="mt-4 text-sm text-ink/60">Everything is well stocked.</p> : (
            <ul className="mt-4 divide-y divide-latte/40 text-sm">
              {low.map((r) => (
                <li key={r.id} className="flex justify-between gap-3 py-3"><Link href={`/admin/products/${r.id}`} className="hover:text-mocha">{r.name}</Link><span className={r.stock === 0 ? "text-red-800" : "text-mocha"}>{r.stock} left</span></li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
