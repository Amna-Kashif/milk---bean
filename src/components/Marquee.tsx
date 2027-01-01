const words = ["Freshly Selected Beans", "Premium Ingredients", "Crafted With Care", "Poured By Hand", "A Little Milk", "A Lot Of Magic"];

function Bean() {
  return (
    <svg width="14" height="20" viewBox="0 0 20 30" aria-hidden className="mx-8 shrink-0 text-caramel sm:mx-12">
      <ellipse cx="10" cy="15" rx="8" ry="13" fill="currentColor" />
      <path d="M10 3c-4 6 4 9 0 24" stroke="#FAF7F0" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Slow, seamless ticker of brand promises. Pauses on hover and for reduced-motion users (see globals.css). */
export default function Marquee() {
  const row = (
    <ul className="flex shrink-0 items-center" aria-hidden>
      {words.map((w) => (
        <li key={w} className="flex items-center whitespace-nowrap">
          <span className="font-serif text-2xl italic text-espresso sm:text-3xl">{w}</span>
          <Bean />
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="What we stand for" className="overflow-hidden border-y border-latte/50 bg-oat/70 py-6 sm:py-8">
      <p className="sr-only">{words.join(", ")}</p>
      <div className="marquee flex w-max">
        {row}
        {row}
      </div>
    </section>
  );
}
