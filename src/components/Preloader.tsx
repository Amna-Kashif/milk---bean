"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

/** Brand preloader: the MILK & BEAN badge settles in, then the curtain lifts. Shown once per session. */
export default function Preloader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("mb-preloaded") === "1";
      sessionStorage.setItem("mb-preloaded", "1");
    } catch {
      /* ignore */
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setShow(false), seen || reduced ? 0 : 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div aria-hidden className="fixed inset-0 z-[300] grid place-items-center bg-cream" exit={{ y: "-100%" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
          <motion.div initial={{ opacity: 0, scale: 0.86, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
            <Image src="/brand/mb-badge.png" alt="" width={240} height={240} priority className="h-44 w-44 rounded-full shadow-[0_30px_60px_-30px_rgba(56,36,25,0.5)] sm:h-56 sm:w-56" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
