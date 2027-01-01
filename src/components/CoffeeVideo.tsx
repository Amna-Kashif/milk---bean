"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

type Props = {
  eyebrow: string;
  title: string;
  intro: string;
  steps: string[];
  /** public path of the video, e.g. /videos/cold-coffee.mp4 */
  src: string;
  poster: string;
  /** true only when the file really exists in /public (checked on the server) */
  available: boolean;
  reverse?: boolean;
  tone?: "light" | "dark";
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function CoffeeVideo({ eyebrow, title, intro, steps, src, poster, available, reverse, tone = "light" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [near, setNear] = useState(false);
  const dark = tone === "dark";
  const showVideo = available && !failed;

  // load the file only when the section approaches the viewport; play only while visible
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el || !showVideo) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
        setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.25);
      },
      { rootMargin: "200px", threshold: [0, 0.25] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [showVideo]);

  // play only once the src is attached and the video is actually on screen (and motion is allowed)
  useEffect(() => {
    const v = ref.current;
    if (!v || !near) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (visible && !reduced) v.play().catch(() => {});
    else v.pause();
  }, [near, visible]);

  return (
    <div className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-16 ${dark ? "text-milk" : "text-espresso"}`}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1, ease }}
        className={`lg:col-span-7 ${reverse ? "lg:order-2" : ""}`}
      >
        <div ref={wrap} className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-espresso shadow-[0_40px_80px_-40px_rgba(56,36,25,0.55)] sm:aspect-video sm:rounded-[2.25rem]">
          <Image src={poster} alt="" fill sizes="(min-width: 1024px) 58vw, 92vw" className="object-cover" />
          {showVideo && (
            <video
              ref={ref}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${playing ? "opacity-100" : "opacity-0"}`}
              src={near ? src : undefined}
              muted
              loop
              playsInline
              preload="none"
              aria-label={title}
              onPlaying={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={() => setFailed(true)}
            />
          )}
          {!showVideo && (
            <span className="absolute bottom-4 left-4 rounded-full bg-milk/85 px-3 py-1 text-[11px] tracking-wide text-mocha backdrop-blur">Film coming soon</span>
          )}
        </div>
      </motion.div>

      <div className="lg:col-span-5">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mb-4 text-xs uppercase tracking-[0.3em] text-caramel">{eyebrow}</motion.p>
        <h3 className="font-serif text-4xl leading-[1.1] sm:text-5xl">{title}</h3>
        <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-latte" : "text-ink/70"}`}>{intro}</p>
        <ol className="mt-8 space-y-4">
          {steps.map((s, i) => (
            <motion.li key={s} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.7, delay: i * 0.08, ease }} className={`flex items-baseline gap-4 border-b pb-4 ${dark ? "border-mocha/60" : "border-latte/50"}`}>
              <span className="font-serif text-caramel">0{i + 1}</span>
              <span className={dark ? "text-milk" : "text-ink/85"}>{s}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
