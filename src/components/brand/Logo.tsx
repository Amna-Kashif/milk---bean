import Image from "next/image";

type Tone = "light" | "dark"; // "light" = for light backgrounds (espresso ink), "dark" = for dark backgrounds (milk ink)

/** The round MILK & BEAN badge (public/brand/mb-badge.png). */
export function LogoBadge({ className = "h-14 w-14", priority = false }: { className?: string; priority?: boolean }) {
  return <Image src="/brand/mb-badge.png" alt="" width={320} height={320} priority={priority} className={`shrink-0 rounded-full ${className}`} />;
}

/** Badge plus a refined wordmark. The badge itself carries the full name, so the wordmark is hidden on very small screens. */
export default function Logo({
  tone = "light",
  tagline = false,
  size = "md",
  className = "",
  priority = false,
}: {
  tone?: Tone;
  tagline?: boolean;
  size?: "md" | "lg";
  className?: string;
  priority?: boolean;
}) {
  const ink = tone === "light" ? "text-espresso" : "text-milk";
  const amp = tone === "light" ? "text-caramel" : "text-latte";
  void ink; void amp; void tagline;
  // The badge already carries the full name and tagline, so it is shown on its own, large enough to read.
  const badge = size === "lg" ? "h-32 w-32 sm:h-40 sm:w-40" : "h-14 w-14 sm:h-16 sm:w-16 lg:h-[4.5rem] lg:w-[4.5rem]";
  return (
    <span className={`inline-flex items-center ${className}`}>
      <LogoBadge className={`${badge} ${tone === "dark" ? "ring-1 ring-latte/40" : "shadow-[0_6px_18px_-8px_rgba(56,36,25,0.45)]"}`} priority={priority} />
      <span className="sr-only">MILK &amp; BEAN</span>
    </span>
  );
}
