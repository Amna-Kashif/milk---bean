"use client";
import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Staggered word-by-word heading reveal. */
export function TextReveal({ text, className, as: Tag = "h2", delay = 0 }: { text: string; className?: string; as?: "h1" | "h2" | "h3" | "p"; delay?: number }) {
  const words = text.split(" ");
  const MotionTag = motion[Tag];
  return (
    <MotionTag className={className} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom" aria-hidden>
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "110%" }, show: { y: 0 } }}
            transition={{ duration: 0.9, delay: delay + i * 0.07, ease }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

/** Image that reveals with a soft clip-path wipe and (optionally) drifts with scroll. */
export function RevealImage({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
  parallax = 0,
  rounded = "rounded-[1.5rem]",
  objectPosition,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  parallax?: number;
  rounded?: string;
  objectPosition?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`]);
  const scale = parallax ? 1 + parallax / 50 : 1;

  return (
    <motion.div
      ref={ref}
      initial={{ clipPath: "inset(12% 8% 12% 8% round 2rem)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 0rem)", opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1.2, ease }}
      className={`relative overflow-hidden bg-oat ${rounded} ${className}`}
    >
      <motion.div className="absolute inset-0" style={parallax ? { y, scale } : undefined}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" style={{ objectPosition }} />
      </motion.div>
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  center = false,
  as = "h2",
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
  center?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Reveal>
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-caramel">{eyebrow}</p>
      </Reveal>
      <TextReveal as={as} text={title} className="font-serif text-4xl leading-[1.1] text-espresso sm:text-5xl lg:text-6xl" />
      {children && (
        <Reveal delay={0.15}>
          <p className="mt-5 text-lg leading-relaxed text-ink/70">{children}</p>
        </Reveal>
      )}
    </div>
  );
}
