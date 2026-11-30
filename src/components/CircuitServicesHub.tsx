"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";

interface BeamNode {
  id: string;
  ar: string;
  en: string;
  dot: string;
  beamStart: string;
  beamEnd: string;
  duration: number;
  delay: number;
}

const LEFT_NODES: BeamNode[] = [
  {
    id: "web",
    ar: "تطوير المواقع",
    en: "Web Development",
    dot: "#cbd5e1",
    beamStart: "rgba(226,232,240,0)",
    beamEnd: "#f8fafc",
    duration: 3.6,
    delay: 0.2,
  },
  {
    id: "mobile",
    ar: "تطبيقات الموبايل",
    en: "Mobile Apps",
    dot: "#94a3b8",
    beamStart: "rgba(148,163,184,0)",
    beamEnd: "#e2e8f0",
    duration: 4.1,
    delay: 1.5,
  },
  {
    id: "marketing",
    ar: "التسويق الرقمي",
    en: "Digital Marketing",
    dot: "#38bdf8",
    beamStart: "rgba(56,189,248,0)",
    beamEnd: "#7dd3fc",
    duration: 3.4,
    delay: 2.6,
  },
  {
    id: "design",
    ar: "خدمات التصميم",
    en: "UI/UX Design",
    dot: "#fbbf24",
    beamStart: "rgba(251,191,36,0)",
    beamEnd: "#fde68a",
    duration: 3.1,
    delay: 0.9,
  },
  {
    id: "cloud",
    ar: "خدمات السحابة",
    en: "Cloud Services",
    dot: "#22d3ee",
    beamStart: "rgba(34,211,238,0)",
    beamEnd: "#67e8f9",
    duration: 2.9,
    delay: 1.9,
  },
  {
    id: "consulting",
    ar: "استشارات تقنية",
    en: "Tech Consulting",
    dot: "#e2e8f0",
    beamStart: "rgba(226,232,240,0)",
    beamEnd: "#ffffff",
    duration: 3.8,
    delay: 0.5,
  },
];

const RIGHT_NODES: BeamNode[] = [
  {
    id: "speed",
    ar: "سرعة التسليم",
    en: "Fast Delivery",
    dot: "#e2e8f0",
    beamStart: "rgba(226,232,240,0)",
    beamEnd: "#f8fafc",
    duration: 3.3,
    delay: 0.8,
  },
  {
    id: "clean",
    ar: "كود نظيف وأداء عالٍ",
    en: "Clean Code & High Speed",
    dot: "#38bdf8",
    beamStart: "rgba(56,189,248,0)",
    beamEnd: "#7dd3fc",
    duration: 3.7,
    delay: 2.1,
  },
  {
    id: "support",
    ar: "دعم تقني مستمر 24/7",
    en: "24/7 Technical Support",
    dot: "#fbbf24",
    beamStart: "rgba(251,191,36,0)",
    beamEnd: "#fde68a",
    duration: 3.0,
    delay: 1.3,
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

function IsometricHexCore({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 206" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ti-hex-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e293b" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#090d16" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="ti-hex-border" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.38" />
          <stop offset="50%" stopColor="#94a3b8" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0.32" />
        </linearGradient>
        <linearGradient id="ti-cube-top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#475569" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="ti-cube-left" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id="ti-cube-right" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#050811" />
        </linearGradient>
      </defs>

      {/* Outer Frosted Hexagon */}
      <polygon
        points="90,6 170,52 170,154 90,200 10,154 10,52"
        fill="url(#ti-hex-bg)"
        stroke="url(#ti-hex-border)"
        strokeWidth="1.6"
      />

      {/* Inner Isometric 3D Cross (+) of 5 Metallic Titanium Cubes */}
      <g transform="translate(90, 104)">
        {/* Top Cube */}
        <g transform="translate(0, -34)">
          <polygon points="0,-20 22,-8 0,4 -22,-8" fill="url(#ti-cube-top)" stroke="#94a3b8" strokeOpacity="0.28" strokeWidth="0.8" />
          <polygon points="-22,-8 0,4 0,28 -22,16" fill="url(#ti-cube-left)" stroke="#94a3b8" strokeOpacity="0.18" strokeWidth="0.8" />
          <polygon points="22,-8 0,4 0,28 22,16" fill="url(#ti-cube-right)" stroke="#94a3b8" strokeOpacity="0.18" strokeWidth="0.8" />
        </g>

        {/* Left Cube */}
        <g transform="translate(-30, -4)">
          <polygon points="0,-18 20,-7 0,4 -20,-7" fill="url(#ti-cube-top)" stroke="#94a3b8" strokeOpacity="0.25" strokeWidth="0.8" />
          <polygon points="-20,-7 0,4 0,26 -20,15" fill="url(#ti-cube-left)" stroke="#94a3b8" strokeOpacity="0.16" strokeWidth="0.8" />
          <polygon points="20,-7 0,4 0,26 20,15" fill="url(#ti-cube-right)" stroke="#94a3b8" strokeOpacity="0.16" strokeWidth="0.8" />
        </g>

        {/* Right Cube */}
        <g transform="translate(30, -4)">
          <polygon points="0,-18 20,-7 0,4 -20,-7" fill="url(#ti-cube-top)" stroke="#94a3b8" strokeOpacity="0.25" strokeWidth="0.8" />
          <polygon points="-20,-7 0,4 0,26 -20,15" fill="url(#ti-cube-left)" stroke="#94a3b8" strokeOpacity="0.16" strokeWidth="0.8" />
          <polygon points="20,-7 0,4 0,26 20,15" fill="url(#ti-cube-right)" stroke="#94a3b8" strokeOpacity="0.16" strokeWidth="0.8" />
        </g>

        {/* Center Highlight Cube */}
        <g transform="translate(0, 6)">
          <polygon points="0,-20 22,-8 0,4 -22,-8" fill="url(#ti-cube-top)" stroke="#e2e8f0" strokeOpacity="0.45" strokeWidth="1" />
          <polygon points="-22,-8 0,4 0,28 -22,16" fill="url(#ti-cube-left)" stroke="#cbd5e1" strokeOpacity="0.24" strokeWidth="0.9" />
          <polygon points="22,-8 0,4 0,28 22,16" fill="url(#ti-cube-right)" stroke="#cbd5e1" strokeOpacity="0.24" strokeWidth="0.9" />
        </g>

        {/* Bottom Cube */}
        <g transform="translate(0, 32)">
          <polygon points="0,-16 18,-6 0,4 -18,-6" fill="url(#ti-cube-top)" opacity="0.75" stroke="#94a3b8" strokeOpacity="0.22" strokeWidth="0.8" />
          <polygon points="-18,-6 0,4 0,24 -18,14" fill="url(#ti-cube-left)" opacity="0.9" stroke="#94a3b8" strokeOpacity="0.15" strokeWidth="0.8" />
          <polygon points="18,-6 0,4 0,24 18,14" fill="url(#ti-cube-right)" opacity="0.9" stroke="#94a3b8" strokeOpacity="0.15" strokeWidth="0.8" />
        </g>
      </g>
    </svg>
  );
}

export function CircuitServicesHub({ lang }: { lang: "ar" | "en" }) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="relative overflow-hidden rounded-[32px] border border-slate-200/80 bg-gradient-to-br from-slate-100/90 via-white/95 to-slate-100/80 p-5 sm:p-8 lg:p-10 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.1)] dark:border-white/[0.08] dark:bg-gradient-to-br dark:from-[#0c111d] dark:via-[#070b13] dark:to-[#0f172a]/90 dark:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)]">
      {/* Subtle Ambient Titanium Mist */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-slate-400/15 dark:bg-slate-300/[0.06] blur-3xl"
      />

      {/* Top Centered Dual Action Pills (Matches Reference Exactly) */}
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
                  {/* Chip Pin Left */}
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
                  {/* Chip Pin Right */}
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
          <motion.div
            animate={{ y: [-3, 3, -3] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 top-[227px] -translate-x-1/2 -translate-y-1/2 w-[166px] h-[190px]"
          >
            <IsometricHexCore />
          </motion.div>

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

      {/* MOBILE VERTICAL LASER CIRCUIT DIAGRAM (< 768px) — SAME REAL SVG CURVED BEAMS & 3D HEXAGON */}
      <div className="md:hidden relative z-10 flex flex-col items-center" dir="ltr">
        {/* Top 6 Service Pills in 2x3 Grid */}
        <div className="grid grid-cols-2 gap-2 w-full">
          {LEFT_NODES.map((node) => (
            <div
              key={node.id}
              className="rounded-xl border border-slate-200/90 bg-white/85 px-3 py-2.5 flex items-center justify-between gap-2 dark:border-white/[0.08] dark:bg-[#0d1424]/90"
            >
              <span className="text-[11px] font-bold text-slate-800 dark:text-slate-100 truncate">
                {lang === "ar" ? node.ar : node.en}
              </span>
              <span
                className="h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: node.dot }}
              />
            </div>
          ))}
        </div>

        {/* Upper Converging Curved SVG Laser Beams into 3D Hexagon */}
        <svg viewBox="0 0 320 74" className="w-full max-w-[320px] h-[74px] overflow-visible" aria-hidden="true">
          <defs>
            <filter id="mobile-beam-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {[
            { d: "M 42 0 C 42 40, 134 34, 134 74", color: "#e2e8f0", delay: 0.1 },
            { d: "M 105 0 C 105 38, 148 34, 148 74", color: "#fbbf24", delay: 0.9 },
            { d: "M 215 0 C 215 38, 172 34, 172 74", color: "#38bdf8", delay: 1.7 },
            { d: "M 278 0 C 278 40, 186 34, 186 74", color: "#67e8f9", delay: 2.3 },
          ].map((beam, idx) => (
            <g key={idx}>
              <path
                d={beam.d}
                fill="none"
                className="stroke-slate-300 dark:stroke-white/[0.12]"
                strokeWidth="1.2"
              />
              <motion.path
                d={beam.d}
                fill="none"
                stroke={beam.color}
                strokeWidth="2.2"
                strokeLinecap="round"
                filter="url(#mobile-beam-glow)"
                strokeDasharray="24 140"
                initial={{ strokeDashoffset: 164 }}
                animate={{ strokeDashoffset: -164 }}
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "linear",
                  delay: beam.delay,
                }}
              />
            </g>
          ))}
        </svg>

        {/* Center 3D Hexagon Cube Core */}
        <motion.div
          animate={{ y: [-2, 2, -2] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-[126px] h-[144px] -my-2"
        >
          <IsometricHexCore />
        </motion.div>

        {/* Lower Diverging Curved SVG Laser Beams out to 3 Guarantees */}
        <svg viewBox="0 0 320 70" className="w-full max-w-[320px] h-[70px] overflow-visible" aria-hidden="true">
          {[
            { d: "M 142 0 C 142 36, 56 32, 56 70", color: "#e2e8f0", delay: 0.4 },
            { d: "M 160 0 L 160 70", color: "#38bdf8", delay: 1.2 },
            { d: "M 178 0 C 178 36, 264 32, 264 70", color: "#fbbf24", delay: 2.0 },
          ].map((beam, idx) => (
            <g key={idx}>
              <path
                d={beam.d}
                fill="none"
                className="stroke-slate-300 dark:stroke-white/[0.12]"
                strokeWidth="1.2"
              />
              <motion.path
                d={beam.d}
                fill="none"
                stroke={beam.color}
                strokeWidth="2.2"
                strokeLinecap="round"
                filter="url(#mobile-beam-glow)"
                strokeDasharray="24 130"
                initial={{ strokeDashoffset: 154 }}
                animate={{ strokeDashoffset: -154 }}
                transition={{
                  duration: 2.3,
                  repeat: Infinity,
                  ease: "linear",
                  delay: beam.delay,
                }}
              />
            </g>
          ))}
        </svg>

        {/* Bottom 3 Guarantee Pills */}
        <div className="grid grid-cols-1 gap-2 w-full">
          {RIGHT_NODES.map((node) => (
            <div
              key={node.id}
              className="rounded-xl border border-slate-200/90 bg-white/90 px-4 py-2.5 flex items-center justify-between gap-2 dark:border-white/[0.09] dark:bg-[#0d1424]/90"
            >
              <span
                className="h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: node.dot }}
              />
              <span className="flex-1 text-center text-xs font-bold text-slate-800 dark:text-slate-100">
                {lang === "ar" ? node.ar : node.en}
              </span>
              <span className="w-2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
