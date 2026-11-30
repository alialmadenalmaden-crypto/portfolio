"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Clock,
  MapPin,
  Gauge,
  Activity,
  Shield,
  Zap,
  Sparkles,
  Layers,
} from "lucide-react";

function BentoCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`cinema-card relative overflow-hidden p-6 sm:p-7 transition-all duration-300 hover:border-slate-300 dark:hover:border-white/20 ${className}`}
    >
      {/* Interactive Mouse Spotlight Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, rgba(148, 163, 184, 0.14), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}

const HEATMAP_LEVELS = [
  1, 2, 3, 2, 1, 3, 4, 2, 1, 2, 3, 4, 3, 2,
  2, 3, 4, 3, 2, 1, 3, 4, 3, 2, 4, 3, 2, 3,
  1, 2, 3, 4, 3, 2, 2, 3, 4, 4, 3, 2, 3, 4,
  2, 3, 2, 3, 4, 3, 4, 2, 3, 3, 4, 4, 3, 2,
];

export function TitaniumBentoGrid({
  lang,
  location,
  commitsCount,
}: {
  lang: "ar" | "en";
  location: string;
  commitsCount: number;
}) {
  const [timeStr, setTimeStr] = useState<string>("--:--:--");
  const [periodStr, setPeriodStr] = useState<string>("GMT+3");
  const [activePillar, setActivePillar] = useState<"speed" | "security" | "craft">(
    "speed"
  );

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Riyadh",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(now);
        setTimeStr(formatted);
        const hour = Number(formatted.split(":")[0]);
        setPeriodStr(
          hour >= 6 && hour < 18
            ? lang === "ar"
              ? "نهاراً • GMT+3"
              : "Daytime • GMT+3"
            : lang === "ar"
            ? "مساءً • GMT+3"
            : "Evening • GMT+3"
        );
      } catch {
        setTimeStr("12:00:00");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, [lang]);

  const scores = [
    { labelAr: "الأداء", labelEn: "Performance", val: 99 },
    { labelAr: "الوصول", labelEn: "Accessibility", val: 100 },
    { labelAr: "المعايير", labelEn: "Best Practices", val: 100 },
    { labelAr: "الـ SEO", labelEn: "SEO", val: 100 },
  ];

  const pillars = {
    speed: {
      icon: Zap,
      titleAr: "استجابة فورية بأقل من 100ms",
      titleEn: "Sub-100ms Snappy Experiences",
      descAr:
        "تحسين حزم الكود، التخزين المؤقت الذكي، وهندسة الاستعلامات لتعمل المنصة بسلاسة فائقة حتى على شبكات الجوال المتوسطة.",
      descEn:
        "Lean bundles, smart caching layers, and indexed queries so every interaction feels effortless on any device.",
    },
    security: {
      icon: Shield,
      titleAr: "أمان ومعمارية جاهزة للتوسّع",
      titleEn: "Security-First Scalable Architecture",
      descAr:
        "صلاحيات دقيقة (RBAC)، تحقق صارم من المدخلات، وتشفير كامل للبيانات لحماية أنظمتك ومستخدميك منذ اليوم الأول.",
      descEn:
        "Strict validation, role-based access control, and hardened APIs built to scale safely from day one.",
    },
    craft: {
      icon: Layers,
      titleAr: "تفاصيل بصرية بمستوى عالمي",
      titleEn: "Apple & Linear-Grade Visual Craft",
      descAr:
        "واجهات مدروسة بتناسق عالٍ، حركات فيزيائية ناعمة، ودعم كامل للغتين العربية والإنجليزية في الوضعين الليلي والنهاري.",
      descEn:
        "Refined typography, tactile micro-interactions, and seamless bilingual RTL/LTR support in Dark and Light modes.",
    },
  };

  const currentPillar = pillars[activePillar];
  const PillarIcon = currentPillar.icon;

  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-theme-accent">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {lang === "ar"
                ? "بصمة المهندس // شبكة Bento التفاعلية"
                : "ENGINEER SNAPSHOT // INTERACTIVE BENTO"}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {lang === "ar"
              ? "تفاصيل تصنع الفارق في كل مشروع"
              : "Precision Signals Behind Every Build"}
          </h2>
        </div>
      </div>

      {/* 12-Column Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Card 1: Live Local Clock & Location (5 cols) */}
        <BentoCard className="md:col-span-5 min-h-[215px]">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-100/80 px-3 py-1 text-[11px] font-bold text-slate-700 dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-slate-200">
              <Clock className="h-3.5 w-3.5 text-theme-accent" />
              <span>{lang === "ar" ? "التوقيت المحلي المباشر" : "Live Local Time"}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {periodStr}
            </span>
          </div>

          <div className="my-5">
            <div
              dir="ltr"
              className="font-mono text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white tabular-nums"
            >
              {timeStr}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-200/70 dark:border-white/[0.08]">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-theme-accent" />
              {location}
            </span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {lang === "ar" ? "تعاون مرن عالمياً" : "Global Remote Ready"}
            </span>
          </div>
        </BentoCard>

        {/* Card 2: Lighthouse 100 Performance Gauges (7 cols) */}
        <BentoCard className="md:col-span-7 min-h-[215px]">
          <div className="flex items-center justify-between gap-2 mb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-100/80 px-3 py-1 text-[11px] font-bold text-slate-700 dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-slate-200">
              <Gauge className="h-3.5 w-3.5 text-theme-accent" />
              <span>
                {lang === "ar"
                  ? "معايير الجودة والأداء (Lighthouse)"
                  : "Production Quality Benchmarks"}
              </span>
            </span>
            <span className="font-mono text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
              A+ / 100
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-auto">
            {scores.map((sc, idx) => {
              const radius = 28;
              const circumference = 2 * Math.PI * radius;
              const offset = circumference * (1 - sc.val / 100);

              return (
                <div key={sc.labelEn} className="flex flex-col items-center text-center">
                  <div className="relative h-[70px] w-[70px] flex items-center justify-center">
                    <svg className="h-full w-full -rotate-90" viewBox="0 0 68 68">
                      <circle
                        cx="34"
                        cy="34"
                        r={radius}
                        fill="none"
                        strokeWidth="4.5"
                        className="stroke-slate-200 dark:stroke-white/[0.09]"
                      />
                      <motion.circle
                        cx="34"
                        cy="34"
                        r={radius}
                        fill="none"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        whileInView={{ strokeDashoffset: offset }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.1,
                          delay: idx * 0.12,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="stroke-slate-900 dark:stroke-slate-100"
                      />
                    </svg>
                    <span className="absolute font-mono text-sm font-extrabold text-slate-900 dark:text-white">
                      {sc.val}
                    </span>
                  </div>
                  <span className="mt-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                    {lang === "ar" ? sc.labelAr : sc.labelEn}
                  </span>
                </div>
              );
            })}
          </div>
        </BentoCard>

        {/* Card 3: Code Rhythm & Contribution Heatmap (7 cols) */}
        <BentoCard className="md:col-span-7 min-h-[215px]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-100/80 px-3 py-1 text-[11px] font-bold text-slate-700 dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-slate-200">
              <Activity className="h-3.5 w-3.5 text-theme-accent" />
              <span>
                {lang === "ar"
                  ? "استمرارية التطوير وإيقاع الكود"
                  : "Engineering Pulse & Shipped Code"}
              </span>
            </span>
            <span dir="ltr" className="font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
              +{commitsCount.toLocaleString()} commits
            </span>
          </div>

          {/* Sleek Titanium Heatmap Grid */}
          <div className="grid grid-cols-14 gap-1.5 my-3" style={{ gridTemplateColumns: "repeat(14, minmax(0, 1fr))" }}>
            {HEATMAP_LEVELS.map((lvl, idx) => {
              const tone =
                lvl === 4
                  ? "bg-slate-900 dark:bg-slate-100"
                  : lvl === 3
                  ? "bg-slate-600 dark:bg-slate-300/75"
                  : lvl === 2
                  ? "bg-slate-300 dark:bg-slate-500/50"
                  : "bg-slate-200/70 dark:bg-white/[0.07]";
              return (
                <div
                  key={idx}
                  className={`aspect-square rounded-[4px] ${tone} transition-transform duration-200 hover:scale-125`}
                />
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-200/70 dark:border-white/[0.08]">
            {[
              lang === "ar" ? "نشر تلقائي CI/CD" : "Automated CI/CD",
              lang === "ar" ? "كود Type-Safe 100%" : "100% Type-Safe",
              lang === "ar" ? "معمارية قابلة للتوسع" : "Clean Modular Code",
            ].map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-slate-200/80 bg-slate-50/90 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300"
              >
                {badge}
              </span>
            ))}
          </div>
        </BentoCard>

        {/* Card 4: Interactive Work Philosophy Switcher (5 cols) */}
        <BentoCard className="md:col-span-5 min-h-[215px]">
          <div className="flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-100/80 p-1 dark:border-white/[0.08] dark:bg-white/[0.04] self-start">
            {(
              [
                { id: "speed", labelAr: "الأداء", labelEn: "Speed" },
                { id: "security", labelAr: "الأمان", labelEn: "Security" },
                { id: "craft", labelAr: "التجربة", labelEn: "Craft" },
              ] as const
            ).map((tab) => {
              const active = activePillar === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActivePillar(tab.id)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                    active
                      ? "bg-slate-900 text-white shadow-sm dark:bg-white dark:text-slate-950"
                      : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {lang === "ar" ? tab.labelAr : tab.labelEn}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePillar}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="mt-5 space-y-2.5"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-100 text-slate-900 dark:border-white/10 dark:bg-white/10 dark:text-white shrink-0">
                  <PillarIcon className="h-4 w-4" />
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                  {lang === "ar" ? currentPillar.titleAr : currentPillar.titleEn}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300/90 leading-relaxed">
                {lang === "ar" ? currentPillar.descAr : currentPillar.descEn}
              </p>
            </motion.div>
          </AnimatePresence>
        </BentoCard>
      </div>
    </section>
  );
}
