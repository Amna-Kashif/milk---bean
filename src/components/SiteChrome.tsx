"use client";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import CartDrawer from "./CartDrawer";
import Preloader from "./Preloader";

/** Public-site chrome (preloader, navigation, cart drawer, footer). The admin area renders without it. */
export default function SiteChrome({ footer, children }: { footer: React.ReactNode; children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return <>{children}</>;
  return (
    <>
      <Preloader />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[400] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-milk">
        Skip to content
      </a>
      <Navbar />
      <CartDrawer />
      <main id="main">{children}</main>
      {footer}
    </>
  );
}
