"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  Building2,
  Palette,
  Cloud,
  Compass,
  Zap,
  ShieldCheck,
  Headphones,
  Sparkles,
} from "lucide-react";

interface HubNode {
  id: string;
  labelAr: string;
  labelEn: string;
  icon: React.ComponentType<{ className?: string }>;
  dotColor: string;
  beamColor: string;
  delay: number;
}

const LEFT_SERVICES: HubNode[] = [
  {
    id: "web",
    labelAr: "تطوير منصات الويب",
    labelEn: "Full-Stack Web Apps",
    icon: Globe,
    dotColor: "#e2e8f0",
    beamColor: "#e2e8f0",
    delay: 0,
  },
  {
    id: "mobile",
    labelAr: "تطبيقات الموبايل",
    labelEn: "Mobile & PWA Apps",
    icon: Smartphone,
    dotColor: "#cbd5e1",
    beamColor: "#cbd5e1",
    delay: 0.7,
  },
  {
    id: "erp",
    labelAr: "أنظمة الأعمال والـ ERP",
    labelEn: "Enterprise & ERP",
    icon: Building2,
    dotColor: "#94a3b8",
    beamColor: "#e2e8f0",
    delay: 1.4,
  },
  {
    id: "uiux",
    labelAr: "تصميم الواجهات UI/UX",
    labelEn: "UI/UX & Craft",
    icon: Palette,
    dotColor: "#fbbf24",
    beamColor: "#fbbf24",
    delay: 2.1,
  },
  {
    id: "cloud",
    labelAr: "الخدمات السحابية والـ APIs",
    labelEn: "Cloud & Scalable APIs",
    icon: Cloud,
    dotColor: "#38bdf8",
    beamColor: "#38bdf8",
    delay: 2.8,
  },
  {
    id: "consulting",
    labelAr: "استشارات ومعمارية برمجية",
    labelEn: "Architecture Consulting",
    icon: Compass,
    dotColor: "#e2e8f0",
    beamColor: "#cbd5e1",
    delay: 3.5,
  },
];

const RIGHT_OUTCOMES: HubNode[] = [
  {
    id: "speed",
    labelAr: "سرعة التسليم والالتزام",
    labelEn: "Fast & On-Time Delivery",
    icon: Zap,
    dotColor: "#e2e8f0",
    beamColor: "#e2e8f0",
    delay: 0.5,
  },
  {
    id: "clean",
    labelAr: "كود نظيف وأداء عالٍ",
    labelEn: "Clean Code & Peak Speed",
    icon: ShieldCheck,
    dotColor: "#38bdf8",
    beamColor: "#38bdf8",
    delay: 1.6,
  },
  {
    id: "support",
    labelAr: "دعم تقني مستمر 24/7",
    labelEn: "Continuous 24/7 Support",
    icon: Headphones,
    dotColor: "#fbbf24",
    beamColor: "#fbbf24",
    delay: 2.7,
  },
];

// Y positions in 440px height coordinate system
const LEFT_Y = [46, 115, 184, 253, 322, 391];
const LEFT_PIN_Y = [170, 190, 210, 230, 250, 270];

const RIGHT_Y = [96, 220, 344];
const RIGHT_PIN_Y = [190, 220, 250];

function buildLeftCurve(idx: number) {
  const x1 = 228;
  const y1 = LEFT_Y[idx];
  const x2 = 412;
  const y2 = LEFT_PIN_Y[idx];
  const cx1 = 315;
  const cx2 = 345;
  return `M ${x1} ${y1} C ${cx1} ${y1}, ${cx2} ${y2}, ${x2} ${y2}`;
}

function buildRightCurve(idx: number) {
  const x1 = 548;
  const y1 = RIGHT_PIN_Y[idx];
  const x2 = 732;
  const y2 = RIGHT_Y[idx];
  const cx1 = 615;
  const cx2 = 645;
  return `M ${x1} ${y1} C ${cx1} ${y1}, ${cx2} ${y2}, ${x2} ${y2}`;
}

export function TitaniumNeuralHub({ lang }: { lang: "ar" | "en" }) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="cinema-card p-6 sm:p-10 lg:p-12 relative overflow-hidden">
      {/* Subtle Titanium Radial Glow Behind Core */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 rounded-full bg-slate-400/15 dark:bg-slate-200/[0.07] blur-3xl"
      />

      {/* Section Header */}
      <div className="relative z-10 text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2.5">
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-100/80 px-3.5 py-1 text-xs font-semibold text-theme-accent dark:border-white/[0.1] dark:bg-white/[0.05]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>
            {lang === "ar"
              ? "المنظومة الهندسية // خدماتي ومعايير الجودة"
              : "ENGINEERING HUB // SERVICES & GUARANTEES"}
          </span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          {lang === "ar"
            ? "من الفكرة إلى منتج رقمي متكامل"
            : "From Concept to Resilient Digital Product"}
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          {lang === "ar"
            ? "مسار هندسي مترابط يجمع بين أحدث تقنيات التطوير وأعلى معايير الأداء والاستقرار."
            : "A unified engineering pipeline combining modern development craft with reliable production outcomes."}
        </p>
      </div>

      {/* DESKTOP / TABLET ANIMATED NEURAL BEAM CANVAS (LTR coordinate geometry) */}
      <div className="hidden md:block relative z-10 mx-auto max-w-[960px]" dir="ltr">
        <div className="relative w-full h-[440px]">
          {/* Animated SVG Circuit Paths & Glowing Light Pulses */}
          <svg
            viewBox="0 0 960 440"
            className="absolute inset-0 h-full w-full overflow-visible pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <filter id="titanium-beam-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Left Service Curves */}
            {LEFT_SERVICES.map((item, idx) => {
              const d = buildLeftCurve(idx);
              const isHighlighted = hoveredId === item.id;
              return (
                <g key={item.id}>
                  {/* Base Track */}
                  <path
                    d={d}
                    fill="none"
                    className="stroke-slate-300/80 dark:stroke-white/[0.12] transition-all duration-300"
                    strokeWidth={isHighlighted ? 2 : 1.25}
                  />
                  {/* Animated Laser Pulse */}
                  <motion.path
                    d={d}
                    fill="none"
                    stroke={item.beamColor}
                    strokeWidth={isHighlighted ? 3 : 2.2}
                    strokeLinecap="round"
                    filter="url(#titanium-beam-glow)"
                    strokeDasharray="36 260"
                    initial={{ strokeDashoffset: 296, opacity: 0.45 }}
                    animate={{ strokeDashoffset: -296, opacity: [0.25, 1, 0.25] }}
                    transition={{
                      duration: 3.4,
                      repeat: Infinity,
                      ease: "linear",
                      delay: item.delay,
                    }}
                  />
                  {/* Pin Socket on Center Hexagon */}
                  <rect
                    x={406}
                    y={LEFT_PIN_Y[idx] - 3}
                    width={9}
                    height={6}
                    rx={2}
                    className="fill-slate-400/70 dark:fill-slate-400/40"
                  />
                </g>
              );
            })}

            {/* Right Outcome Curves */}
            {RIGHT_OUTCOMES.map((item, idx) => {
              const d = buildRightCurve(idx);
              const isHighlighted = hoveredId === item.id;
              return (
                <g key={item.id}>
                  <path
                    d={d}
                    fill="none"
                    className="stroke-slate-300/80 dark:stroke-white/[0.12] transition-all duration-300"
                    strokeWidth={isHighlighted ? 2 : 1.25}
                  />
                  <motion.path
                    d={d}
                    fill="none"
                    stroke={item.beamColor}
                    strokeWidth={isHighlighted ? 3 : 2.2}
                    strokeLinecap="round"
                    filter="url(#titanium-beam-glow)"
                    strokeDasharray="36 260"
                    initial={{ strokeDashoffset: 296, opacity: 0.45 }}
                    animate={{ strokeDashoffset: -296, opacity: [0.25, 1, 0.25] }}
                    transition={{
                      duration: 3.2,
                      repeat: Infinity,
                      ease: "linear",
                      delay: item.delay,
                    }}
                  />
                  {/* Pin Socket on Center Hexagon */}
                  <rect
                    x={545}
                    y={RIGHT_PIN_Y[idx] - 3}
                    width={9}
                    height={6}
                    rx={2}
                    className="fill-slate-400/70 dark:fill-slate-400/40"
                  />
                </g>
              );
            })}
          </svg>

          {/* Left Column: 6 Service Pills */}
          {LEFT_SERVICES.map((item, idx) => {
            const Icon = item.icon;
            const active = hoveredId === item.id;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{ top: LEFT_Y[idx] - 22 }}
                className={`absolute left-0 w-[228px] h-[44px] rounded-xl border px-3.5 flex items-center justify-between gap-2.5 backdrop-blur-xl transition-all duration-300 cursor-default ${
                  active
                    ? "border-slate-400 bg-white shadow-lg dark:border-slate-300/40 dark:bg-white/[0.1] -translate-y-0.5"
                    : "border-slate-200/90 bg-white/85 dark:border-white/[0.09] dark:bg-[#0d1322]/90"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0" dir={lang === "ar" ? "rtl" : "ltr"}>
                  <Icon className="h-3.5 w-3.5 text-theme-accent shrink-0" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                    {lang === "ar" ? item.labelAr : item.labelEn}
                  </span>
                </div>
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0 ring-4 ring-slate-200/40 dark:ring-white/[0.06]"
                  style={{ backgroundColor: item.dotColor }}
                />
              </div>
            );
          })}

          {/* Center 3D Isometric Titanium Core Hexagon */}
          <motion.div
            animate={{ y: [-3, 3, -3] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[144px] h-[164px] flex items-center justify-center"
          >
            <svg viewBox="0 0 160 184" className="h-full w-full drop-shadow-[0_18px_35px_rgba(0,0,0,0.45)]">
              <defs>
                <linearGradient id="hex-shell-dark" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e293b" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#090d16" stopOpacity="0.98" />
                </linearGradient>
                <linearGradient id="hex-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="#94a3b8" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.35" />
                </linearGradient>
                <linearGradient id="cube-top" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f1f5f9" />
                  <stop offset="100%" stopColor="#94a3b8" />
                </linearGradient>
                <linearGradient id="cube-left" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#475569" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
                <linearGradient id="cube-right" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
              </defs>

              {/* Outer Hexagon Housing */}
              <polygon
                points="80,6 150,46 150,138 80,178 10,138 10,46"
                fill="url(#hex-shell-dark)"
                stroke="url(#hex-stroke)"
                strokeWidth="2"
              />
              {/* Inner Subtle Circuit Frame */}
              <polygon
                points="80,20 138,53 138,131 80,164 22,131 22,53"
                fill="none"
                stroke="#94a3b8"
                strokeOpacity="0.18"
                strokeWidth="1"
              />

              {/* Sculpted 3D Isometric Titanium Core Blocks */}
              <g transform="translate(80, 92)">
                {/* Center Top Cube */}
                <polygon points="0,-36 22,-23 0,-10 -22,-23" fill="url(#cube-top)" />
                <polygon points="-22,-23 0,-10 0,16 -22,3" fill="url(#cube-left)" />
                <polygon points="22,-23 0,-10 0,16 22,3" fill="url(#cube-right)" />

                {/* Left Wing Cube */}
                <polygon points="-26,-4 -8,6 -26,16 -44,6" fill="url(#cube-top)" opacity="0.82" />
                <polygon points="-44,6 -26,16 -26,34 -44,24" fill="url(#cube-left)" opacity="0.88" />
                <polygon points="-8,6 -26,16 -26,34 -8,24" fill="url(#cube-right)" opacity="0.88" />

                {/* Right Wing Cube */}
                <polygon points="26,-4 44,6 26,16 8,6" fill="url(#cube-top)" opacity="0.82" />
                <polygon points="8,6 26,16 26,34 8,24" fill="url(#cube-left)" opacity="0.88" />
                <polygon points="44,6 26,16 26,34 44,24" fill="url(#cube-right)" opacity="0.88" />

                {/* Front Lower Cube */}
                <polygon points="0,8 22,20 0,32 -22,20" fill="url(#cube-top)" opacity="0.95" />
                <polygon points="-22,20 0,32 0,52 -22,40" fill="url(#cube-left)" />
                <polygon points="22,20 0,32 0,52 22,40" fill="url(#cube-right)" />
              </g>
            </svg>
          </motion.div>

          {/* Right Column: 3 Guarantee Pills */}
          {RIGHT_OUTCOMES.map((item, idx) => {
            const Icon = item.icon;
            const active = hoveredId === item.id;
            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{ top: RIGHT_Y[idx] - 25 }}
                className={`absolute right-0 w-[228px] h-[50px] rounded-xl border px-3.5 flex items-center justify-between gap-2.5 backdrop-blur-xl transition-all duration-300 cursor-default ${
                  active
                    ? "border-slate-400 bg-white shadow-lg dark:border-slate-300/40 dark:bg-white/[0.1] -translate-y-0.5"
                    : "border-slate-200/90 bg-white/85 dark:border-white/[0.09] dark:bg-[#0d1322]/90"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0 ring-4 ring-slate-200/40 dark:ring-white/[0.06]"
                  style={{ backgroundColor: item.dotColor }}
                />
                <div className="flex items-center gap-2.5 min-w-0" dir={lang === "ar" ? "rtl" : "ltr"}>
                  <Icon className="h-4 w-4 text-theme-accent shrink-0" />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                    {lang === "ar" ? item.labelAr : item.labelEn}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* MOBILE VERTICAL NEURAL HUB LAYOUT (< 768px) */}
      <div className="md:hidden relative z-10 space-y-4">
        {/* Services Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          {LEFT_SERVICES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200/90 bg-white/85 p-3 flex items-center gap-2 dark:border-white/[0.09] dark:bg-[#0d1322]/90"
              >
                <span
                  className="h-2 w-2 rounded-full shrink-0"
                  style={{ backgroundColor: item.dotColor }}
                />
                <Icon className="h-3.5 w-3.5 text-theme-accent shrink-0" />
                <span className="text-[11px] font-bold text-slate-800 dark:text-slate-100 leading-snug">
                  {lang === "ar" ? item.labelAr : item.labelEn}
                </span>
              </div>
            );
          })}
        </div>

        {/* Animated Vertical Light Connector + Titanium Core */}
        <div className="flex flex-col items-center py-1">
          <div className="relative h-8 w-px bg-slate-300/70 dark:bg-white/15 overflow-hidden">
            <motion.span
              animate={{ y: [-16, 40] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
              className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-transparent via-slate-100 to-transparent"
            />
          </div>

          <div className="my-1 flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-300/80 bg-slate-900 text-white shadow-xl dark:border-white/20 dark:bg-gradient-to-br dark:from-slate-800 dark:to-slate-950">
            <Sparkles className="h-6 w-6 text-slate-200 animate-pulse" />
          </div>

          <div className="relative h-8 w-px bg-slate-300/70 dark:bg-white/15 overflow-hidden">
            <motion.span
              animate={{ y: [-16, 40] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "linear", delay: 0.6 }}
              className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-transparent via-sky-400 to-transparent"
            />
          </div>
        </div>

        {/* Guarantees Stack */}
        <div className="space-y-2.5">
          {RIGHT_OUTCOMES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200/90 bg-white/90 px-4 py-3 flex items-center justify-between gap-3 dark:border-white/[0.1] dark:bg-[#0d1322]/90"
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-theme-accent shrink-0" />
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    {lang === "ar" ? item.labelAr : item.labelEn}
                  </span>
                </div>
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.dotColor }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
