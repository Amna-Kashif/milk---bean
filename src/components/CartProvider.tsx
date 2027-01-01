"use client";
import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";
import { MAX_QTY, deliveryFor } from "@/lib/pricing";

/** What the cart remembers about a product. Prices are re-checked on the server at checkout. */
export type CartProduct = { slug: string; name: string; priceCents: number; image: string; temperature: "hot" | "cold" | null };
export type CartLine = CartProduct & { qty: number };

type CartContextValue = {
  ready: boolean;
  lines: CartLine[];
  count: number;
  subtotalCents: number;
  deliveryCents: number;
  totalCents: number;
  add: (product: CartProduct, qty?: number) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
};

const KEY = "milk-and-bean-cart-v2";
const EVENT = "mb-cart-change";
const CartContext = createContext<CartContextValue | null>(null);

let memory = "[]"; // fallback when storage is unavailable

function readRaw(): string {
  try {
    return localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}
function writeRaw(raw: string) {
  memory = raw;
  try {
    localStorage.setItem(KEY, raw);
  } catch {
    /* storage unavailable: the cart still works for this session */
  }
  window.dispatchEvent(new Event(EVENT));
}
function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}
function parse(raw: string): CartLine[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (i): i is CartLine =>
          !!i && typeof i.slug === "string" && typeof i.name === "string" && Number.isInteger(i.priceCents) && i.priceCents >= 0 && typeof i.image === "string" && Number.isInteger(i.qty) && i.qty > 0,
      )
      .map((i) => ({ slug: i.slug, name: i.name, priceCents: i.priceCents, image: i.image, temperature: i.temperature ?? null, qty: Math.min(MAX_QTY, i.qty) }));
  } catch {
    return [];
  }
}
const noopSubscribe = () => () => {};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "[]");
  const ready = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const update = useCallback((fn: (lines: CartLine[]) => CartLine[]) => writeRaw(JSON.stringify(fn(parse(readRaw())))), []);

  const add = useCallback(
    (p: CartProduct, qty = 1) => {
      update((prev) =>
        prev.some((l) => l.slug === p.slug)
          ? prev.map((l) => (l.slug === p.slug ? { ...l, ...p, qty: Math.min(MAX_QTY, l.qty + qty) } : l))
          : [...prev, { ...p, qty: Math.min(MAX_QTY, qty) }],
      );
      setDrawerOpen(true);
    },
    [update],
  );
  const remove = useCallback((slug: string) => update((p) => p.filter((l) => l.slug !== slug)), [update]);
  const setQty = useCallback(
    (slug: string, qty: number) => update((p) => (qty <= 0 ? p.filter((l) => l.slug !== slug) : p.map((l) => (l.slug === slug ? { ...l, qty: Math.min(MAX_QTY, qty) } : l)))),
    [update],
  );
  const clear = useCallback(() => update(() => []), [update]);
  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const value = useMemo<CartContextValue>(() => {
    const lines = parse(raw);
    const subtotalCents = lines.reduce((s, l) => s + l.priceCents * l.qty, 0);
    const deliveryCents = deliveryFor(subtotalCents);
    return {
      ready,
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      subtotalCents,
      deliveryCents,
      totalCents: subtotalCents + deliveryCents,
      add,
      remove,
      setQty,
      clear,
      drawerOpen,
      openDrawer,
      closeDrawer,
    };
  }, [raw, ready, add, remove, setQty, clear, drawerOpen, openDrawer, closeDrawer]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
