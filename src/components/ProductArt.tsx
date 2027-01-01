import { useId } from "react";
import type { Category } from "@/lib/products";

export default function ProductArt({ category, liquid, label }: { category: Category; liquid: [string, string]; label: string }) {
  const id = useId().replace(/:/g, "");
  const [topC, botC] = liquid;

  if (category === "cold") {
    const glass = "M92 50h136l-12 232a16 16 0 0 1-16 15h-80a16 16 0 0 1-16-15L92 50Z";
    return (
      <svg viewBox="0 0 320 340" className="h-full w-full" role="img" aria-label={label}>
        <defs>
          <linearGradient id={`g${id}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={topC} />
            <stop offset="1" stopColor={botC} />
          </linearGradient>
          <clipPath id={`c${id}`}><path d={glass} /></clipPath>
        </defs>
        <ellipse cx="160" cy="316" rx="88" ry="9" fill="#B88756" opacity=".2" />
        <g clipPath={`url(#c${id})`}>
          <rect x="80" y="96" width="160" height="210" fill={`url(#g${id})`} />
          <rect x="108" y="108" width="44" height="44" rx="9" fill="#fff" opacity=".5" transform="rotate(-10 130 130)" />
          <rect x="164" y="132" width="46" height="46" rx="9" fill="#fff" opacity=".42" transform="rotate(9 187 155)" />
          <rect x="118" y="188" width="42" height="42" rx="9" fill="#fff" opacity=".32" transform="rotate(5 139 209)" />
        </g>
        <path d={glass} fill="#fff" fillOpacity=".1" stroke="#CDB594" strokeWidth="3" />
        <path d="M112 72l9 200" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".6" />
        <circle cx="198" cy="210" r="3" fill="#fff" fillOpacity=".8" />
        <circle cx="130" cy="250" r="2.5" fill="#fff" fillOpacity=".8" />
        <circle cx="206" cy="262" r="2.5" fill="#fff" fillOpacity=".8" />
        <rect x="190" y="6" width="9" height="170" rx="4.5" fill="#B88756" transform="rotate(13 195 90)" />
      </svg>
    );
  }

  const cup = "M84 130h152l-16 100a26 26 0 0 1-26 22h-68a26 26 0 0 1-26-22L84 130Z";
  return (
    <svg viewBox="0 0 320 340" className="h-full w-full" role="img" aria-label={label}>
      <defs>
        <clipPath id={`c${id}`}><ellipse cx="160" cy="130" rx="76" ry="16" /></clipPath>
      </defs>
      <ellipse cx="160" cy="300" rx="112" ry="12" fill="#B88756" opacity=".22" />
      <ellipse cx="160" cy="282" rx="104" ry="14" fill="#FFFDF8" stroke="#E4D3B8" strokeWidth="2" />
      <path d="M236 150q42 -2 40 30t-44 34" fill="none" stroke="#FFFDF8" strokeWidth="14" strokeLinecap="round" />
      <path d="M236 150q42 -2 40 30t-44 34" fill="none" stroke="#E4D3B8" strokeWidth="2" strokeLinecap="round" transform="translate(0 7)" />
      <path d={cup} fill="#FFFDF8" stroke="#E4D3B8" strokeWidth="2" />
      <ellipse cx="160" cy="130" rx="76" ry="16" fill={botC} />
      <g clipPath={`url(#c${id})`}>
        <ellipse cx="160" cy="130" rx="60" ry="12" fill={topC} />
        <path d="M160 140c-24 -6 -30 -14 -22 -20 6 -4 14 -2 22 6 8 -8 16 -10 22 -6 8 6 2 14 -22 20Z" fill="#FFFDF8" opacity=".9" />
      </g>
      <path d="M118 262c-2 -22 0 -36 4 -50" stroke="#F1E8D9" strokeWidth="6" strokeLinecap="round" fill="none" />
      {[130, 160, 190].map((x, i) => (
        <path key={x} d={`M${x} 104q-9 -14 0 -26t0 -26`} fill="none" stroke="#D9C3A5" strokeWidth="4" strokeLinecap="round" opacity={0.55 - i * 0.1} />
      ))}
    </svg>
  );
}
