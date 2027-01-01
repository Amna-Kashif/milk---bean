import type { Section } from "./schema";

export type SeedCategory = { slug: string; name: string; section: Section; description: string; sortOrder: number };
export type SeedProduct = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  priceCents: number;
  image: string;
  temperature?: "hot" | "cold";
  notes: string[];
  bestseller?: boolean;
  stock: number;
};

export const seedCategories: SeedCategory[] = [
  { slug: "hot-coffee", name: "Hot Coffee", section: "drinks", description: "Warm, velvety and made to be held with both hands.", sortOrder: 1 },
  { slug: "cold-coffee", name: "Cold Coffee", section: "drinks", description: "Clear ice, cold milk and slow-poured espresso.", sortOrder: 2 },
  { slug: "signature", name: "Signature Drinks", section: "drinks", description: "The cups we are known for.", sortOrder: 3 },
  { slug: "espresso", name: "Espresso", section: "drinks", description: "Short, intense and unhurried.", sortOrder: 4 },
  { slug: "frappes", name: "Frappes", section: "drinks", description: "Blended, creamy and a little indulgent.", sortOrder: 5 },
  { slug: "seasonal", name: "Seasonal Specials", section: "drinks", description: "Here for a season, loved for longer.", sortOrder: 6 },
  { slug: "bakery", name: "Bakery", section: "bakery", description: "Pastries made to sit beside a good coffee.", sortOrder: 7 },
  { slug: "coffee-beans", name: "Coffee Beans", section: "beans", description: "Whole beans, roasted for your kitchen.", sortOrder: 8 },
  { slug: "merchandise", name: "Merchandise", section: "merch", description: "Small things for your daily ritual.", sortOrder: 9 },
];

const img = (n: string) => `/images/products/${n}.jpg`;

export const seedProducts: SeedProduct[] = [
  // Hot coffee
  { slug: "flat-white", name: "Flat White", tagline: "Small, strong and perfectly smooth.", description: "A double shot of espresso under thin, glossy microfoam. Coffee-forward with a rounded, creamy body.", category: "hot-coffee", priceCents: 470, image: img("flat-white"), temperature: "hot", notes: ["Bold", "Velvety", "Classic"], stock: 100 },
  { slug: "cappuccino", name: "Cappuccino", tagline: "Equal parts espresso, milk and cloud.", description: "Rich espresso beneath a generous dome of airy foam, dusted with cocoa. The morning ritual, done properly.", category: "hot-coffee", priceCents: 480, image: img("cappuccino"), temperature: "hot", notes: ["Foamy", "Cocoa", "Classic"], bestseller: true, stock: 100 },
  { slug: "honey-oat-latte", name: "Honey Oat Latte", tagline: "Oat milk, wildflower honey, warm spice.", description: "Steamed oat milk and espresso sweetened with wildflower honey and a pinch of cinnamon. Cosy in a cup.", category: "hot-coffee", priceCents: 540, image: img("honey-oat-latte"), temperature: "hot", notes: ["Honey", "Cinnamon", "Dairy-free"], stock: 100 },
  // Cold coffee
  { slug: "iced-vanilla-latte", name: "Iced Vanilla Latte", tagline: "Silky milk, soft vanilla, double espresso.", description: "Two shots of espresso poured over clear ice, finished with cold whole milk and a gentle swirl of vanilla.", category: "cold-coffee", priceCents: 520, image: img("iced-vanilla-latte"), temperature: "cold", notes: ["Vanilla", "Creamy", "Smooth"], bestseller: true, stock: 100 },
  { slug: "cold-brew-cream", name: "Cold Brew Cream", tagline: "Slow cold brew with a cloud of sweet cream.", description: "Slow-steeped cold brew over ice, crowned with lightly sweetened cream that melts into every sip.", category: "cold-coffee", priceCents: 560, image: img("cold-brew-cream"), temperature: "cold", notes: ["Chocolate", "Low acidity", "Velvety"], bestseller: true, stock: 100 },
  { slug: "iced-mocha", name: "Iced Mocha", tagline: "Dark chocolate, espresso and cold milk.", description: "Bittersweet chocolate melted into espresso, poured over ice and topped with cold milk. Dessert, but make it coffee.", category: "cold-coffee", priceCents: 600, image: img("iced-mocha"), temperature: "cold", notes: ["Cocoa", "Rich", "Indulgent"], stock: 100 },
  // Signature
  { slug: "signature-latte", name: "Signature Milk & Bean Latte", tagline: "Our house latte, poured with a little magic.", description: "Double ristretto and microfoam steamed to a velvet finish, topped with latte art and a hint of honey.", category: "signature", priceCents: 500, image: img("signature-latte"), temperature: "hot", notes: ["Honey", "Silky", "Balanced"], bestseller: true, stock: 100 },
  { slug: "iced-spanish-latte", name: "Iced Spanish Latte", tagline: "Sweet condensed milk meets bold espresso.", description: "A café favourite: espresso over ice with condensed milk and a splash of cold milk for a sweet, creamy finish.", category: "signature", priceCents: 610, image: img("iced-spanish-latte"), temperature: "cold", notes: ["Condensed milk", "Sweet", "Bold"], bestseller: true, stock: 100 },
  { slug: "caramel-iced-macchiato", name: "Caramel Iced Macchiato", tagline: "Layered milk, espresso and golden caramel.", description: "Vanilla-kissed milk over ice, marked with espresso and a ribbon of house caramel. Stir, or sip it in layers.", category: "signature", priceCents: 590, image: img("caramel-iced-macchiato"), temperature: "cold", notes: ["Caramel", "Layered", "Sweet"], stock: 100 },
  // Espresso
  { slug: "single-origin-espresso", name: "Single-Origin Espresso", tagline: "Pure, aromatic and unhurried.", description: "A short, syrupy shot of rotating single-origin beans with notes of dark chocolate, toasted almond and orange peel.", category: "espresso", priceCents: 360, image: img("espresso"), temperature: "hot", notes: ["Dark chocolate", "Almond", "Intense"], stock: 100 },
  { slug: "americano", name: "Americano", tagline: "Espresso, lengthened and clean.", description: "Two shots of espresso with hot water poured over, keeping the crema and the character. Simple and honest.", category: "espresso", priceCents: 400, image: img("hot-mocha"), temperature: "hot", notes: ["Clean", "Crema", "Bold"], stock: 100 },
  // Frappes
  { slug: "chocolate-cookie-frappe", name: "Chocolate Cookie Frappe", tagline: "Blended chocolate, cream and cookie crumbs.", description: "Espresso blended with chocolate, milk and ice, topped with whipped cream and crushed cookie.", category: "frappes", priceCents: 680, image: img("chocolate-cookie-frappe"), temperature: "cold", notes: ["Chocolate", "Cookie", "Creamy"], stock: 100 },
  { slug: "iced-cream-frappe", name: "Iced Cream Frappe", tagline: "Smooth, cold and softly sweet.", description: "Coffee blended with milk and ice into a cold, creamy sip with a touch of vanilla.", category: "frappes", priceCents: 650, image: img("cold-cream-frappe"), temperature: "cold", notes: ["Vanilla", "Smooth", "Cold"], stock: 100 },
  // Seasonal
  { slug: "pumpkin-spice-latte", name: "Pumpkin Spice Latte", tagline: "Autumn in a cup.", description: "Espresso and steamed milk with roasted pumpkin, cinnamon and nutmeg. Available while the leaves are falling.", category: "seasonal", priceCents: 620, image: img("pumpkin-spice-latte"), temperature: "hot", notes: ["Pumpkin", "Cinnamon", "Seasonal"], stock: 100 },
  { slug: "maple-cinnamon-latte", name: "Maple Cinnamon Latte", tagline: "Warm maple and a dusting of spice.", description: "A cosy latte sweetened with real maple syrup and finished with cinnamon. Made for slow, cold mornings.", category: "seasonal", priceCents: 600, image: img("maple-cinnamon-latte"), temperature: "hot", notes: ["Maple", "Cinnamon", "Seasonal"], stock: 100 },
  // Bakery
  { slug: "butter-croissant", name: "Butter Croissant", tagline: "Golden, flaky and still warm.", description: "Laminated by hand with cultured butter and baked until the layers shatter. Best beside a flat white.", category: "bakery", priceCents: 380, image: img("butter-croissant"), notes: ["Buttery", "Flaky"], stock: 40 },
  { slug: "sugar-croissant-box", name: "Sugar Croissant Box (4)", tagline: "A box of croissants, dusted with sugar.", description: "Four freshly baked croissants dusted with sugar. Made for sharing, or not.", category: "bakery", priceCents: 1400, image: img("sugar-croissants"), notes: ["Share", "Sweet"], stock: 20 },
  { slug: "chocolate-chip-cookie", name: "Chocolate Chip Cookie", tagline: "Crisp edges, soft centre, melted chocolate.", description: "A thick bakery-style cookie with dark chocolate chunks and a pinch of sea salt.", category: "bakery", priceCents: 320, image: img("chocolate-chip-cookies"), notes: ["Chocolate", "Chewy"], stock: 40 },
  { slug: "blueberry-muffin", name: "Blueberry Muffin", tagline: "Tender crumb, bursting with fruit.", description: "A soft, golden muffin studded with blueberries and finished with a sugar crust.", category: "bakery", priceCents: 350, image: img("blueberry-muffin"), notes: ["Fruity", "Tender"], stock: 40 },
  // Beans
  { slug: "house-blend-beans", name: "House Blend Beans, 340 g", tagline: "Our everyday coffee, roasted for sweetness.", description: "A balanced medium roast with notes of milk chocolate, hazelnut and caramel. Excellent as espresso or filter. Whole beans, 340 g.", category: "coffee-beans", priceCents: 1600, image: img("house-blend-beans"), notes: ["Milk chocolate", "Hazelnut", "Caramel"], stock: 30 },
  { slug: "single-origin-beans", name: "Single-Origin Beans, 340 g", tagline: "A rotating, small-lot coffee.", description: "Bright, fruity and layered. A single-origin lot chosen for its character, roasted lighter to let it speak. Whole beans, 340 g.", category: "coffee-beans", priceCents: 1900, image: img("single-origin-beans"), notes: ["Stone fruit", "Floral", "Bright"], stock: 30 },
  // Merch
  { slug: "ceramic-mug", name: "Ceramic Mug", tagline: "A mug that feels right in your hands.", description: "A white glazed ceramic mug with a generous handle, sized for a big latte. Dishwasher safe.", category: "merchandise", priceCents: 1800, image: img("ceramic-mug"), notes: ["Ceramic", "350 ml"], stock: 25 },
  { slug: "canvas-tote-bag", name: "Canvas Tote Bag", tagline: "Carry your beans in style.", description: "A sturdy natural canvas tote with a reinforced base. Big enough for a bag of beans and a pastry box.", category: "merchandise", priceCents: 1500, image: img("tote-bag"), notes: ["Canvas", "Reusable"], stock: 25 },
  { slug: "travel-tumbler", name: "Insulated Travel Tumbler", tagline: "Hot stays hot. Iced stays iced.", description: "A double-walled insulated tumbler with a handle, in warm oat. Keeps drinks hot for hours or cold all day.", category: "merchandise", priceCents: 3200, image: img("travel-tumbler"), notes: ["Insulated", "Handle"], stock: 25 },
];
