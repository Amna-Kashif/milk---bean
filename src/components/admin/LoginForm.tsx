"use client";
import { useActionState } from "react";
import { adminLogin, type AdminResult } from "@/lib/admin-actions";

const input = "min-h-12 w-full rounded-2xl border border-latte bg-cream px-5 text-espresso outline-none focus:border-caramel focus:ring-2 focus:ring-caramel/30";

export default function LoginForm() {
  const [state, action, pending] = useActionState<AdminResult | null, FormData>(adminLogin, null);
  return (
    <form action={action} className="mt-6 space-y-4">
      <div>
        <label htmlFor="a-email" className="mb-2 block text-sm text-mocha">Email</label>
        <input id="a-email" name="email" type="email" autoComplete="username" required className={input} />
      </div>
      <div>
        <label htmlFor="a-pass" className="mb-2 block text-sm text-mocha">Password</label>
        <input id="a-pass" name="password" type="password" autoComplete="current-password" required className={input} />
      </div>
      {state && !state.ok && <p role="alert" className="text-sm text-red-800">{state.error}</p>}
      <button type="submit" disabled={pending} className="min-h-12 w-full rounded-full bg-espresso text-sm text-milk transition hover:bg-mocha disabled:opacity-60">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
