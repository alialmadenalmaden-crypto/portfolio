"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";

interface BeamNode {
  id: string;
  ar: string;
  en: string;
  isGold?: boolean;
  duration: number;
  delay: number;
}

const LEFT_NODES: BeamNode[] = [
  {
    id: "web",
    ar: "تطوير المواقع",
    en: "Web Development",
    duration: 3.6,
    delay: 0.2,
  },
  {
    id: "mobile",
    ar: "تطبيقات الموبايل",
    en: "Mobile Apps",
    duration: 4.0,
    delay: 1.4,
  },
  {
    id: "marketing",
    ar: "التسويق الرقمي",
    en: "Digital Marketing",
    duration: 3.3,
    delay: 2.5,
  },
  {
    id: "design",
    ar: "خدمات التصميم",
    en: "UI/UX Design",
    isGold: true,
    duration: 3.1,
    delay: 0.8,
  },
  {
    id: "cloud",
    ar: "خدمات السحابة",
    en: "Cloud Services",
    duration: 2.9,
    delay: 1.9,
  },
  {
    id: "consulting",
    ar: "استشارات تقنية",
    en: "Tech Consulting",
    duration: 3.8,
    delay: 0.5,
  },
];

const RIGHT_NODES: BeamNode[] = [
  {
    id: "speed",
    ar: "سرعة التسليم",
    en: "Fast Delivery",
    duration: 3.3,
    delay: 0.6,
  },
  {
    id: "clean",
    ar: "كود نظيف وأداء عالٍ",
    en: "Clean Code & High Speed",
    duration: 3.7,
    delay: 1.8,
  },
  {
    id: "support",
    ar: "دعم تقني مستمر 24/7",
    en: "24/7 Technical Support",
    isGold: true,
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

function Cube3D({
  x,
  y,
  z,
  size,
}: {
  x: number;
  y: number;
  z: number;
  size: number;
}) {
  const half = size / 2;
  const faceClass =
    "absolute inset-0 border border-slate-400/55 bg-gradient-to-br from-slate-200/75 via-slate-300/45 to-slate-400/35 backdrop-blur-[2px] shadow-[inset_0_0_10px_rgba(255,255,255,0.4)] dark:border-slate-300/30 dark:from-slate-500/40 dark:via-slate-700/45 dark:to-slate-900/70 dark:shadow-[inset_0_0_12px_rgba(226,232,240,0.12)]";

  return (
    <div
      style={{
        position: "absolute",
        width: size,
        height: size,
        left: "50%",
        top: "50%",
        marginLeft: -half,
        marginTop: -half,
        transformStyle: "preserve-3d",
        transform: `translate3d(${x * size}px, ${y * size}px, ${z * size}px)`,
      }}
    >
      <div className={faceClass} style={{ transform: `translateZ(${half}px)` }} />
      <div className={faceClass} style={{ transform: `rotateY(180deg) translateZ(${half}px)` }} />
      <div className={faceClass} style={{ transform: `rotateY(90deg) translateZ(${half}px)` }} />
      <div className={faceClass} style={{ transform: `rotateY(-90deg) translateZ(${half}px)` }} />
      <div className={faceClass} style={{ transform: `rotateX(90deg) translateZ(${half}px)` }} />
      <div className={faceClass} style={{ transform: `rotateX(-90deg) translateZ(${half}px)` }} />
    </div>
  );
}

function IsometricHexCore({
  idPrefix,
  cubeSize = 30,
  className = "w-full h-full",
}: {
  idPrefix: string;
  cubeSize?: number;
  className?: string;
}) {
  const crossOffsets: Array<[number, number, number]> = [
    [0, 0, 0],
    [1, 0, 0],
    [-1, 0, 0],
    [0, 1, 0],
    [0, -1, 0],
    [0, 0, 1],
    [0, 0, -1],
  ];

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Outer Frosted Hexagon Housing */}
      <svg
        viewBox="0 0 180 206"
        className="absolute inset-0 h-full w-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${idPrefix}-hex-bg`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.22" />
          </linearGradient>
          <linearGradient id={`${idPrefix}-hex-border`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#94a3b8" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <polygon
          points="90,6 170,52 170,154 90,200 10,154 10,52"
          fill={`url(#${idPrefix}-hex-bg)`}
          stroke={`url(#${idPrefix}-hex-border)`}
          strokeWidth="1.6"
        />
      </svg>

      {/* True CSS 3D Rotating 7-Cube Cross Cluster */}
      <div
        className="relative flex items-center justify-center"
        style={{
          width: cubeSize * 3.4,
          height: cubeSize * 3.4,
          perspective: "520px",
        }}
      >
        <div className="relative h-full w-full animate-titanium-3d-spin">
          {crossOffsets.map(([x, y, z], idx) => (
            <Cube3D key={idx} x={x} y={y} z={z} size={cubeSize} />
          ))}
        </div>
      </div>
    </div>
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
                    stroke={node.isGold ? "#fbbf24" : undefined}
                    className={node.isGold ? undefined : "stroke-[#162032] dark:stroke-slate-200"}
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
                    stroke={node.isGold ? "#fbbf24" : undefined}
                    className={node.isGold ? undefined : "stroke-[#162032] dark:stroke-slate-200"}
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
                className={`absolute left-0 w-[212px] h-[40px] rounded-xl border px-4 flex items-center justify-center transition-all duration-300 cursor-default ${
                  isHot
                    ? "border-slate-400 bg-white shadow-md dark:border-white/30 dark:bg-white/[0.1]"
                    : "border-slate-200/90 bg-white/85 dark:border-white/[0.08] dark:bg-[#0d1424]/90"
                }`}
              >
                <span className="text-center text-xs sm:text-[13px] font-bold text-slate-800 dark:text-slate-100">
                  {lang === "ar" ? node.ar : node.en}
                </span>
                <span className="absolute -right-[5px] top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[#162032] ring-2 ring-white shadow-sm dark:bg-slate-200 dark:ring-[#0d1424]" />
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
                className={`absolute right-0 w-[240px] h-[44px] rounded-xl border px-4 flex items-center justify-center transition-all duration-300 cursor-default ${
                  isHot
                    ? "border-slate-400 bg-white shadow-md dark:border-white/30 dark:bg-white/[0.1]"
                    : "border-slate-200/90 bg-white/85 dark:border-white/[0.08] dark:bg-[#0d1424]/90"
                }`}
              >
                <span className="absolute -left-[5px] top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[#162032] ring-2 ring-white shadow-sm dark:bg-slate-200 dark:ring-[#0d1424]" />
                <span className="text-center text-xs sm:text-[13px] font-bold text-slate-800 dark:text-slate-100">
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
                    stroke={node.isGold ? "#fbbf24" : undefined}
                    className={node.isGold ? undefined : "stroke-[#162032] dark:stroke-slate-200"}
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
                    stroke={node.isGold ? "#fbbf24" : undefined}
                    className={node.isGold ? undefined : "stroke-[#162032] dark:stroke-slate-200"}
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

          {/* Top 6 Service Bars (Left-aligned, right edge connector dot) */}
          {LEFT_NODES.map((node, i) => (
            <div
              key={node.id}
              style={{ top: M_TOP_Y[i] - 18 }}
              className="absolute left-0 w-[256px] h-[36px] rounded-xl border border-slate-200/90 bg-white/90 px-3.5 flex items-center justify-center shadow-sm backdrop-blur-md dark:border-white/[0.09] dark:bg-[#0d1424]/90"
            >
              <span className="text-center text-xs font-bold text-slate-800 dark:text-slate-100">
                {lang === "ar" ? node.ar : node.en}
              </span>
              <span className="absolute -right-[5px] top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[#162032] ring-2 ring-white shadow-sm dark:bg-slate-200 dark:ring-[#0d1424]" />
            </div>
          ))}

          {/* Center Animated 3D Hexagon Cube Core */}
          <div className="absolute left-1/2 top-[414px] -translate-x-1/2 -translate-y-1/2 w-[144px] h-[164px]">
            <IsometricHexCore idPrefix="mob" cubeSize={26} />
          </div>

          {/* Bottom 3 Guarantee Bars (Right-aligned, left edge connector dot) */}
          {RIGHT_NODES.map((node, i) => (
            <div
              key={node.id}
              style={{ top: M_BOT_Y[i] - 19 }}
              className="absolute right-0 w-[256px] h-[38px] rounded-xl border border-slate-200/90 bg-white/90 px-3.5 flex items-center justify-center shadow-sm backdrop-blur-md dark:border-white/[0.09] dark:bg-[#0d1424]/90"
            >
              <span className="absolute -left-[5px] top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-[#162032] ring-2 ring-white shadow-sm dark:bg-slate-200 dark:ring-[#0d1424]" />
              <span className="text-center text-xs font-bold text-slate-800 dark:text-slate-100">
                {lang === "ar" ? node.ar : node.en}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
