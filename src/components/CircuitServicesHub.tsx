"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";

interface BeamNode {
  id: string;
  ar: string;
  en: string;
  dot: string;
  beamEnd: string;
  duration: number;
  delay: number;
}

const LEFT_NODES: BeamNode[] = [
  {
    id: "web",
    ar: "تطوير المواقع",
    en: "Web Development",
    dot: "#94a3b8",
    beamEnd: "#cbd5e1",
    duration: 3.6,
    delay: 0.2,
  },
  {
    id: "mobile",
    ar: "تطبيقات الموبايل",
    en: "Mobile Apps",
    dot: "#64748b",
    beamEnd: "#e2e8f0",
    duration: 4.0,
    delay: 1.4,
  },
  {
    id: "marketing",
    ar: "التسويق الرقمي",
    en: "Digital Marketing",
    dot: "#38bdf8",
    beamEnd: "#38bdf8",
    duration: 3.3,
    delay: 2.5,
  },
  {
    id: "design",
    ar: "خدمات التصميم",
    en: "UI/UX Design",
    dot: "#fbbf24",
    beamEnd: "#fbbf24",
    duration: 3.1,
    delay: 0.8,
  },
  {
    id: "cloud",
    ar: "خدمات السحابة",
    en: "Cloud Services",
    dot: "#22d3ee",
    beamEnd: "#22d3ee",
    duration: 2.9,
    delay: 1.9,
  },
  {
    id: "consulting",
    ar: "استشارات تقنية",
    en: "Tech Consulting",
    dot: "#94a3b8",
    beamEnd: "#f1f5f9",
    duration: 3.8,
    delay: 0.5,
  },
];

const RIGHT_NODES: BeamNode[] = [
  {
    id: "speed",
    ar: "سرعة التسليم",
    en: "Fast Delivery",
    dot: "#94a3b8",
    beamEnd: "#cbd5e1",
    duration: 3.3,
    delay: 0.6,
  },
  {
    id: "clean",
    ar: "كود نظيف وأداء عالٍ",
    en: "Clean Code & High Speed",
    dot: "#38bdf8",
    beamEnd: "#38bdf8",
    duration: 3.7,
    delay: 1.8,
  },
  {
    id: "support",
    ar: "دعم تقني مستمر 24/7",
    en: "24/7 Technical Support",
    dot: "#fbbf24",
    beamEnd: "#fbbf24",
    duration: 3.0,
    delay: 1.1,
  },
];

// Desktop coordinate geometry (viewBox 1000 x 430)
const D_LEFT_Y = [46, 114, 182, 250, 318, 386];
const D_LEFT_PIN_Y = [192, 206, 220, 234, 248, 262];
const D_RIGHT_Y = [118, 224, 330];
const D_RIGHT_PIN_Y = [202, 227, 252];

function desktopLeftPath(i: number) {
  const x1 = 212;
  const y1 = D_LEFT_Y[i];
  const x2 = 420;
  const y2 = D_LEFT_PIN_Y[i];
  return `M ${x1} ${y1} C 310 ${y1}, 335 ${y2}, ${x2} ${y2}`;
}

function desktopRightPath(i: number) {
  const x1 = 580;
  const y1 = D_RIGHT_PIN_Y[i];
  const x2 = 760;
  const y2 = D_RIGHT_Y[i];
  return `M ${x1} ${y1} C 655 ${y1}, 680 ${y2}, ${x2} ${y2}`;
}

// Mobile coordinate geometry (viewBox 360 x 720) — matches side-bundled S-curves exactly
const M_TOP_Y = [22, 70, 118, 166, 214, 262];
const M_HEX_R_Y = [374, 390, 406, 422, 438, 454];
const M_HEX_L_Y = [390, 414, 438];
const M_BOT_Y = [582, 634, 686];

function mobileTopToHexPath(i: number) {
  const y1 = M_TOP_Y[i];
  const pinY = M_HEX_R_Y[i];
  const spineX = 348 - i * 4.5;
  return `M 256 ${y1} C ${spineX} ${y1}, ${spineX} ${pinY}, 248 ${pinY}`;
}

function mobileHexToBotPath(i: number) {
  const pinY = M_HEX_L_Y[i];
  const y2 = M_BOT_Y[i];
  const spineX = 16 + i * 7;
  return `M 112 ${pinY} C ${spineX} ${pinY}, ${spineX} ${y2}, 104 ${y2}`;
}

function IsometricHexCore({
  idPrefix,
  className = "w-full h-full",
}: {
  idPrefix: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 180 206" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${idPrefix}-hex-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-hex-border`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#cbd5e1" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-cube-top`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f1f5f9" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-cube-left`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#64748b" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#1e293b" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-cube-right`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#475569" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0.98" />
        </linearGradient>
      </defs>

      {/* Outer Frosted Hexagon */}
      <polygon
        points="90,6 170,52 170,154 90,200 10,154 10,52"
        fill={`url(#${idPrefix}-hex-bg)`}
        stroke={`url(#${idPrefix}-hex-border)`}
        strokeWidth="1.6"
      />

      {/* Animated 3D Isometric Cross (+) of 5 Sculpted Titanium Cubes */}
      <g transform="translate(90, 104)">
        {/* Top Cube — floats vertically */}
        <motion.g
          animate={{ y: [-34, -40, -34] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <polygon points="0,-20 22,-8 0,4 -22,-8" fill={`url(#${idPrefix}-cube-top)`} stroke="#e2e8f0" strokeOpacity="0.45" strokeWidth="0.8" />
          <polygon points="-22,-8 0,4 0,28 -22,16" fill={`url(#${idPrefix}-cube-left)`} stroke="#94a3b8" strokeOpacity="0.25" strokeWidth="0.8" />
          <polygon points="22,-8 0,4 0,28 22,16" fill={`url(#${idPrefix}-cube-right)`} stroke="#94a3b8" strokeOpacity="0.25" strokeWidth="0.8" />
        </motion.g>

        {/* Left Cube — breathes outward along left isometric axis */}
        <motion.g
          animate={{ x: [-30, -35, -30], y: [-4, -1, -4] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        >
          <polygon points="0,-18 20,-7 0,4 -20,-7" fill={`url(#${idPrefix}-cube-top)`} stroke="#e2e8f0" strokeOpacity="0.4" strokeWidth="0.8" />
          <polygon points="-20,-7 0,4 0,26 -20,15" fill={`url(#${idPrefix}-cube-left)`} stroke="#94a3b8" strokeOpacity="0.22" strokeWidth="0.8" />
          <polygon points="20,-7 0,4 0,26 20,15" fill={`url(#${idPrefix}-cube-right)`} stroke="#94a3b8" strokeOpacity="0.22" strokeWidth="0.8" />
        </motion.g>

        {/* Right Cube — breathes outward along right isometric axis */}
        <motion.g
          animate={{ x: [30, 35, 30], y: [-4, -1, -4] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        >
          <polygon points="0,-18 20,-7 0,4 -20,-7" fill={`url(#${idPrefix}-cube-top)`} stroke="#e2e8f0" strokeOpacity="0.4" strokeWidth="0.8" />
          <polygon points="-20,-7 0,4 0,26 -20,15" fill={`url(#${idPrefix}-cube-left)`} stroke="#94a3b8" strokeOpacity="0.22" strokeWidth="0.8" />
          <polygon points="20,-7 0,4 0,26 20,15" fill={`url(#${idPrefix}-cube-right)`} stroke="#94a3b8" strokeOpacity="0.22" strokeWidth="0.8" />
        </motion.g>

        {/* Bottom Cube — gentle downward pulse */}
        <motion.g
          animate={{ y: [30, 35, 30] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
        >
          <polygon points="0,-16 18,-6 0,4 -18,-6" fill={`url(#${idPrefix}-cube-top)`} opacity="0.82" stroke="#e2e8f0" strokeOpacity="0.32" strokeWidth="0.8" />
          <polygon points="-18,-6 0,4 0,24 -18,14" fill={`url(#${idPrefix}-cube-left)`} opacity="0.92" stroke="#94a3b8" strokeOpacity="0.2" strokeWidth="0.8" />
          <polygon points="18,-6 0,4 0,24 18,14" fill={`url(#${idPrefix}-cube-right)`} opacity="0.92" stroke="#94a3b8" strokeOpacity="0.2" strokeWidth="0.8" />
        </motion.g>

        {/* Center Highlight Cube — subtle floating core */}
        <motion.g
          animate={{ y: [5, 1, 5] }}
          transition={{ duration: 3.0, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
        >
          <polygon points="0,-20 22,-8 0,4 -22,-8" fill={`url(#${idPrefix}-cube-top)`} stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1" />
          <polygon points="-22,-8 0,4 0,28 -22,16" fill={`url(#${idPrefix}-cube-left)`} stroke="#cbd5e1" strokeOpacity="0.35" strokeWidth="0.9" />
          <polygon points="22,-8 0,4 0,28 22,16" fill={`url(#${idPrefix}-cube-right)`} stroke="#cbd5e1" strokeOpacity="0.35" strokeWidth="0.9" />
        </motion.g>
      </g>
    </svg>
  );
}

export function CircuitServicesHub({ lang }: { lang: "ar" | "en" }) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="relative overflow-hidden rounded-[32px] border border-slate-200/80 bg-gradient-to-br from-slate-100/90 via-white/95 to-slate-100/80 p-4 sm:p-8 lg:p-10 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.1)] dark:border-white/[0.08] dark:bg-gradient-to-br dark:from-[#0c111d] dark:via-[#070b13] dark:to-[#0f172a]/90 dark:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)]">
      {/* Subtle Ambient Titanium Mist */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-slate-400/15 dark:bg-slate-300/[0.06] blur-3xl"
      />

      {/* Top Centered Dual Action Pills */}
      <div className="relative z-20 flex flex-wrap items-center justify-center gap-3 mb-6 md:mb-2">
        <a
          href="#contact-studio"
          className="inline-flex items-center justify-center rounded-full bg-slate-900 px-7 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-[0_0_28px_-4px_rgba(15,23,42,0.4)] transition-all hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-gradient-to-r dark:from-slate-100 dark:to-slate-300 dark:text-slate-950 dark:shadow-[0_0_30px_-4px_rgba(226,232,240,0.35)] dark:hover:from-white dark:hover:to-slate-200"
        >
          {lang === "ar" ? "طلب عرض سعر" : "Request a Quote"}
        </a>

        <a
          href="#featured-works"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300/90 bg-white/80 px-6 py-2.5 text-xs sm:text-sm font-bold text-slate-800 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-slate-400 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-white/30 dark:hover:bg-white/[0.08]"
        >
          <Lightbulb className="h-4 w-4 text-theme-accent" />
          <span>{lang === "ar" ? "أعمالنا" : "Our Works"}</span>
        </a>
      </div>

      {/* DESKTOP & TABLET FULL HORIZONTAL LASER CIRCUIT DIAGRAM (>= 768px) */}
      <div className="hidden md:block relative z-10 mx-auto max-w-[1000px]" dir="ltr">
        <div className="relative w-full h-[430px]">
          <svg
            viewBox="0 0 1000 430"
            className="absolute inset-0 h-full w-full overflow-visible pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <filter id="circuit-laser-bloom" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2.6" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Left 6 Curved Paths + Laser Comets */}
            {LEFT_NODES.map((node, i) => {
              const d = desktopLeftPath(i);
              const isHot = hovered === node.id;
              return (
                <g key={node.id}>
                  <path
                    d={d}
                    fill="none"
                    className="stroke-slate-300 dark:stroke-white/[0.11] transition-all duration-300"
                    strokeWidth={isHot ? 1.8 : 1.1}
                  />
                  <motion.path
                    d={d}
                    fill="none"
                    stroke={node.beamEnd}
                    strokeWidth={isHot ? 2.8 : 2.1}
                    strokeLinecap="round"
                    filter="url(#circuit-laser-bloom)"
                    strokeDasharray="48 340"
                    initial={{ strokeDashoffset: 388 }}
                    animate={{ strokeDashoffset: -388 }}
                    transition={{
                      duration: node.duration,
                      repeat: Infinity,
                      ease: "linear",
                      delay: node.delay,
                    }}
                  />
                  <rect
                    x={414}
                    y={D_LEFT_PIN_Y[i] - 3}
                    width={10}
                    height={6}
                    rx={2}
                    className="fill-slate-400/70 dark:fill-slate-500/50"
                  />
                </g>
              );
            })}

            {/* Right 3 Curved Paths + Laser Comets */}
            {RIGHT_NODES.map((node, i) => {
              const d = desktopRightPath(i);
              const isHot = hovered === node.id;
              return (
                <g key={node.id}>
                  <path
                    d={d}
                    fill="none"
                    className="stroke-slate-300 dark:stroke-white/[0.11] transition-all duration-300"
                    strokeWidth={isHot ? 1.8 : 1.1}
                  />
                  <motion.path
                    d={d}
                    fill="none"
                    stroke={node.beamEnd}
                    strokeWidth={isHot ? 2.8 : 2.1}
                    strokeLinecap="round"
                    filter="url(#circuit-laser-bloom)"
                    strokeDasharray="48 340"
                    initial={{ strokeDashoffset: 388 }}
                    animate={{ strokeDashoffset: -388 }}
                    transition={{
                      duration: node.duration,
                      repeat: Infinity,
                      ease: "linear",
                      delay: node.delay,
                    }}
                  />
                  <rect
                    x={576}
                    y={D_RIGHT_PIN_Y[i] - 3}
                    width={10}
                    height={6}
                    rx={2}
                    className="fill-slate-400/70 dark:fill-slate-500/50"
                  />
                </g>
              );
            })}
          </svg>

          {/* Left 6 Service Bars */}
          {LEFT_NODES.map((node, i) => {
            const isHot = hovered === node.id;
            return (
              <div
                key={node.id}
                onMouseEnter={() => setHovered(node.id)}
                onMouseLeave={() => setHovered(null)}
                style={{ top: D_LEFT_Y[i] - 20 }}
                className={`absolute left-0 w-[212px] h-[40px] rounded-xl border px-4 flex items-center justify-between transition-all duration-300 cursor-default ${
                  isHot
                    ? "border-slate-400 bg-white shadow-md dark:border-white/30 dark:bg-white/[0.1]"
                    : "border-slate-200/90 bg-white/85 dark:border-white/[0.08] dark:bg-[#0d1424]/90"
                }`}
              >
                <span className="flex-1 text-center text-xs sm:text-[13px] font-bold text-slate-800 dark:text-slate-100">
                  {lang === "ar" ? node.ar : node.en}
                </span>
                <span
                  className="h-2 w-2 rounded-full shrink-0 shadow-[0_0_8px_currentColor]"
                  style={{ backgroundColor: node.dot, color: node.dot }}
                />
              </div>
            );
          })}

          {/* Center 3D Hexagon Core */}
          <div className="absolute left-1/2 top-[227px] -translate-x-1/2 -translate-y-1/2 w-[166px] h-[190px]">
            <IsometricHexCore idPrefix="desk" />
          </div>

          {/* Right 3 Guarantee Bars */}
          {RIGHT_NODES.map((node, i) => {
            const isHot = hovered === node.id;
            return (
              <div
                key={node.id}
                onMouseEnter={() => setHovered(node.id)}
                onMouseLeave={() => setHovered(null)}
                style={{ top: D_RIGHT_Y[i] - 22 }}
                className={`absolute right-0 w-[240px] h-[44px] rounded-xl border px-4 flex items-center justify-between transition-all duration-300 cursor-default ${
                  isHot
                    ? "border-slate-400 bg-white shadow-md dark:border-white/30 dark:bg-white/[0.1]"
                    : "border-slate-200/90 bg-white/85 dark:border-white/[0.08] dark:bg-[#0d1424]/90"
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full shrink-0 shadow-[0_0_8px_currentColor]"
                  style={{ backgroundColor: node.dot, color: node.dot }}
                />
                <span className="flex-1 text-center text-xs sm:text-[13px] font-bold text-slate-800 dark:text-slate-100">
                  {lang === "ar" ? node.ar : node.en}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* MOBILE EXACT SIDE-BUNDLED S-CURVE CIRCUIT DIAGRAM (< 768px) */}
      <div className="md:hidden relative z-10 mx-auto w-full max-w-[360px]" dir="ltr">
        <div className="relative w-full h-[720px]">
          <svg
            viewBox="0 0 360 720"
            className="absolute inset-0 h-full w-full overflow-visible pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <filter id="mobile-circuit-bloom" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Right-Side Bundled S-Curves: Top 6 Services -> Right Pins of Center Hexagon */}
            {LEFT_NODES.map((node, i) => {
              const d = mobileTopToHexPath(i);
              return (
                <g key={node.id}>
                  <path
                    d={d}
                    fill="none"
                    className="stroke-slate-300 dark:stroke-white/[0.12]"
                    strokeWidth="1.15"
                  />
                  <motion.path
                    d={d}
                    fill="none"
                    stroke={node.beamEnd}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    filter="url(#mobile-circuit-bloom)"
                    strokeDasharray="42 420"
                    initial={{ strokeDashoffset: 462 }}
                    animate={{ strokeDashoffset: -462 }}
                    transition={{
                      duration: node.duration,
                      repeat: Infinity,
                      ease: "linear",
                      delay: node.delay,
                    }}
                  />
                  {/* Hexagon Right Pin */}
                  <rect
                    x={244}
                    y={M_HEX_R_Y[i] - 3}
                    width={9}
                    height={6}
                    rx={2}
                    className="fill-slate-400/75 dark:fill-slate-400/50"
                  />
                </g>
              );
            })}

            {/* Left-Side Bundled S-Curves: Left Pins of Center Hexagon -> Bottom 3 Guarantees */}
            {RIGHT_NODES.map((node, i) => {
              const d = mobileHexToBotPath(i);
              return (
                <g key={node.id}>
                  <path
                    d={d}
                    fill="none"
                    className="stroke-slate-300 dark:stroke-white/[0.12]"
                    strokeWidth="1.15"
                  />
                  <motion.path
                    d={d}
                    fill="none"
                    stroke={node.beamEnd}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    filter="url(#mobile-circuit-bloom)"
                    strokeDasharray="42 360"
                    initial={{ strokeDashoffset: 402 }}
                    animate={{ strokeDashoffset: -402 }}
                    transition={{
                      duration: node.duration,
                      repeat: Infinity,
                      ease: "linear",
                      delay: node.delay,
                    }}
                  />
                  {/* Hexagon Left Pin */}
                  <rect
                    x={107}
                    y={M_HEX_L_Y[i] - 3}
                    width={9}
                    height={6}
                    rx={2}
                    className="fill-slate-400/75 dark:fill-slate-400/50"
                  />
                </g>
              );
            })}
          </svg>

          {/* Top 6 Service Bars (Left-aligned, right connector dot) */}
          {LEFT_NODES.map((node, i) => (
            <div
              key={node.id}
              style={{ top: M_TOP_Y[i] - 18 }}
              className="absolute left-0 w-[256px] h-[36px] rounded-xl border border-slate-200/90 bg-white/90 px-3.5 flex items-center justify-between shadow-sm backdrop-blur-md dark:border-white/[0.09] dark:bg-[#0d1424]/90"
            >
              <span className="flex-1 text-center text-xs font-bold text-slate-800 dark:text-slate-100">
                {lang === "ar" ? node.ar : node.en}
              </span>
              <span
                className="h-2 w-2 rounded-full shrink-0 shadow-[0_0_8px_currentColor]"
                style={{ backgroundColor: node.dot, color: node.dot }}
              />
            </div>
          ))}

          {/* Center Animated 3D Hexagon Cube Core */}
          <div className="absolute left-1/2 top-[414px] -translate-x-1/2 -translate-y-1/2 w-[144px] h-[164px]">
            <IsometricHexCore idPrefix="mob" />
          </div>

          {/* Bottom 3 Guarantee Bars (Right-aligned, left connector dot) */}
          {RIGHT_NODES.map((node, i) => (
            <div
              key={node.id}
              style={{ top: M_BOT_Y[i] - 19 }}
              className="absolute right-0 w-[256px] h-[38px] rounded-xl border border-slate-200/90 bg-white/90 px-3.5 flex items-center justify-between shadow-sm backdrop-blur-md dark:border-white/[0.09] dark:bg-[#0d1424]/90"
            >
              <span
                className="h-2 w-2 rounded-full shrink-0 shadow-[0_0_8px_currentColor]"
                style={{ backgroundColor: node.dot, color: node.dot }}
              />
              <span className="flex-1 text-center text-xs font-bold text-slate-800 dark:text-slate-100">
                {lang === "ar" ? node.ar : node.en}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
