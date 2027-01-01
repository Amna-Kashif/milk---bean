"use client";
import { motion } from "framer-motion";

/**
 * Looping illustrated previews shown until real footage is supplied.
 * Timeline: 10s loop, five 0.19-wide steps (0–.95) then a short reset.
 */
const DUR = 10;
const loop = { duration: DUR, repeat: Infinity, ease: "easeInOut" as const };
const bottom = { transformBox: "fill-box" as const, transformOrigin: "bottom" as const };
const top = { transformBox: "fill-box" as const, transformOrigin: "top" as const };
const center = { transformBox: "fill-box" as const, transformOrigin: "center" as const };

export function ColdScene() {
  const glass = "M240 60h160l-14 252a18 18 0 0 1-18 16H272a18 18 0 0 1-18-16L240 60Z";
  const cubes = [
    { x: 262, y: 210, r: -10, d: 0 },
    { x: 322, y: 196, r: 8, d: 0.035 },
    { x: 290, y: 150, r: 4, d: 0.07 },
  ];
  const drops = [
    [268, 120], [300, 170], [352, 140], [372, 220], [282, 250], [340, 262], [262, 190], [378, 110], [320, 100],
  ];
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full" role="img" aria-label="Illustrated preview of an iced coffee being made">
      <defs>
        <linearGradient id="coldBg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#FFFDF8" />
          <stop offset="1" stopColor="#E9D9C0" />
        </linearGradient>
        <linearGradient id="coldBlend" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#F6EBDA" />
          <stop offset="0.55" stopColor="#D9B88F" />
          <stop offset="1" stopColor="#A5703F" />
        </linearGradient>
        <clipPath id="coldGlass"><path d={glass} /></clipPath>
      </defs>
      <rect width="640" height="360" fill="url(#coldBg)" />
      <ellipse cx="320" cy="338" rx="130" ry="12" fill="#B88756" opacity=".18" />

      <g clipPath="url(#coldGlass)">
        {/* espresso layer */}
        <motion.rect x="230" y="200" width="180" height="130" fill="#4A2C1B" style={bottom}
          initial={{ scaleY: 0 }} animate={{ scaleY: [0, 0, 1, 1, 0] }} transition={{ ...loop, times: [0, 0.21, 0.36, 0.95, 1] }} />
        {/* milk layer */}
        <motion.rect x="230" y="110" width="180" height="90" fill="#FFFDF8" style={bottom}
          initial={{ scaleY: 0 }} animate={{ scaleY: [0, 0, 1, 1, 0] }} transition={{ ...loop, times: [0, 0.4, 0.55, 0.95, 1] }} />
        {/* swirl blend */}
        <motion.rect x="230" y="110" width="180" height="220" fill="url(#coldBlend)"
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.95, 0.95, 0] }} transition={{ ...loop, times: [0, 0.57, 0.74, 0.95, 1] }} />
        {[0, 1, 2].map((i) => (
          <motion.path key={i} d={`M232 ${150 + i * 34} q 22 -18 44 0 t 44 0 t 44 0 t 44 0`} fill="none" stroke={i === 1 ? "#FFFDF8" : "#8A5A36"} strokeWidth="5" strokeLinecap="round"
            initial={{ opacity: 0, x: 0 }} animate={{ opacity: [0, 0, 0.8, 0.8, 0], x: [0, 0, 18, -10, 0] }} transition={{ ...loop, times: [0, 0.57, 0.68, 0.95, 1] }} />
        ))}
      </g>

      {/* ice cubes */}
      {cubes.map((c, i) => (
        <motion.g key={i} initial={{ y: -320, opacity: 0 }}
          animate={{ y: [-320, -320, 0, 0, 0], opacity: [0, 1, 1, 1, 0] }}
          transition={{ ...loop, ease: "easeIn", times: [0, c.d + 0.001, c.d + 0.1, 0.95, 1] }}>
          <rect x={c.x} y={c.y} width="54" height="54" rx="9" fill="#FFFFFF" fillOpacity=".55" stroke="#BFD6DC" strokeWidth="2" transform={`rotate(${c.r} ${c.x + 27} ${c.y + 27})`} />
          <path d={`M${c.x + 10} ${c.y + 12}l14 0`} stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </motion.g>
      ))}

      {/* streams */}
      <motion.rect x="317" y="0" width="7" height="205" rx="3" fill="#4A2C1B" style={top} initial={{ scaleY: 0 }}
        animate={{ scaleY: [0, 0, 1, 1, 0, 0] }} transition={{ ...loop, times: [0, 0.2, 0.24, 0.34, 0.37, 1] }} />
      <motion.rect x="318" y="0" width="9" height="130" rx="4" fill="#FFFDF8" stroke="#E6D5BA" style={top} initial={{ scaleY: 0 }}
        animate={{ scaleY: [0, 0, 1, 1, 0, 0] }} transition={{ ...loop, times: [0, 0.39, 0.43, 0.53, 0.56, 1] }} />

      {/* glass */}
      <path d={glass} fill="#fff" fillOpacity=".12" stroke="#CDB594" strokeWidth="3" />
      <path d="M262 84l10 200" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".6" />

      {/* condensation */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ ...loop, times: [0, 0.76, 0.84, 0.95, 1] }}>
        {drops.map(([x, y], i) => (
          <g key={i}>
            <ellipse cx={x} cy={y} rx="3.2" ry="4.6" fill="#fff" fillOpacity=".75" stroke="#BFD6DC" strokeWidth=".8" />
            {i % 3 === 0 && <path d={`M${x} ${y + 5}v16`} stroke="#fff" strokeOpacity=".5" strokeWidth="1.6" strokeLinecap="round" />}
          </g>
        ))}
      </motion.g>
    </svg>
  );
}

export function HotScene() {
  const beans = [
    { x: 296, d: 0 }, { x: 318, d: 0.015 }, { x: 340, d: 0.03 }, { x: 306, d: 0.045 }, { x: 330, d: 0.06 },
  ];
  const steam = [250, 300, 350, 400];
  return (
    <svg viewBox="0 0 640 360" className="h-full w-full" role="img" aria-label="Illustrated preview of a hot latte being made">
      <defs>
        <linearGradient id="hotBg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#4A2F20" />
          <stop offset="1" stopColor="#79543A" />
        </linearGradient>
        <clipPath id="hotCup"><path d="M246 200h148l-16 92a22 22 0 0 1-22 18H284a22 22 0 0 1-22-18l-16-92Z" /></clipPath>
        <clipPath id="topCup"><circle cx="320" cy="180" r="104" /></clipPath>
      </defs>
      <rect width="640" height="360" fill="url(#hotBg)" />

      {/* side view (steps 1–4) */}
      <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0, 0, 1] }} transition={{ ...loop, times: [0, 0.75, 0.78, 0.97, 1] }}>
        {/* grinder */}
        <motion.g initial={{ x: 0 }} animate={{ x: [0, 0, -2, 2, -2, 2, 0, 0] }} transition={{ ...loop, times: [0, 0.19, 0.22, 0.26, 0.3, 0.34, 0.38, 1] }}>
          <path d="M270 30h100l-22 46h-56Z" fill="#D9C3A5" fillOpacity=".9" />
          <rect x="282" y="76" width="76" height="62" rx="10" fill="#F1E8D9" />
          <rect x="312" y="138" width="16" height="14" fill="#B88756" />
        </motion.g>
        {beans.map((b, i) => (
          <motion.ellipse key={i} cx={b.x} rx="7" ry="10" fill="#2E1B10" initial={{ cy: -20, opacity: 0 }}
            animate={{ cy: [-20, -20, 60, 60], opacity: [0, 1, 1, 0] }}
            transition={{ ...loop, times: [0, b.d + 0.001, b.d + 0.12, 0.19] }} />
        ))}
        {/* ground coffee */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.circle key={i} cx={316 + (i % 3) * 4} r="2.4" fill="#2E1B10" initial={{ cy: 152, opacity: 0 }}
            animate={{ cy: [152, 152, 200, 200], opacity: [0, 1, 0, 0] }}
            transition={{ duration: 0.7, repeat: Infinity, delay: 1.9 + i * 0.1, repeatDelay: 0.2, ease: "easeIn" }} />
        ))}

        {/* espresso stream */}
        <motion.rect x="318" y="152" width="5" height="100" rx="2" fill="#4A2C1B" style={top} initial={{ scaleY: 0 }}
          animate={{ scaleY: [0, 0, 1, 1, 0, 0] }} transition={{ ...loop, times: [0, 0.38, 0.41, 0.55, 0.58, 1] }} />

        {/* cup */}
        <ellipse cx="320" cy="322" rx="130" ry="12" fill="#2E1B10" opacity=".35" />
        <g clipPath="url(#hotCup)">
          <motion.rect x="240" y="200" width="160" height="112" fill="#4A2C1B" style={bottom} initial={{ scaleY: 0 }}
            animate={{ scaleY: [0, 0.38, 0.5, 0.5, 0] }} transition={{ ...loop, times: [0, 0.4, 0.57, 0.95, 1] }} />
          <motion.rect x="240" y="200" width="160" height="112" fill="#F4E6D0" style={bottom} initial={{ scaleY: 0 }}
            animate={{ scaleY: [0, 0, 0.82, 0.82, 0] }} transition={{ ...loop, times: [0, 0.6, 0.76, 0.95, 1] }} />
        </g>
        <path d="M246 200h148l-16 92a22 22 0 0 1-22 18H284a22 22 0 0 1-22-18l-16-92Z" fill="#fff" fillOpacity=".08" stroke="#FFFDF8" strokeWidth="4" />
        <path d="M394 218q44 0 40 34t-46 38" fill="none" stroke="#FFFDF8" strokeWidth="9" strokeLinecap="round" />

        {/* steam */}
        {steam.map((x, i) => (
          <motion.path key={x} d={`M${x - 30} 190q-12 -22 0 -42t0 -40`} fill="none" stroke="#F1E8D9" strokeWidth="5" strokeLinecap="round"
            initial={{ opacity: 0, y: 0 }} animate={{ opacity: [0, 0, 0.55, 0, 0], y: [0, 0, -22, -40, 0] }}
            transition={{ ...loop, times: [0, 0.4 + i * 0.01, 0.6 + i * 0.03, 0.76, 1] }} />
        ))}

        {/* milk pitcher */}
        <motion.g initial={{ opacity: 0, rotate: 0 }} animate={{ opacity: [0, 0, 1, 1, 0, 0], rotate: [0, 0, -28, -28, 0, 0] }}
          style={{ transformOrigin: "500px 120px" }} transition={{ ...loop, times: [0, 0.58, 0.63, 0.74, 0.77, 1] }}>
          <path d="M470 80h60l-6 64a8 8 0 0 1-8 7h-32a8 8 0 0 1-8-7Z" fill="#E7E9EC" />
          <path d="M470 80l-14 -8 14 14" fill="#E7E9EC" />
        </motion.g>
        <motion.rect x="402" y="130" width="5" height="76" rx="2" fill="#FFFDF8" initial={{ scaleY: 0, rotate: -12 }} style={top}
          animate={{ scaleY: [0, 0, 1, 1, 0, 0] }} transition={{ ...loop, times: [0, 0.62, 0.65, 0.74, 0.76, 1] }} />
      </motion.g>

      {/* top view with latte art (step 5) */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 1, 0] }} transition={{ ...loop, times: [0, 0.77, 0.8, 0.95, 1] }}>
        <circle cx="320" cy="180" r="128" fill="#FFFDF8" />
        <circle cx="320" cy="180" r="116" fill="none" stroke="#D9C3A5" strokeWidth="3" />
        <g clipPath="url(#topCup)">
          <circle cx="320" cy="180" r="104" fill="#8A5A36" />
          <motion.g initial={{ scale: 0 }} animate={{ scale: [0, 0, 1, 1, 0] }} style={center} transition={{ ...loop, times: [0, 0.8, 0.9, 0.95, 1] }}>
            <path d="M320 262C250 214 236 168 262 144c20-18 46-8 58 14 12-22 38-32 58-14 26 24 12 70-58 118Z" fill="#FFFDF8" />
            <path d="M320 236C274 202 266 174 282 160c12-10 28-4 38 10 10-14 26-20 38-10 16 14 8 42-38 76Z" fill="#8A5A36" fillOpacity=".55" />
            <path d="M320 208C298 190 296 178 304 172c8-5 14 0 16 6 2-6 8-11 16-6 8 6 6 18-16 36Z" fill="#FFFDF8" />
          </motion.g>
        </g>
        <path d="M424 150q50 0 46 34t-52 36" fill="none" stroke="#FFFDF8" strokeWidth="12" strokeLinecap="round" />
      </motion.g>
    </svg>
  );
}
