import Link from "next/link";
import { site } from "@/lib/site";
import Logo from "./brand/Logo";
import Newsletter from "./Newsletter";

const explore = [
  { href: "/menu", label: "Menu" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "Our Story" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
  { href: "/cart", label: "Cart" },
];

export default function Footer() {
  const { contact } = site;
  return (
    <footer className="bg-espresso text-latte">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-4">
          <Link href="/" aria-label="MILK & BEAN home" className="inline-flex">
            <Logo tone="dark" tagline size="lg" />
          </Link>
          <p className="mt-6 max-w-xs text-sm leading-relaxed">{site.description}</p>
          <ul className="mt-6 flex gap-3">
            {site.socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="grid h-11 w-11 place-items-center rounded-full border border-mocha text-latte transition hover:border-caramel hover:bg-mocha/40 hover:text-milk">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d={s.icon} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-caramel">Explore</p>
          <ul className="text-sm">
            {explore.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-2 transition hover:text-milk">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-caramel">Visit &amp; contact</p>
          <ul className="space-y-2 text-sm leading-relaxed">
            <li><a href={`mailto:${contact.email}`} className="transition hover:text-milk">{contact.email}</a></li>
            {contact.phone && <li>{contact.phone}</li>}
            {contact.addressLines.map((l) => <li key={l}>{l}</li>)}
            {contact.hours.map((l) => <li key={l}>{l}</li>)}
          </ul>
        </div>

        <div className="sm:col-span-2 lg:col-span-3">
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-caramel">Newsletter</p>
          <p className="mb-4 text-sm">New drinks, seasonal blends and the occasional treat.</p>
          <div className="[&_button]:bg-caramel [&_button]:text-espresso [&_button:hover]:bg-latte [&_input]:border-mocha [&_input]:bg-espresso [&_input]:text-milk">
            <Newsletter compact />
          </div>
        </div>
      </div>
      <div className="border-t border-mocha/50">
        <div className="mx-auto flex max-w-[90rem] flex-col items-center justify-between gap-3 px-6 py-6 text-xs sm:flex-row lg:px-12">
          <p>© {new Date().getFullYear()} MILK &amp; BEAN. All rights reserved.</p>
          <ul className="flex gap-6">
            <li><Link href="/privacy-policy" className="inline-block py-1 transition hover:text-milk">Privacy Policy</Link></li>
            <li><Link href="/terms" className="inline-block py-1 transition hover:text-milk">Terms</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
