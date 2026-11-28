"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Github,
  Layers,
  Server,
  Database,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

export function ProjectCaseStudyModal() {
  const { lang, activeCaseStudy, setActiveCaseStudy } = useApp();

  if (!activeCaseStudy) return null;

  let tags: string[] = [];
  try {
    tags = JSON.parse(activeCaseStudy.tags);
  } catch {
    tags = [];
  }

  const title =
    lang === "ar" ? activeCaseStudy.title_ar : activeCaseStudy.title_en;
  const summary =
    lang === "ar" ? activeCaseStudy.summary_ar : activeCaseStudy.summary_en;
  const metrics =
    lang === "ar" ? activeCaseStudy.metrics_ar : activeCaseStudy.metrics_en;

  const resolveProjectImage = (key: string) => {
    const bp = process.env.NEXT_PUBLIC_BASE_PATH || "";
    if (key && key.startsWith("http")) {
      return key;
    }
    if (key && key.startsWith("/")) {
      return `${bp}${key}`;
    }
    if (key === "project-fintech") return `${bp}/images/project-fintech.png?v=2`;
    if (key === "project-devtools") return `${bp}/images/project-devtools.png?v=2`;
    if (key === "project-health") return `${bp}/images/project-health.png?v=2`;
    return `${bp}/images/project-erp.png?v=2`;
  };

  const imgSrc = resolveProjectImage(activeCaseStudy.image_url);

  // Rich architectural case study breakdown per project
  const isFintech = activeCaseStudy.image_url === "project-fintech";
  const isDevtools = activeCaseStudy.image_url === "project-devtools";
  const isHealth = activeCaseStudy.image_url === "project-health";

  const challengeText = isFintech
    ? lang === "ar"
      ? "بناء محرك دفع وتجارة إلكترونية متعدد المتاجر يعالج آلاف العمليات المالية المتزامنة دون تضارب في المخزون أو تأخير في تأكيد الدفع."
      : "Engineering a multi-vendor checkout engine handling thousands of concurrent transactions with zero inventory race conditions."
    : isDevtools
    ? lang === "ar"
      ? "مراقبة عشرات الخدمات السحابية ونقاط النهاية (APIs) في الوقت الفعلي مع اكتشاف الأعطال وإرسال التنبيهات خلال أجزاء من الثانية."
      : "Monitoring 80+ distributed cloud endpoints in real time with sub-second anomaly detection and instant alerting."
    : isHealth
    ? lang === "ar"
      ? "تنظيم مواعيد العيادات والسجلات الصحية الرقمية ومنع تضارب الحجوزات مع أتمتة التذكير عبر الواتساب."
      : "Streamlining multi-clinic appointment scheduling, electronic patient records, and automated WhatsApp reminders."
    : lang === "ar"
    ? "تصميم منصة سحابية موحدة لإدارة الفرق الهندسية، المهام، والفوترة اللحظية مع نظام صلاحيات دقيق متعدد المستويات (RBAC)."
    : "Architecting a unified cloud ERP workspace for engineering teams with real-time boards, automated billing, and strict RBAC.";

  const solutionText = isFintech
    ? lang === "ar"
      ? "تم تصميم معمارية معاملات ذرية (Atomic Transactions) على PostgreSQL مع أقفال متزامنة، وربط Webhooks مشفرة لبوابات الدفع مع بث حالة الطلب فورا عبر WebSockets."
      : "Implemented ACID database transactions with optimistic locking in PostgreSQL, webhook signature verification, and live WebSocket order streams."
    : isDevtools
    ? lang === "ar"
      ? "بناء عامل فحص موزع غير متزامن يجمع قياسات زمن الاستجابة (p95/p99) ويخزنها بكفاءة مع لوحة تحكم تفاعلية متصلة لحظياً."
      : "Built an asynchronous telemetry collector tracking p95/p99 latency percentiles with live streaming dashboards and instant Telegram/Slack hooks."
    : isHealth
    ? lang === "ar"
      ? "تطوير محرك جدولة زمني ذكي يمنع التداخل تلقائياً، مع واجهة ثنائية اللغة فائقة السلاسة وربط مباشر مع واجهة WhatsApp Business API."
      : "Engineered a conflict-free time-slot engine paired with a bilingual RTL/LTR patient portal and automated WhatsApp notification pipelines."
    : lang === "ar"
    ? "اعتماد Next.js 15 مع Server Actions وطبقة تخزين مؤقت عبر Redis لتقليص زمن تحميل التقارير، مع فصل كامل لطبقات البيانات والصلاحيات عبر Prisma و PostgreSQL."
    : "Leveraged Next.js 15 SSR streaming, Redis query caching, and normalized PostgreSQL schemas via Prisma ORM for sub-second dashboard performance.";

  return (
    <AnimatePresence>
      <motion.div
        key="case-study-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setActiveCaseStudy(null)}
        className="fixed inset-0 z-[190] flex items-center justify-center bg-black/75 backdrop-blur-lg p-3 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative my-auto w-full max-w-4xl overflow-hidden rounded-[32px] border border-slate-200/90 bg-white shadow-2xl dark:border-white/[0.14] dark:bg-[#090d18] max-h-[90vh] flex flex-col"
        >
          {/* Floating Close Button */}
          <button
            type="button"
            onClick={() => setActiveCaseStudy(null)}
            aria-label="Close modal"
            className="absolute top-4 end-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/80"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Scrollable Modal Body */}
          <div className="overflow-y-auto">
            {/* Widescreen Hero Image Banner */}
            <div className="relative aspect-[16/9] max-h-[340px] w-full overflow-hidden bg-slate-950">
              <img
                src={imgSrc}
                alt={title}
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090d18] via-black/30 to-transparent" />

              <div className="absolute bottom-5 inset-x-6 flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-3.5 py-1 text-xs font-bold text-white">
                      {activeCaseStudy.category}
                    </span>
                    <span className="rounded-full border border-white/15 bg-black/50 backdrop-blur-md px-3 py-1 font-mono text-xs text-slate-200">
                      {activeCaseStudy.year}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white drop-shadow">
                    {title}
                  </h2>
                </div>
              </div>
            </div>

            {/* Case Study Details Content */}
            <div className="p-6 sm:p-9 space-y-8">
              {/* Executive Summary & Impact Highlight */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <p className="lg:col-span-7 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-[1.9]">
                  {summary}
                </p>

                <div className="lg:col-span-5 rounded-2xl border border-slate-200/90 bg-slate-50/90 p-5 dark:border-white/[0.1] dark:bg-white/[0.04]">
                  <div className="flex items-center gap-2 text-xs font-bold text-theme-accent mb-1.5">
                    <Sparkles className="h-4 w-4" />
                    <span>
                      {lang === "ar"
                        ? "الأثر الهندسي والنتيجة المحققة"
                        : "MEASURED ENGINEERING IMPACT"}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed">
                    {metrics}
                  </p>
                </div>
              </div>

              {/* Challenge vs Solution Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 dark:border-white/[0.08] dark:bg-white/[0.02] space-y-2">
                  <span className="font-mono text-xs font-bold text-theme-accent">
                    01 // {lang === "ar" ? "التحدي البرمجي" : "THE CHALLENGE"}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-[1.85]">
                    {challengeText}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 dark:border-white/[0.08] dark:bg-white/[0.02] space-y-2">
                  <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    02 // {lang === "ar" ? "الحل المعماري" : "ARCHITECTURAL SOLUTION"}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-[1.85]">
                    {solutionText}
                  </p>
                </div>
              </div>

              {/* 3-Layer Full-Stack Architecture Breakdown */}
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
                  {lang === "ar"
                    ? "مخطط المعمارية التقنية للمشروع (Full-Stack Architecture):"
                    : "System Architecture Layers:"}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.03] space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                      <Layers className="h-4 w-4 text-theme-accent" />
                      <span>{lang === "ar" ? "طبقة الواجهة (UI)" : "Frontend Layer"}</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {lang === "ar"
                        ? "واجهات متجاوبة، SSR/ISR، وإدارة حالة فورية مع تجربة مستخدم سلسة."
                        : "Responsive SSR/ISR interfaces with optimistic state updates."}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.03] space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                      <Server className="h-4 w-4 text-theme-accent" />
                      <span>{lang === "ar" ? "طبقة الخلفية (API)" : "Backend & API"}</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {lang === "ar"
                        ? "خدمات معيارية، فحص صلاحيات RBAC/JWT، ومعالجة طلبات عالية الأداء."
                        : "Modular service endpoints, RBAC/JWT guards, and event queues."}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200/80 bg-white p-4 dark:border-white/[0.08] dark:bg-white/[0.03] space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                      <Database className="h-4 w-4 text-theme-accent" />
                      <span>{lang === "ar" ? "طبقة البيانات (Data)" : "Database & Cache"}</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {lang === "ar"
                        ? "جداول علائقية مفهرسة مع تخزين مؤقت لتقليص زمن الاستعلام."
                        : "Indexed relational tables with in-memory caching for low latency."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Tech Stack & Action Footer */}
              <div className="pt-5 border-t border-slate-200/80 dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2" dir="ltr">
                  {tags.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-slate-100/80 px-3 py-1 font-mono text-xs font-semibold text-slate-700 dark:border-white/[0.09] dark:bg-white/[0.05] dark:text-slate-200"
                    >
                      <CheckCircle2 className="h-3 w-3 text-emerald-500" />
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <a
                    href={activeCaseStudy.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white px-5 py-3 text-xs sm:text-sm font-bold text-slate-800 transition hover:bg-slate-100 dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/[0.1]"
                  >
                    <Github className="h-4 w-4" />
                    <span>{lang === "ar" ? "الكود المصدري" : "Source Code"}</span>
                  </a>

                  <a
                    href={activeCaseStudy.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-cinema-primary inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-xs sm:text-sm font-bold"
                  >
                    <span>{lang === "ar" ? "فتح المنصة الحية" : "Launch Live Demo"}</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
