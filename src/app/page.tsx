"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useApp, AccentTheme } from "@/context/AppContext";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { LuxuryProjectCard } from "@/components/LuxuryProjectCard";
import { ArchitecturalStackLayers } from "@/components/ArchitecturalStackLayers";
import { MarqueeSpotlightSkills } from "@/components/MarqueeSpotlightSkills";
import { ConnectedTechTree } from "@/components/ConnectedTechTree";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { KineticHeading } from "@/components/KineticHeading";
import { ScrollCameraSection } from "@/components/ScrollCameraSection";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Copy,
  Check,
  Github,
  Linkedin,
  Send,
  MessageCircle,
  MapPin,
  Sparkles,
  Layers,
  Tv,
  GitBranch,
  Briefcase,
  Code2,
  ShieldCheck,
  Mail,
  Phone,
  CheckCircle2,
  Search,
} from "lucide-react";

export default function HomePage() {
  const {
    lang,
    data,
    accent,
    setAccent,
    setCommandOpen,
  } = useApp();

  const p = data?.profile;
  const projects = data?.projects || [];
  const skills = data?.skills || [];
  const experiences = data?.experiences || [];

  const [copied, setCopied] = useState(false);
  const [skillView, setSkillView] = useState<"layers" | "spotlight" | "tree">(
    "layers"
  );

  // Embedded Contact Studio state
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const name = p
    ? lang === "ar"
      ? p.name_ar
      : p.name_en
    : lang === "ar"
    ? "علي المنصور"
    : "Ali Al-Mansour";

  const title = p
    ? lang === "ar"
      ? p.title_ar
      : p.title_en
    : lang === "ar"
    ? "مهندس برمجيات ومطور Full-Stack"
    : "Full-Stack Software Engineer";

  const location = p
    ? lang === "ar"
      ? p.location_ar
      : p.location_en
    : lang === "ar"
    ? "الرياض / العمل عن بُعد"
    : "Riyadh / Remote";

  const email = p?.email || "ali.mansour.dev@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender_name: senderName,
          sender_email: senderEmail,
          subject,
          message,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
        setSenderName("");
        setSenderEmail("");
        setSubject("");
        setMessage("");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const DirectionalArrow = lang === "ar" ? ArrowLeft : ArrowRight;

  const accents: Array<{ id: AccentTheme; labelAr: string; labelEn: string; dot: string }> = [
    { id: "indigo", labelAr: "نيلي ملكي", labelEn: "Indigo", dot: "bg-indigo-400" },
    { id: "emerald", labelAr: "زمردي", labelEn: "Emerald", dot: "bg-emerald-400" },
    { id: "titanium", labelAr: "تيتانيوم", labelEn: "Titanium", dot: "bg-slate-300" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-6 sm:pt-10 pb-20">
      {/* SCENE 01: EXECUTIVE HERO WITH 3D TILT PORTRAIT & LIVE ACCENT CUSTOMIZER */}
      <motion.section
        initial={{ opacity: 0, y: 22, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="cinema-card p-6 sm:p-10 lg:p-14 relative overflow-hidden"
      >
        {/* Top Interactive Ribbon: Status + Live Accent Color Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 dark:border-white/[0.08] pb-5 mb-8">
          <div className="inline-flex flex-wrap items-center gap-3 rounded-full border border-slate-200/80 bg-white/80 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-slate-700 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-200">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>
                {lang === "ar"
                  ? "متاح للمشاريع البرمجية والأنظمة المتكاملة"
                  : "Available for Select Engineering Projects"}
              </span>
            </span>
            <span className="opacity-30">|</span>
            <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-theme-accent" />
              {location}
            </span>
          </div>

          {/* Live Accent Switcher Pills */}
          <div className="flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-100/80 p-1 dark:border-white/[0.08] dark:bg-white/[0.04]">
            <span className="px-2.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {lang === "ar" ? "لون الهوية:" : "Accent:"}
            </span>
            {accents.map((acc) => {
              const active = accent === acc.id;
              return (
                <button
                  key={acc.id}
                  type="button"
                  onClick={() => setAccent(acc.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                    active
                      ? "bg-slate-900 text-white shadow-sm dark:bg-white dark:text-slate-950"
                      : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  <span className={`h-2 w-2 rounded-full ${acc.dot}`} />
                  <span>{lang === "ar" ? acc.labelAr : acc.labelEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Content Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3.5">
              <p className="text-sm sm:text-base font-bold text-theme-accent tracking-wide">
                {name} — {title}
              </p>

              <KineticHeading
                as="h1"
                text={
                  lang === "ar"
                    ? "أُصمّم وأبني منصات ويب متكاملة تجمع بين قوة المعمارية البرمجية وفخامة التجربة البصرية."
                    : "Architecting full-stack digital platforms where resilient engineering meets cinematic craft."
                }
                className="text-3xl sm:text-4xl lg:text-[45px] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.48] sm:leading-[1.42]"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300/90 leading-[1.9] max-w-2xl"
            >
              {lang === "ar"
                ? "أعمل على تطوير الأنظمة وتطبيقات الويب من الفكرة إلى الإطلاق — من تصميم قواعد البيانات والـ APIs الآمنة إلى بناء واجهات عصرية سريعة الاستجابة على كافة الأجهزة."
                : "From relational database architecture and secure APIs to responsive, fluid interfaces across mobile, tablet, and desktop."}
            </motion.p>

            {/* Primary Actions + Smart Command Palette Trigger */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#featured-works"
                className="btn-cinema-primary inline-flex items-center gap-2.5 rounded-2xl px-7 py-4 text-sm font-bold"
              >
                <span>
                  {lang === "ar" ? "استكشف معرض الأعمال" : "Explore Featured Works"}
                </span>
                <DirectionalArrow className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/80 px-5 py-4 text-sm font-semibold text-slate-800 transition hover:bg-white dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-white dark:hover:bg-white/[0.09]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    <span className="text-emerald-600 dark:text-emerald-400">
                      {lang === "ar" ? "تم نسخ البريد!" : "Email Copied!"}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-slate-400" />
                    <span>{lang === "ar" ? "نسخ البريد الإلكتروني" : "Copy Email"}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setCommandOpen(true)}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-slate-100/80 px-4 py-4 text-xs font-bold text-slate-700 transition hover:bg-slate-200/80 dark:border-white/[0.09] dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.08]"
              >
                <Search className="h-3.5 w-3.5 text-theme-accent" />
                <span>{lang === "ar" ? "لوحة الأوامر" : "Commands"}</span>
                <kbd className="rounded bg-white/80 px-1.5 py-0.5 font-mono text-[10px] dark:bg-black/50" dir="ltr">
                  Ctrl+K
                </kbd>
              </button>
            </div>

            {/* Social Links & Core Stack Pills */}
            <div className="pt-6 border-t border-slate-200/70 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2" dir="ltr">
                {["Next.js 15", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Tailwind"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-200/90 bg-slate-100/80 px-3 py-1 text-xs font-medium text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  )
                )}
              </div>

              <div className="flex items-center gap-2.5">
                {[
                  { icon: Github, href: p?.github_url || "https://github.com", label: "GitHub" },
                  { icon: Linkedin, href: p?.linkedin_url || "https://linkedin.com", label: "LinkedIn" },
                  { icon: Send, href: p?.telegram_url || "https://t.me", label: "Telegram" },
                  { icon: MessageCircle, href: p?.whatsapp_url || "https://wa.me", label: "WhatsApp" },
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-700 transition hover:-translate-y-0.5 hover:text-slate-950 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/[0.12]"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 3D Tilt Photorealistic Studio Portrait Column (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[380px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-indigo-500/20 via-sky-500/15 to-transparent blur-2xl"
              />

              <Tilt3DCard intensity={9}>
                <div className="relative rounded-[30px] border border-slate-200/90 bg-white/90 p-3 shadow-2xl dark:border-white/[0.14] dark:bg-[#0d1220]/90">
                  <div className="relative aspect-[3/3.7] w-full overflow-hidden rounded-[22px] bg-slate-950">
                    <img
                      src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/hero-portrait.png?v=2`}
                      alt={name}
                      className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </div>

                  <div className="absolute -bottom-4 inset-x-6 flex items-center justify-between rounded-2xl border border-slate-200/90 bg-white/95 backdrop-blur-xl px-5 py-3 shadow-xl dark:border-white/[0.12] dark:bg-[#111728]/95">
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white">
                        {name}
                      </p>
                      <p className="text-[11px] font-medium text-theme-accent">
                        {p?.badge_text || "Full-Stack Architect"}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {lang === "ar" ? "متصل" : "Verified"}
                    </span>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </div>
      </motion.section>

      {/* SCENE 02: 3D SCROLL CAMERA STATS BAR */}
      <ScrollCameraSection className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-5">
        {[
          {
            val: p?.projects_count ?? 16,
            prefix: "+",
            labelAr: "مشاريع وأنظمة مكتملة",
            labelEn: "Completed Systems",
          },
          {
            val: p?.years_experience ?? 4,
            prefix: "+",
            labelAr: "سنوات الخبرة العملية",
            labelEn: "Years of Experience",
          },
          {
            val: p?.clients_count ?? 11,
            prefix: "+",
            labelAr: "عملاء وشركاء نجاح",
            labelEn: "Clients & Partners",
          },
          {
            val: 99,
            prefix: "%",
            labelAr: "كفاءة واستقرار الأنظمة",
            labelEn: "System Uptime & Quality",
          },
        ].map((stat, idx) => (
          <div
            key={idx}
            className="cinema-card cinema-card-hover p-6 sm:p-7 text-center"
          >
            <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              <AnimatedCounter value={stat.val} prefix={stat.prefix} />
            </div>
            <p className="mt-2 text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
              {lang === "ar" ? stat.labelAr : stat.labelEn}
            </p>
          </div>
        ))}
      </ScrollCameraSection>

      {/* SCENE 03: WIDESCREEN PROJECTS SHOWCASE WITH INTERACTIVE CASE STUDY MODAL */}
      <ScrollCameraSection className="mt-24">
        <div id="featured-works" className="scroll-mt-28">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-theme-accent">
                <Sparkles className="h-3.5 w-3.5" />
                <span>
                  {lang === "ar"
                    ? "الفصل الأول // معرض الأعمال ودراسات الحالة"
                    : "CHAPTER 01 // FEATURED PRODUCTIONS & CASE STUDIES"}
                </span>
              </div>
              <KineticHeading
                as="h2"
                text={
                  lang === "ar"
                    ? "أنظمة ومنصات قمت بتصميمها وتطويرها"
                    : "Signature Production Systems"
                }
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white"
              />
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                {lang === "ar"
                  ? "اضغط على أي مشروع أو زر (دراسة الحالة) لفتح النافذة التفصيلية للمشكلة البرمجية والحل المعماري."
                  : "Click any project card or 'Case Study' button to open its architectural breakdown modal."}
              </p>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white shrink-0"
            >
              <span>{lang === "ar" ? "الأرشيف الكامل للمشاريع" : "Full Projects Archive"}</span>
              <DirectionalArrow className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.slice(0, 4).map((proj, idx) => (
              <LuxuryProjectCard
                key={proj.id}
                project={proj}
                index={idx}
                lang={lang}
              />
            ))}
          </div>
        </div>
      </ScrollCameraSection>

      {/* SCENE 04: MULTI-MODE INTERACTIVE SKILLS ARSENAL */}
      <ScrollCameraSection className="mt-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-theme-accent">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {lang === "ar"
                  ? "الفصل الثاني // المعمارية والتقنيات"
                  : "CHAPTER 02 // TECHNICAL ARCHITECTURE"}
              </span>
            </div>
            <KineticHeading
              as="h2"
              text={
                lang === "ar"
                  ? "ترسانة التقنيات عبر طبقات النظام الأربعة"
                  : "Core Full-Stack Engineering Arsenal"
              }
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white"
            />
          </div>

          {/* Live 3-Mode Skills View Switcher Right on Home Page */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white/80 p-1.5 backdrop-blur-xl dark:border-white/[0.08] dark:bg-white/[0.04] self-start lg:self-auto">
            {(
              [
                { id: "layers", labelAr: "الطبقات المعمارية", labelEn: "Layers", icon: Layers },
                { id: "spotlight", labelAr: "الشريط السينمائي", labelEn: "Spotlight", icon: Tv },
                { id: "tree", labelAr: "شجرة الترابط", labelEn: "Tech Tree", icon: GitBranch },
              ] as const
            ).map((opt) => {
              const Icon = opt.icon;
              const active = skillView === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSkillView(opt.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all ${
                    active
                      ? "bg-slate-900 text-white shadow-md dark:bg-white dark:text-slate-950"
                      : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? opt.labelAr : opt.labelEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        {skillView === "layers" && (
          <ArchitecturalStackLayers skills={skills} lang={lang} />
        )}
        {skillView === "spotlight" && (
          <MarqueeSpotlightSkills skills={skills} lang={lang} />
        )}
        {skillView === "tree" && (
          <ConnectedTechTree skills={skills} lang={lang} />
        )}
      </ScrollCameraSection>

      {/* SCENE 05: ENGINEERING METHODOLOGY & CAREER EXPERIENCE */}
      <ScrollCameraSection className="mt-24 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-theme-accent">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {lang === "ar"
                  ? "الفصل الثالث // المنهجية الهندسية والمسيرة"
                  : "CHAPTER 03 // METHODOLOGY & CAREER"}
              </span>
            </div>
            <KineticHeading
              as="h2"
              text={
                lang === "ar"
                  ? "كيف أحوّل الفكرة إلى نظام يعمل في بيئة الإنتاج"
                  : "From Architectural Blueprint to Production"
              }
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white"
            />
          </div>

          <Link
            href="/who-am-i"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
          >
            <span>{lang === "ar" ? "اقرأ القصة الكاملة" : "Full Story"}</span>
            <DirectionalArrow className="h-4 w-4" />
          </Link>
        </div>

        {/* 3 Methodology Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              num: "01",
              icon: Layers,
              titleAr: "التحليل ونمذجة قواعد البيانات",
              titleEn: "Discovery & Schema Modeling",
              descAr:
                "تصميم مخطط قاعدة البيانات العلائقية، تحديد تدفق البيانات، ووضع عقود الـ API قبل كتابة الكود لضمان عدم وجود اختناقات مستقبلية.",
              descEn:
                "Designing normalized database schemas, data flow boundaries, and strict API contracts before implementation.",
            },
            {
              num: "02",
              icon: Code2,
              titleAr: "تطوير معياري آمن الأنواع (Type-Safe)",
              titleEn: "Type-Safe Full-Stack Engineering",
              descAr:
                "بناء الواجهة الأمامية والخلفية باستخدام TypeScript الصارم مع فصل واضح بين طبقة العرض، منطق الأعمال، وقاعدة البيانات.",
              descEn:
                "End-to-end TypeScript across client and server with clean separation between UI, domain logic, and persistence.",
            },
            {
              num: "03",
              icon: ShieldCheck,
              titleAr: "فحص الأداء، الأمان، والتجاوب",
              titleEn: "Security, Latency & Multi-Device QA",
              descAr:
                "اختبار سرعة الاستجابة، تأمين الصلاحيات (RBAC)، والتأكد من عمل الواجهات بسلاسة تامة على الجوال والتابلت والشاشات المكتبية.",
              descEn:
                "Auditing query latency, hardening authentication boundaries, and verifying responsiveness across mobile and desktop.",
            },
          ].map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="cinema-card cinema-card-hover p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs font-bold text-theme-accent">
                      PHASE // {step.num}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200/80 bg-slate-50 text-slate-900 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                    {lang === "ar" ? step.titleAr : step.titleEn}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300/90 leading-[1.85]">
                    {lang === "ar" ? step.descAr : step.descEn}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Career Timeline Cards */}
        {experiences.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="cinema-card cinema-card-hover p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-theme-accent">
                    <Briefcase className="h-4 w-4" />
                    {lang === "ar" ? exp.company_ar : exp.company_en}
                  </span>
                  <span className="rounded-full border border-slate-200/80 bg-slate-100/80 px-3 py-1 font-mono text-xs text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-slate-300">
                    {lang === "ar" ? exp.period_ar : exp.period_en}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {lang === "ar" ? exp.role_ar : exp.role_en}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300/90 leading-[1.85]">
                  {lang === "ar" ? exp.description_ar : exp.description_en}
                </p>
              </div>
            ))}
          </div>
        )}
      </ScrollCameraSection>

      {/* SCENE 06: EMBEDDED DIRECT CONTACT & COLLABORATION STUDIO */}
      <ScrollCameraSection className="mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 cinema-card p-7 sm:p-9 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-100/80 px-3.5 py-1 text-xs font-semibold text-slate-700 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {lang === "ar"
                ? "الفصل الرابع // تواصل مباشر"
                : "CHAPTER 04 // DIRECT COLLABORATION"}
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-snug">
              {lang === "ar"
                ? "لنتحدث عن بناء مشروعك أو نظامك القادم"
                : "Let’s Architect Your Next Digital Platform"}
            </h2>

            <p className="text-sm text-slate-600 dark:text-slate-300/90 leading-relaxed">
              {lang === "ar"
                ? "أرسل رسالتك مباشرة من هنا وستُحفظ فوراً في قاعدة البيانات وتظهر في لوحة التحكم."
                : "Send a message directly below—it is persisted immediately to the SQLite database."}
            </p>

            <div className="space-y-3.5 pt-2">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 flex items-center justify-between dark:border-white/[0.08] dark:bg-white/[0.03]">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-theme-accent" />
                  <span className="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                    {email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="rounded-full border border-slate-200/80 bg-white p-2 text-slate-600 shadow-sm dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-slate-200"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 flex items-center gap-3 dark:border-white/[0.08] dark:bg-white/[0.03]">
                <Phone className="h-4 w-4 text-theme-accent" />
                <span dir="ltr" className="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                  {p?.phone || "+966 50 123 4567"}
                </span>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 flex items-center gap-3 dark:border-white/[0.08] dark:bg-white/[0.03]">
                <MapPin className="h-4 w-4 text-theme-accent" />
                <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                  {location}
                </span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleContactSubmit}
            className="lg:col-span-7 cinema-card p-7 sm:p-9 space-y-5"
          >
            {submitted && (
              <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>
                  {lang === "ar"
                    ? "تم إرسال رسالتك وحفظها في قاعدة البيانات بنجاح!"
                    : "Your message has been received and stored!"}
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  {lang === "ar" ? "الاسم الكامل *" : "Your Name *"}
                </label>
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder={lang === "ar" ? "الاسم أو الجهة" : "Full Name"}
                  className="w-full rounded-2xl border border-slate-200/90 bg-white/80 px-4 py-3 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                  {lang === "ar" ? "البريد الإلكتروني *" : "Email Address *"}
                </label>
                <input
                  type="email"
                  required
                  dir="ltr"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full rounded-2xl border border-slate-200/90 bg-white/80 px-4 py-3 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {lang === "ar" ? "الموضوع" : "Subject"}
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={
                  lang === "ar"
                    ? "تطوير منصة ويب / مشروع جديد"
                    : "Project Inquiry / Engineering Role"
                }
                className="w-full rounded-2xl border border-slate-200/90 bg-white/80 px-4 py-3 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {lang === "ar" ? "تفاصيل الرسالة *" : "Message *"}
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === "ar"
                    ? "اكتب تفاصيل المشروع أو استفسارك هنا..."
                    : "Tell me about your project scope and timeline..."
                }
                className="w-full rounded-2xl border border-slate-200/90 bg-white/80 px-4 py-3 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-cinema-primary inline-flex items-center justify-center gap-2 rounded-2xl px-8 py-4 text-sm font-bold disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              <span>
                {submitting
                  ? lang === "ar"
                    ? "جاري الإرسال..."
                    : "Sending..."
                  : lang === "ar"
                  ? "إرسال الرسالة الآن"
                  : "Send Message"}
              </span>
            </button>
          </form>
        </div>
      </ScrollCameraSection>
    </div>
  );
}
