"use server";
import { count, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getDb } from "@/db";
import { ORDER_STATUSES, contactMessages, newsletterSubscribers, orderItems, orders, products } from "@/db/schema";
import { assertAdmin, createSession, destroySession, adminConfigured, verifyCredentials } from "@/lib/admin-auth";
import { fieldErrors } from "@/lib/validation";

export type AdminResult = { ok: boolean; error?: string; fields?: Record<string, string> };

/* ---------- auth ---------- */
export async function adminLogin(_prev: AdminResult | null, formData: FormData): Promise<AdminResult> {
  if (!adminConfigured()) return { ok: false, error: "Admin is not configured on this server." };
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const ok = verifyCredentials(email, password);
  if (!ok) {
    await new Promise((r) => setTimeout(r, 700)); // slow down guessing
    return { ok: false, error: "Incorrect email or password." };
  }
  await createSession();
  redirect("/admin");
}

export async function adminLogout() {
  await destroySession();
  redirect("/admin/login");
}

/* ---------- products ---------- */
const productSchema = z.object({
  name: z.string().trim().min(2, "Name is required.").max(120),
  slug: z.string().trim().toLowerCase().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens.").max(120),
  tagline: z.string().trim().max(200).default(""),
  description: z.string().trim().min(10, "Add a description (10+ characters).").max(2000),
  categoryId: z.coerce.number().int().positive("Choose a category."),
  price: z.coerce.number().min(0, "Price must be 0 or more.").max(10000),
  stock: z.coerce.number().int().min(0, "Stock must be 0 or more.").max(100000),
  image: z.string().trim().min(1, "Choose or enter an image.").max(500).refine((v) => v.startsWith("/images/") || v.startsWith("https://images.unsplash.com/"), "Use a /images/... path or an https://images.unsplash.com/ URL."),
  temperature: z.enum(["hot", "cold", ""]).default(""),
  notes: z.string().trim().max(300).default(""),
  bestseller: z.boolean().default(false),
  active: z.boolean().default(true),
});

function parseProduct(fd: FormData) {
  return productSchema.safeParse({
    name: fd.get("name"),
    slug: fd.get("slug"),
    tagline: fd.get("tagline") ?? "",
    description: fd.get("description"),
    categoryId: fd.get("categoryId"),
    price: fd.get("price"),
    stock: fd.get("stock"),
    image: fd.get("image"),
    temperature: fd.get("temperature") ?? "",
    notes: fd.get("notes") ?? "",
    bestseller: fd.get("bestseller") === "on",
    active: fd.get("active") === "on",
  });
}

function toRow(d: z.infer<typeof productSchema>) {
  return {
    name: d.name,
    slug: d.slug,
    tagline: d.tagline,
    description: d.description,
    categoryId: d.categoryId,
    priceCents: Math.round(d.price * 100),
    stock: d.stock,
    image: d.image,
    temperature: d.temperature === "" ? null : d.temperature,
    notes: d.notes.split(",").map((n) => n.trim()).filter(Boolean).slice(0, 8),
    bestseller: d.bestseller,
    active: d.active,
  };
}

function refresh() {
  revalidatePath("/", "layout");
}

export async function saveProduct(_prev: AdminResult | null, formData: FormData): Promise<AdminResult> {
  await assertAdmin();
  const parsed = parseProduct(formData);
  if (!parsed.success) return { ok: false, error: "Please fix the highlighted fields.", fields: fieldErrors(parsed.error) };
  const id = Number(formData.get("id") || 0);
  try {
    const db = getDb();
    if (id) await db.update(products).set({ ...toRow(parsed.data), updatedAt: new Date() }).where(eq(products.id, id));
    else await db.insert(products).values(toRow(parsed.data));
  } catch (e) {
    const msg = String((e as Error)?.message ?? "");
    if (/duplicate|unique/i.test(msg)) return { ok: false, error: "That slug is already used by another product.", fields: { slug: "Slug already in use." } };
    console.error("saveProduct failed", e);
    return { ok: false, error: "Could not save the product." };
  }
  refresh();
  redirect("/admin/products");
}

/** Deletes a product; if it appears in past orders it is archived (hidden) instead so order history stays intact. */
export async function deleteProduct(formData: FormData) {
  await assertAdmin();
  const id = Number(formData.get("id"));
  if (!id) return;
  const db = getDb();
  const [{ n }] = await db.select({ n: count() }).from(orderItems).where(eq(orderItems.productId, id));
  if (n > 0) await db.update(products).set({ active: false, updatedAt: new Date() }).where(eq(products.id, id));
  else await db.delete(products).where(eq(products.id, id));
  refresh();
  redirect("/admin/products");
}

/* ---------- orders ---------- */
export async function updateOrderStatus(formData: FormData) {
  await assertAdmin();
  const id = Number(formData.get("id"));
  const status = String(formData.get("status"));
  if (!id || !(ORDER_STATUSES as readonly string[]).includes(status)) return;
  await getDb().update(orders).set({ status: status as (typeof ORDER_STATUSES)[number] }).where(eq(orders.id, id));
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
}

/* ---------- messages & subscribers ---------- */
export async function setMessageRead(formData: FormData) {
  await assertAdmin();
  const id = Number(formData.get("id"));
  if (!id) return;
  await getDb().update(contactMessages).set({ read: formData.get("read") === "1" }).where(eq(contactMessages.id, id));
  revalidatePath("/admin/messages");
  revalidatePath("/admin");
}

export async function deleteMessage(formData: FormData) {
  await assertAdmin();
  const id = Number(formData.get("id"));
  if (id) await getDb().delete(contactMessages).where(eq(contactMessages.id, id));
  revalidatePath("/admin/messages");
  revalidatePath("/admin");
}

export async function deleteSubscriber(formData: FormData) {
  await assertAdmin();
  const id = Number(formData.get("id"));
  if (id) await getDb().delete(newsletterSubscribers).where(eq(newsletterSubscribers.id, id));
  revalidatePath("/admin/subscribers");
  revalidatePath("/admin");
}
