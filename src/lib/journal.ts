export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Brewing" | "Origin" | "Recipes" | "Culture";
  date: string; // ISO
  readMinutes: number;
  image: string;
  imageAlt: string;
  body: ({ h: string } | { p: string })[];
};

export const articleCategories = ["Brewing", "Origin", "Recipes", "Culture"] as const;

// Sample editorial content written for MILK & BEAN. Edit freely.
export const articles: Article[] = [
  {
    slug: "the-pour-over-ratio",
    title: "The Pour-Over Ratio That Never Fails",
    excerpt: "One number, a pair of scales and a slow kettle: how to brew a clean, sweet cup at home.",
    category: "Brewing",
    date: "2026-10-28",
    readMinutes: 4,
    image: "/images/journal/pour-over.jpg",
    imageAlt: "Hot water being poured over coffee grounds in a paper filter",
    body: [
      { p: "Great filter coffee starts with a ratio, not a gadget. Our starting point is 1 part coffee to 16 parts water by weight: 20 grams of coffee to 320 grams of water. It is sweet, balanced and forgiving." },
      { h: "Weigh everything" },
      { p: "Scoops lie. Beans differ in density, roasts differ in size, and a heaped spoon is different every morning. A simple kitchen scale removes the guesswork and makes your best cup repeatable." },
      { h: "Pour slowly, in stages" },
      { p: "Start with a bloom: pour twice the weight of the coffee in water, wait thirty seconds and watch the bed rise and release gas. Then pour in slow circles, keeping the water level steady, until you reach your target weight. The whole brew should finish in about three minutes." },
      { h: "Adjust one thing at a time" },
      { p: "Sour and sharp? Grind a little finer or use hotter water. Bitter and dry? Go coarser. Change a single variable per brew and taste the difference. That is how a ratio becomes your ratio." },
    ],
  },
  {
    slug: "slow-mornings-and-warm-cups",
    title: "In Praise of the Slow Morning",
    excerpt: "Why the first ten minutes of the day, a good cup and a good book might be the best routine you have.",
    category: "Culture",
    date: "2026-10-14",
    readMinutes: 3,
    image: "/images/journal/slow-morning.jpg",
    imageAlt: "A latte and glasses resting on an open book",
    body: [
      { p: "Coffee is, for many of us, the first small decision of the day. It can be rushed and swallowed on the way out the door, or it can be a ritual that tells the rest of the day to slow down." },
      { h: "Make it a place, not a task" },
      { p: "A favourite cup, a particular chair, a window. Rituals work because they are specific. Pick the cup that feels good in your hands and let it become the signal that the day has begun." },
      { h: "Ten minutes is enough" },
      { p: "You do not need a long morning, only an unhurried one. Ten minutes with a warm drink and no screen can be enough to feel like you chose the start of your day instead of having it chosen for you." },
    ],
  },
  {
    slug: "from-the-farm-to-your-cup",
    title: "From the Farm to Your Cup",
    excerpt: "A short guide to where coffee comes from, and why the story behind a bean is part of its flavour.",
    category: "Origin",
    date: "2026-09-30",
    readMinutes: 5,
    image: "/images/journal/from-the-farm.jpg",
    imageAlt: "Coffee plants with white blossoms on a hillside",
    body: [
      { p: "Every coffee begins as a cherry. It grows on a shrub, mostly in the high, warm regions around the equator, and ripens slowly over months. Altitude, soil and rain all leave a mark in the cup." },
      { h: "Harvest and processing" },
      { p: "Ripe cherries are picked, then processed to remove the fruit around the seed. Washed coffees tend to taste clean and bright; natural coffees, dried inside the fruit, can be fruity and wine-like. Neither is better, they are simply different." },
      { h: "Why origin matters" },
      { p: "Single-origin coffees let you taste a place. Blends let us build balance and consistency. We love both, and we will always tell you which is in your cup." },
    ],
  },
  {
    slug: "roast-day-at-the-roastery",
    title: "What Actually Happens on Roast Day",
    excerpt: "Heat, time and a lot of listening: a look at how green coffee becomes the beans you brew.",
    category: "Origin",
    date: "2026-09-12",
    readMinutes: 4,
    image: "/images/journal/roast-day.jpg",
    imageAlt: "A scoop stirring freshly roasted coffee beans",
    body: [
      { p: "Roasting is cooking, and like any cooking it is about control. Green coffee goes into a hot drum, slowly changes colour from grassy green to yellow to brown, and then, at a certain point, cracks audibly, like popcorn." },
      { h: "The first crack" },
      { p: "That first crack marks the moment sugars begin to caramelise and the coffee becomes drinkable. What the roaster does in the minutes after decides whether a bean tastes bright and fruity or deep and chocolatey." },
      { h: "Rest before you brew" },
      { p: "Freshly roasted coffee is still releasing gas. Most beans taste best after a few days of rest, which is why good roasters tell you the roast date." },
    ],
  },
  {
    slug: "a-beginners-guide-to-latte-art",
    title: "A Beginner's Guide to Latte Art",
    excerpt: "The milk is the secret. Learn what good microfoam feels like, and why the pour matters less than you think.",
    category: "Recipes",
    date: "2026-08-25",
    readMinutes: 5,
    image: "/images/journal/latte-art.jpg",
    imageAlt: "A barista pouring milk into a cup to make latte art",
    body: [
      { p: "Latte art looks like a trick of the wrist, but it is mostly about milk. If your milk has the right texture, almost any pour will make a pattern." },
      { h: "Texture first" },
      { p: "Aim for milk that looks like wet paint: glossy, smooth and without visible bubbles. Introduce a little air at the start, then submerge the steam wand to spin the milk into a silky whirlpool." },
      { h: "Pour close, then lift" },
      { p: "Hold the cup tilted and pour with the spout low to the surface so the milk dives under the crema. When the cup is about half full, bring the jug close and the white will appear on top. Wiggle for a tulip, or drag through for a heart." },
    ],
  },
  {
    slug: "the-perfect-iced-coffee-at-home",
    title: "The Perfect Iced Coffee at Home",
    excerpt: "Do not just chill your coffee. Brew it stronger, pour it over big ice and finish it with cold milk.",
    category: "Recipes",
    date: "2026-08-08",
    readMinutes: 3,
    image: "/images/journal/iced-summer.jpg",
    imageAlt: "A tall glass of iced coffee with milk",
    body: [
      { p: "The most common iced coffee mistake is pouring hot coffee over ice and ending up with a watery, flat drink. Ice dilutes. The trick is to plan for it." },
      { h: "Brew it stronger" },
      { p: "Make your coffee about one and a half times stronger than usual, using espresso, a moka pot or a concentrated pour-over. By the time the ice has melted a little, it will taste right." },
      { h: "Use big, clear ice" },
      { p: "Large cubes melt slowly. Fill the glass generously, pour the coffee over, and finish with cold milk poured slowly so it swirls. Add a drizzle of vanilla or caramel if you like. Drink while it is still cold." },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const formatDate = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
