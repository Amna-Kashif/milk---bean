"use client";
import { useState } from "react";
import { sendContactMessage } from "@/lib/actions";
import { contactSchema, fieldErrors } from "@/lib/validation";

const input = "min-h-12 w-full rounded-2xl border border-latte bg-cream px-5 text-espresso outline-none transition placeholder:text-ink/40 focus:border-caramel focus:ring-2 focus:ring-caramel/30 aria-[invalid=true]:border-red-700";

/** Contact form (the section chrome lives in the /contact page). */
export default function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [formError, setFormError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const check = contactSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!check.success) return setErrors(fieldErrors(check.error));
    setErrors({});
    setFormError("");
    setStatus("loading");
    const res = await sendContactMessage(check.data);
    if (res.ok) {
      setStatus("done");
      form.reset();
    } else {
      setStatus("idle");
      setErrors(res.fields ?? {});
      setFormError(res.error);
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="rounded-[2rem] bg-oat p-10 text-center">
        <h3 className="font-serif text-2xl text-espresso">Message received</h3>
        <p className="mt-3 text-ink/70">Thank you. We will get back to you soon.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 min-h-11 rounded-full border border-caramel px-6 text-sm text-mocha hover:bg-milk">Send another</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-[2rem] border border-latte/60 bg-milk p-6 shadow-[0_30px_60px_-40px_rgba(56,36,25,0.3)] sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-2 block text-sm text-mocha">Name</label>
          <input id="c-name" name="name" autoComplete="name" className={input} aria-invalid={!!errors.name} aria-describedby={errors.name ? "c-name-e" : undefined} />
          {errors.name && <p id="c-name-e" className="mt-1.5 text-sm text-red-800">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="c-email" className="mb-2 block text-sm text-mocha">Email</label>
          <input id="c-email" name="email" type="email" autoComplete="email" className={input} aria-invalid={!!errors.email} aria-describedby={errors.email ? "c-email-e" : undefined} />
          {errors.email && <p id="c-email-e" className="mt-1.5 text-sm text-red-800">{errors.email}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="c-msg" className="mb-2 block text-sm text-mocha">Message</label>
        <textarea id="c-msg" name="message" rows={6} className={`${input} py-3`} aria-invalid={!!errors.message} aria-describedby={errors.message ? "c-msg-e" : undefined} />
        {errors.message && <p id="c-msg-e" className="mt-1.5 text-sm text-red-800">{errors.message}</p>}
      </div>
      {formError && <p role="alert" className="text-sm text-red-800">{formError}</p>}
      <button type="submit" disabled={status === "loading"} className="min-h-12 rounded-full bg-espresso px-9 text-sm text-milk transition hover:bg-mocha disabled:opacity-60">
        {status === "loading" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
