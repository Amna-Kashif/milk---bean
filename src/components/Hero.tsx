"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { RevealImage } from "./Reveal";

const ease = [0.22, 1, 0.36, 1] as const;
const heading = ["Coffee", "Moments,", "Made", "Beautiful."];

const beans = [
  { top: "16%", left: "3%", size: 22, delay: 0, rot: 20, hide: false },
  { top: "74%", left: "6%", size: 16, delay: 1.2, rot: -30, hide: true },
  { top: "12%", left: "47%", size: 14, delay: 0.6, rot: 60, hide: true },
  { top: "86%", left: "44%", size: 24, delay: 1.8, rot: -10, hide: true },
  { top: "8%", left: "94%", size: 18, delay: 0.9, rot: 45, hide: false },
];

function Bean({ size, rot }: { size: number; rot: number }) {
  return (
    <svg width={size} height={size * 1.5} viewBox="0 0 20 30" style={{ rotate: `${rot}deg` }} aria-hidden>
      <ellipse cx="10" cy="15" rx="8" ry="13" fill="#79543A" />
      <path d="M10 3c-4 6 4 9 0 24" stroke="#FAF7F0" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function SpinBadge() {
  return (
    <motion.svg viewBox="0 0 120 120" className="h-28 w-28 sm:h-32 sm:w-32" animate={{ rotate: 360 }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }} aria-hidden>
      <defs><path id="circ" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" /></defs>
      <circle cx="60" cy="60" r="58" fill="#FFFDF8" />
      <text fontSize="9.5" letterSpacing="3.6" fill="#79543A" fontFamily="var(--font-inter)">
        <textPath href="#circ">A LITTLE MILK · A LOT OF MAGIC · </textPath>
      </text>
      <path d="M60 40C60 40 70 51 70 59a10 10 0 0 1-20 0C50 51 60 40 60 40Z" fill="#382419" />
    </motion.svg>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yImg = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const ySmall = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  return (
    <section ref={ref} id="home" className="relative overflow-hidden bg-gradient-to-b from-milk via-cream to-oat/70 pt-28 sm:pt-32 lg:pt-0">
      <div className="pointer-events-none absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-latte/25 blur-3xl" />
      {beans.map((b, i) => (
        <motion.div key={i} className={`pointer-events-none absolute opacity-30 ${b.hide ? "hidden lg:block" : ""}`} style={{ top: b.top, left: b.left }} animate={{ y: [0, -16, 0], rotate: [0, 10, 0] }} transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut", delay: b.delay }}>
          <Bean size={b.size} rot={b.rot} />
        </motion.div>
      ))}

      <div className="relative mx-auto grid max-w-[90rem] items-center gap-10 px-5 pb-16 sm:px-8 lg:min-h-screen lg:grid-cols-12 lg:gap-6 lg:px-12 lg:pb-12 lg:pt-28">
        <div className="lg:col-span-6 xl:col-span-6">
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="mb-6 text-xs uppercase tracking-[0.35em] text-caramel">
            Specialty coffee · Made with milk &amp; magic
          </motion.p>
          <h1 className="font-serif text-[2.9rem] leading-[1.02] text-espresso sm:text-6xl lg:text-7xl xl:text-[5.6rem]">
            {heading.map((w, i) => (
              <span key={w} className="mr-[0.22em] inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span className={`inline-block ${i === 3 ? "italic text-caramel" : ""}`} initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, delay: 0.45 + 0.13 * i, ease }}>
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.1 }} className="mt-7 max-w-md text-lg leading-relaxed text-ink/75">
            From creamy iced coffees to rich, aromatic espresso, discover your everyday coffee ritual.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.25 }} className="mt-9 flex flex-wrap gap-3 sm:gap-4">
            <Link href="/menu" className="rounded-full bg-espresso px-8 py-4 text-sm tracking-wide text-milk shadow-[0_14px_30px_-14px_rgba(56,36,25,0.6)] transition hover:-translate-y-0.5 hover:bg-mocha">
              Explore Coffee
            </Link>
            <Link href="/about" className="rounded-full border border-mocha/30 bg-milk/60 px-8 py-4 text-sm tracking-wide text-espresso transition hover:-translate-y-0.5 hover:border-caramel hover:bg-milk">
              Discover Our Story
            </Link>
          </motion.div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[34rem] lg:max-w-none xl:aspect-[5/6]">
            <motion.div style={{ y: yImg }} className="absolute inset-0 lg:left-[8%]">
              <RevealImage src="/images/hero/hero-main.jpg" alt="An iced latte with swirling milk and ice in a tall glass" sizes="(min-width: 1280px) 44vw, (min-width: 1024px) 48vw, 92vw" priority rounded="rounded-[2rem] lg:rounded-[2.5rem]" className="h-full w-full" />
            </motion.div>
            <motion.div style={{ y: ySmall }} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.1, delay: 1.1, ease }} className="absolute -bottom-6 left-0 hidden h-44 w-36 overflow-hidden rounded-[1.5rem] border-[6px] border-cream shadow-xl sm:block lg:-left-6 lg:h-56 lg:w-44">
              <Image src="/images/hero/hero-glass.jpg" alt="Iced coffee in a clear glass" fill sizes="180px" className="object-cover" />
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 1.4, ease }} className="absolute -right-1 top-6 sm:-right-3 lg:right-2">
              <SpinBadge />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
