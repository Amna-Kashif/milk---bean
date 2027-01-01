"use client";
import { MAX_QTY } from "@/lib/pricing";

export default function QtyStepper({ qty, onChange, label, compact = false, max = MAX_QTY }: { qty: number; onChange: (n: number) => void; label: string; compact?: boolean; max?: number }) {
  const size = compact ? "h-9 w-9" : "h-11 w-11";
  return (
    <div className="inline-flex items-center rounded-full border border-latte bg-milk" role="group" aria-label={label}>
      <button type="button" aria-label="Decrease quantity" onClick={() => onChange(Math.max(compact ? 0 : 1, qty - 1))} className={`grid ${size} place-items-center text-lg text-espresso transition hover:text-caramel`}>
        −
      </button>
      <span className="w-7 text-center text-sm tabular-nums" aria-live="polite">{qty}</span>
      <button type="button" aria-label="Increase quantity" onClick={() => onChange(Math.min(max, qty + 1))} disabled={qty >= max} className={`grid ${size} place-items-center text-lg text-espresso transition hover:text-caramel disabled:opacity-30`}>
        +
      </button>
    </div>
  );
}
