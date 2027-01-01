"use server";
import { and, eq, gte, inArray, sql } from "drizzle-orm";
import { dbConfigured, getDb } from "@/db";
import { contactMessages, newsletterSubscribers, orderItems, orders, products } from "@/db/schema";
import { deliveryFor } from "@/lib/pricing";
import { contactSchema, emailSchema, fieldErrors, orderInputSchema } from "@/lib/validation";

export type ActionResult<T = object> = ({ ok: true } & T) | { ok: false; error: string; fields?: Record<string, string> };

const UNAVAILABLE = "We can't save this right now. Please try again later.";

export async function sendContactMessage(input: unknown): Promise<ActionResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Please check the highlighted fields.", fields: fieldErrors(parsed.error) };
  if (!dbConfigured()) return { ok: false, error: UNAVAILABLE };
  try {
    await getDb().insert(contactMessages).values(parsed.data);
    return { ok: true };
  } catch (e) {
    console.error("sendContactMessage failed", e);
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}

export async function subscribeNewsletter(input: unknown): Promise<ActionResult> {
  const parsed = emailSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid email." };
  if (!dbConfigured()) return { ok: false, error: UNAVAILABLE };
  try {
    await getDb().insert(newsletterSubscribers).values({ email: parsed.data.toLowerCase() }).onConflictDoNothing();
    return { ok: true };
  } catch (e) {
    console.error("subscribeNewsletter failed", e);
    return { ok: false, error: "Something went wrong. Please try again." };
  }
}

/**
 * Saves an order *request*. No payment is taken. Prices, availability and stock are always
 * read from the database; nothing price-related is trusted from the browser.
 */
export async function placeOrder(input: unknown): Promise<ActionResult<{ orderId: number; totalCents: number }>> {
  const parsed = orderInputSchema.safeParse(input);
  if (!parsed.success) {
    const fields = fieldErrors(parsed.error);
    return { ok: false, error: fields.items ?? "Please check the highlighted fields.", fields };
  }
  if (!dbConfigured()) return { ok: false, error: UNAVAILABLE };
  const { customer, items } = parsed.data;

  const qtyBySlug = new Map<string, number>();
  for (const i of items) qtyBySlug.set(i.slug, Math.min(20, (qtyBySlug.get(i.slug) ?? 0) + i.qty));

  try {
    const db = getDb();
    const rows = await db.select().from(products).where(inArray(products.slug, [...qtyBySlug.keys()]));
    const bySlug = new Map(rows.map((r) => [r.slug, r]));

    for (const [slug, qty] of qtyBySlug) {
      const p = bySlug.get(slug);
      if (!p || !p.active) return { ok: false, error: "An item in your cart is no longer available. Please review your cart." };
      if (p.stock < qty) return { ok: false, error: p.stock === 0 ? `${p.name} is sold out.` : `Only ${p.stock} of ${p.name} left in stock.` };
    }

    const lines = [...qtyBySlug].map(([slug, qty]) => ({ product: bySlug.get(slug)!, qty }));
    const subtotal = lines.reduce((s, l) => s + l.product.priceCents * l.qty, 0);
    const delivery = deliveryFor(subtotal);
    const total = subtotal + delivery;

    const [order] = await db
      .insert(orders)
      .values({
        customerName: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
        city: customer.city,
        notes: customer.notes ?? "",
        subtotalCents: subtotal,
        deliveryCents: delivery,
        totalCents: total,
      })
      .returning({ id: orders.id });

    // Reserve stock atomically per line (the WHERE stock >= qty guard prevents overselling).
    const reserved: { id: number; qty: number }[] = [];
    let failed: string | null = null;
    for (const l of lines) {
      const res = await db
        .update(products)
        .set({ stock: sql`${products.stock} - ${l.qty}`, updatedAt: new Date() })
        .where(and(eq(products.id, l.product.id), gte(products.stock, l.qty)))
        .returning({ id: products.id });
      if (res.length === 0) {
        failed = l.product.name;
        break;
      }
      reserved.push({ id: l.product.id, qty: l.qty });
    }
    if (failed) {
      for (const r of reserved) await db.update(products).set({ stock: sql`${products.stock} + ${r.qty}` }).where(eq(products.id, r.id));
      await db.delete(orders).where(eq(orders.id, order.id));
      return { ok: false, error: `${failed} just sold out. Please review your cart.` };
    }

    try {
      await db.insert(orderItems).values(
        lines.map((l) => ({ orderId: order.id, productId: l.product.id, productName: l.product.name, unitPriceCents: l.product.priceCents, quantity: l.qty })),
      );
    } catch (e) {
      for (const r of reserved) await db.update(products).set({ stock: sql`${products.stock} + ${r.qty}` }).where(eq(products.id, r.id));
      await db.delete(orders).where(eq(orders.id, order.id));
      throw e;
    }
    return { ok: true, orderId: order.id, totalCents: total };
  } catch (e) {
    console.error("placeOrder failed", e);
    return { ok: false, error: "We couldn't save your order request. Please try again in a moment." };
  }
}
