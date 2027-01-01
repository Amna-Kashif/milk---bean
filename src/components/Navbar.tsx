"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { nav } from "@/lib/site";
import Logo from "./brand/Logo";
import { useCart } from "./CartProvider";

function BagIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M6 8h12l-1 11H7L6 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden>
      <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function DesktopItem({ item, pathname }: { item: (typeof nav)[number]; pathname: string }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const active = pathname === item.href || pathname.startsWith(item.href + "/");
  const show = () => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(true);
  };
  const hide = () => {
    timer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <li className="relative" onMouseEnter={item.children ? show : undefined} onMouseLeave={item.children ? hide : undefined} onFocus={item.children ? show : undefined} onBlur={item.children ? hide : undefined}>
      <Link href={item.href} aria-current={active ? "page" : undefined} className={`group relative inline-flex items-center gap-1.5 py-3 text-sm tracking-wide transition-colors hover:text-espresso ${active ? "text-espresso" : "text-ink/75"}`}>
        {item.label}
        {item.children && <Chevron open={open} />}
        <span className={`absolute bottom-2 left-0 h-px bg-caramel transition-all duration-300 ${active ? "w-full" : "w-0 group-hover:w-full"}`} />
      </Link>
      <AnimatePresence>
        {item.children && open && (
          <motion.ul
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="absolute left-1/2 top-full z-10 w-56 -translate-x-1/2 rounded-2xl border border-latte/50 bg-milk p-2 shadow-[0_24px_50px_-24px_rgba(56,36,25,0.35)]"
          >
            {item.children.map((c) => (
              <li key={c.href + c.label}>
                <Link href={c.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-2.5 text-sm text-ink/80 transition hover:bg-oat hover:text-espresso">
                  {c.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const { count, ready, openDrawer } = useCart();
  // the menu is "open" only for the page it was opened on, so navigating closes it
  const [openAt, setOpenAt] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const open = openAt === pathname;
  const solid = scrolled || pathname !== "/" || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenAt(null);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? "bg-gradient-to-b from-cream from-75% to-cream/0" : "bg-transparent"}`}>
        <nav aria-label="Main" className="relative mx-auto flex h-20 max-w-[90rem] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Mobile/tablet: site name at top-left, badge centred. Desktop: badge on the left. */}
          <Link href="/" aria-hidden tabIndex={-1} className="flex flex-col font-serif leading-[0.92] lg:hidden">
            <span className="text-[1.3rem] font-semibold tracking-wide text-espresso sm:text-[1.7rem]">Milk</span>
            <span className="text-[1.3rem] font-medium italic tracking-wide text-caramel sm:text-[1.7rem]">&amp; Bean</span>
          </Link>
          <Link href="/" aria-label="MILK & BEAN home" className="absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 lg:static lg:translate-x-0 lg:translate-y-0">
            <Logo priority />
          </Link>

          <ul className="hidden items-center gap-8 lg:flex xl:gap-10">
            {nav.map((item) => (
              <DesktopItem key={item.href} item={item} pathname={pathname} />
            ))}
          </ul>

          <div className="flex items-center gap-1 sm:gap-3">
            <button type="button" onClick={openDrawer} aria-label={`Open cart${ready && count ? `, ${count} items` : ""}`} className="relative grid h-11 w-11 place-items-center text-espresso transition hover:text-caramel">
              <BagIcon />
              <AnimatePresence>
                {ready && count > 0 && (
                  <motion.span key={count} initial={{ scale: 0.3 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 500, damping: 18 }} className="absolute right-0.5 top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-caramel px-1 text-[11px] text-milk">
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <Link href="/shop" className="hidden rounded-full bg-espresso px-6 py-2.5 text-sm text-milk transition hover:bg-mocha lg:inline-block">
              Shop Now
            </Link>
            <button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpenAt(open ? null : pathname)} className="relative h-11 w-11 lg:hidden">
              <motion.span className="absolute left-3 right-3 h-px bg-espresso" animate={open ? { top: 22, rotate: 45 } : { top: 16, rotate: 0 }} />
              <motion.span className="absolute left-3 right-3 h-px bg-espresso" animate={{ top: 22, opacity: open ? 0 : 1 }} />
              <motion.span className="absolute left-3 right-3 h-px bg-espresso" animate={open ? { top: 22, rotate: -45 } : { top: 28, rotate: 0 }} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto bg-cream pt-24 lg:hidden"
          >
            <ul className="mx-auto flex max-w-xl flex-col px-6 pb-12">
              {nav.map((item, i) => (
                <motion.li key={item.href} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.6 }} className="border-b border-latte/40">
                  <div className="flex items-center justify-between">
                    <Link href={item.href} onClick={() => setOpenAt(null)} className="block flex-1 py-4 font-serif text-3xl text-espresso">
                      {item.label}
                    </Link>
                    {item.children && (
                      <button type="button" aria-label={`Toggle ${item.label} categories`} aria-expanded={expanded === item.href} onClick={() => setExpanded(expanded === item.href ? null : item.href)} className="grid h-11 w-11 place-items-center text-mocha">
                        <Chevron open={expanded === item.href} />
                      </button>
                    )}
                  </div>
                  <AnimatePresence initial={false}>
                    {item.children && expanded === item.href && (
                      <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        {item.children.map((c) => (
                          <li key={c.href + c.label}>
                            <Link href={c.href} onClick={() => setOpenAt(null)} className="block py-3 pl-3 text-base text-ink/75">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </motion.li>
              ))}
              <li className="pt-8">
                <Link href="/shop" onClick={() => setOpenAt(null)} className="inline-block rounded-full bg-espresso px-9 py-4 text-sm text-milk">
                  Shop Now
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
