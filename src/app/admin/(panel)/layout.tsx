import Link from "next/link";
import Logo from "@/components/brand/Logo";
import { requireAdmin } from "@/lib/admin-auth";
import { adminLogout } from "@/lib/admin-actions";

export const dynamic = "force-dynamic";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/subscribers", label: "Subscribers" },
  { href: "/admin/messages", label: "Messages" },
];

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[15rem_1fr]">
      <aside className="border-b border-latte/50 bg-milk p-4 lg:min-h-screen lg:border-b-0 lg:border-r lg:p-6">
        <div className="flex items-center justify-between lg:block">
          <Link href="/admin"><Logo /></Link>
          <form action={adminLogout} className="lg:mt-6"><button type="submit" className="min-h-11 rounded-full border border-latte px-4 text-sm text-mocha hover:bg-oat">Sign out</button></form>
        </div>
        <nav aria-label="Admin" className="-mx-1 mt-4 flex gap-1 overflow-x-auto lg:mx-0 lg:mt-8 lg:flex-col">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="min-h-11 whitespace-nowrap rounded-xl px-3 py-2.5 text-sm text-ink/80 transition hover:bg-oat hover:text-espresso">{l.label}</Link>
          ))}
          <Link href="/" target="_blank" className="min-h-11 whitespace-nowrap rounded-xl px-3 py-2.5 text-sm text-mocha hover:bg-oat">View site ↗</Link>
        </nav>
      </aside>
      <div className="min-w-0 p-5 sm:p-8">{children}</div>
    </div>
  );
}
