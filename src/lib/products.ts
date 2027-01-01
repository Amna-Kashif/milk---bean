export type Category = "cold" | "hot";

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: Category;
  priceCents: number;
  notes: string[];
  bestseller: boolean;
  /** [top layer, bottom layer] colours used by the illustration */
  liquid: [string, string];
};

export const products: Product[] = [
  {
    slug: "iced-vanilla-latte",
    name: "Iced Vanilla Latte",
    tagline: "Silky milk, soft vanilla, double espresso.",
    description:
      "Two shots of espresso poured over clear ice, finished with cold whole milk and a gentle swirl of Madagascan vanilla.",
    category: "cold",
    priceCents: 520,
    notes: ["Vanilla", "Creamy", "Smooth"],
    bestseller: true,
    liquid: ["#F6EBDA", "#B88756"],
  },
  {
    slug: "cold-brew-cream",
    name: "Cold Brew Cream",
    tagline: "18-hour cold brew with a cloud of sweet cream.",
    description:
      "Slow-steeped cold brew, served over ice and crowned with lightly sweetened cream that melts into every sip.",
    category: "cold",
    priceCents: 560,
    notes: ["Chocolate", "Low acidity", "Velvety"],
    bestseller: true,
    liquid: ["#FFFDF8", "#4A2C1B"],
  },
  {
    slug: "caramel-iced-macchiato",
    name: "Caramel Iced Macchiato",
    tagline: "Layered milk, espresso and golden caramel.",
    description:
      "Vanilla-kissed milk over ice, marked with espresso and a ribbon of house caramel. Stir, or sip it in layers.",
    category: "cold",
    priceCents: 590,
    notes: ["Caramel", "Layered", "Sweet"],
    bestseller: false,
    liquid: ["#EBD6B6", "#8A5A36"],
  },
  {
    slug: "iced-mocha",
    name: "Iced Mocha",
    tagline: "Dark chocolate, espresso and cold milk.",
    description:
      "Bittersweet chocolate melted into espresso, poured over ice and topped with cold milk. Dessert, but make it coffee.",
    category: "cold",
    priceCents: 600,
    notes: ["Cocoa", "Rich", "Indulgent"],
    bestseller: false,
    liquid: ["#E8D5BC", "#5B3A27"],
  },
  {
    slug: "spanish-iced-latte",
    name: "Spanish Iced Latte",
    tagline: "Sweet condensed milk meets bold espresso.",
    description:
      "A café-style favourite: espresso over ice with condensed milk and a splash of cold milk for a sweet, creamy finish.",
    category: "cold",
    priceCents: 610,
    notes: ["Condensed milk", "Sweet", "Bold"],
    bestseller: true,
    liquid: ["#F2E2C8", "#A5703F"],
  },
  {
    slug: "coconut-cold-foam",
    name: "Coconut Cold Foam",
    tagline: "Iced espresso under toasted coconut foam.",
    description:
      "Iced espresso with oat milk, finished with a pillowy toasted coconut cold foam. Light, tropical and dairy-free.",
    category: "cold",
    priceCents: 620,
    notes: ["Coconut", "Dairy-free", "Light"],
    bestseller: false,
    liquid: ["#FFFDF8", "#C9A27A"],
  },
  {
    slug: "signature-latte",
    name: "Signature Milk & Bean Latte",
    tagline: "Our house latte, poured with a little magic.",
    description:
      "Double ristretto and microfoam steamed to a velvet finish, topped with latte art and a hint of honey.",
    category: "hot",
    priceCents: 500,
    notes: ["Honey", "Silky", "Balanced"],
    bestseller: true,
    liquid: ["#FFFDF8", "#C69A6B"],
  },
  {
    slug: "flat-white",
    name: "Flat White",
    tagline: "Small, strong and perfectly smooth.",
    description:
      "A double shot of espresso with thin, glossy microfoam. Coffee-forward with a rounded, creamy body.",
    category: "hot",
    priceCents: 470,
    notes: ["Bold", "Velvety", "Classic"],
    bestseller: false,
    liquid: ["#F4E6D0", "#8A5A36"],
  },
  {
    slug: "cappuccino",
    name: "Cappuccino",
    tagline: "Equal parts espresso, milk and cloud.",
    description:
      "Rich espresso under a generous dome of airy foam, dusted with cocoa. The morning ritual, done properly.",
    category: "hot",
    priceCents: 480,
    notes: ["Foamy", "Cocoa", "Classic"],
    bestseller: true,
    liquid: ["#FFFDF8", "#B8875A"],
  },
  {
    slug: "single-origin-espresso",
    name: "Single-Origin Espresso",
    tagline: "Pure, aromatic and unhurried.",
    description:
      "A short, syrupy shot of rotating single-origin beans. Notes of dark chocolate, toasted almond and orange peel.",
    category: "hot",
    priceCents: 360,
    notes: ["Dark chocolate", "Almond", "Intense"],
    bestseller: false,
    liquid: ["#7A4E31", "#3A2216"],
  },
  {
    slug: "honey-oat-latte",
    name: "Honey Oat Latte",
    tagline: "Oat milk, wildflower honey, warm spice.",
    description:
      "Steamed oat milk and espresso sweetened with wildflower honey and a pinch of cinnamon. Cosy in a cup.",
    category: "hot",
    priceCents: 540,
    notes: ["Honey", "Cinnamon", "Dairy-free"],
    bestseller: false,
    liquid: ["#F7ECDA", "#B88756"],
  },
  {
    slug: "hot-mocha",
    name: "Café Mocha",
    tagline: "Espresso, melted chocolate, steamed milk.",
    description:
      "Dark chocolate whisked into espresso, topped with steamed milk and a light cap of foam.",
    category: "hot",
    priceCents: 560,
    notes: ["Chocolate", "Warming", "Rich"],
    bestseller: false,
    liquid: ["#EAD7BF", "#5B3A27"],
  },
];

export const productBySlug = new Map(products.map((p) => [p.slug, p]));

export const FREE_DELIVERY_CENTS = 4000;
export const DELIVERY_FEE_CENTS = 450;

export function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export function deliveryFor(subtotalCents: number) {
  if (subtotalCents === 0) return 0;
  return subtotalCents >= FREE_DELIVERY_CENTS ? 0 : DELIVERY_FEE_CENTS;
}
