import { requireAdmin } from "@/lib/admin-auth";
import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { contactMessages } from "@/db/schema";
import { deleteMessage, setMessageRead } from "@/lib/admin-actions";

export default async function AdminMessages() {
  await requireAdmin(); // pages must check auth themselves: layouts render in parallel and are not a security boundary
  const rows = await getDb().select().from(contactMessages).orderBy(desc(contactMessages.createdAt));
  return (
    <div>
      <h1 className="font-serif text-3xl text-espresso">Messages</h1>
      <p className="mt-2 text-sm text-ink/60">{rows.filter((r) => !r.read).length} unread of {rows.length}</p>
      {rows.length === 0 ? <p className="mt-8 rounded-2xl bg-oat/60 p-8 text-center text-ink/65">No messages yet.</p> : (
        <ul className="mt-6 space-y-3">
          {rows.map((r) => (
            <li key={r.id} className={`rounded-2xl border p-5 ${r.read ? "border-latte/50 bg-milk/60" : "border-caramel/50 bg-milk"}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-medium text-espresso">{r.name} {!r.read && <span className="ml-2 rounded-full bg-caramel px-2 py-0.5 text-[11px] text-milk">New</span>}</p>
                  <a href={`mailto:${r.email}`} className="text-sm text-mocha underline underline-offset-2">{r.email}</a>
                </div>
                <p className="text-xs text-ink/50">{r.createdAt.toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })}</p>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-ink/80">{r.message}</p>
              <div className="mt-4 flex gap-2">
                <form action={setMessageRead}><input type="hidden" name="id" value={r.id} /><input type="hidden" name="read" value={r.read ? "0" : "1"} /><button type="submit" className="min-h-11 rounded-full border border-latte px-4 text-sm hover:bg-oat">{r.read ? "Mark unread" : "Mark read"}</button></form>
                <form action={deleteMessage}><input type="hidden" name="id" value={r.id} /><button type="submit" className="min-h-11 rounded-full border border-red-800/30 px-4 text-sm text-red-800 hover:bg-red-50">Delete</button></form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
