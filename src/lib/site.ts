/** Public site URL from NEXT_PUBLIC_SITE_URL; tolerant of stray whitespace and falls back safely if invalid. */
function siteUrl() {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/[\s﻿]/g, "");
  try {
    return new URL(raw).origin;
  } catch {
    return process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000";
  }
}

// EDIT ME: everything here is sample content. Replace it with your real business details before launch.
export const site = {
  name: "MILK & BEAN",
  tagline: "A Little Milk. A Lot of Magic.",
  description:
    "MILK & BEAN is a specialty coffee brand: creamy iced coffees, rich espresso, fresh pastries and whole beans, made with care.",
  url: siteUrl(),
  contact: {
    email: "hello@milkandbean.example", // sample address
    phone: "", // add your phone number
    addressLines: [] as string[], // e.g. ["12 Example Street", "Your City"]
    hours: [] as string[], // e.g. ["Mon–Fri 7:00–17:00", "Sat–Sun 8:00–16:00"]
    mapsUrl: "", // optional Google Maps link, shows a "Get directions" button when set
  },
  // Replace with your real handles.
  socials: [
    { name: "Instagram", href: "https://www.instagram.com/", icon: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5v.01" },
    { name: "Facebook", href: "https://www.facebook.com/", icon: "M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z" },
    { name: "TikTok", href: "https://www.tiktok.com/", icon: "M14 3v11a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.2 4 5 4" },
    { name: "X", href: "https://x.com/", icon: "M4 4l16 16M20 4L4 20" },
  ],
};

export type NavItem = { href: string; label: string; children?: { href: string; label: string }[] };

export const nav: NavItem[] = [
  {
    href: "/menu",
    label: "Menu",
    children: [
      { href: "/menu?category=hot-coffee", label: "Hot Coffee" },
      { href: "/menu?category=cold-coffee", label: "Cold Coffee" },
      { href: "/menu?category=signature", label: "Signature Drinks" },
      { href: "/menu?category=espresso", label: "Espresso" },
      { href: "/menu?category=frappes", label: "Frappes" },
      { href: "/menu?category=seasonal", label: "Seasonal Specials" },
    ],
  },
  {
    href: "/shop",
    label: "Shop",
    children: [
      { href: "/shop?category=coffee-beans", label: "Coffee Beans" },
      { href: "/shop?category=bakery", label: "Bakery" },
      { href: "/shop?category=merchandise", label: "Merchandise" },
      { href: "/shop", label: "Everything" },
    ],
  },
  { href: "/about", label: "Our Story" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];
