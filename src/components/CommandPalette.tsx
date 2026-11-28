"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp, AccentTheme } from "@/context/AppContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Home,
  User,
  FolderKanban,
  Cpu,
  Mail,
  SlidersHorizontal,
  Moon,
  Sun,
  Globe,
  Copy,
  Check,
  Palette,
  Sparkles,
  X,
  ArrowUpLeft,
  ArrowUpRight,
} from "lucide-react";

export function CommandPalette() {
  const router = useRouter();
  const {
    lang,
    toggleLang,
    theme,
    toggleTheme,
    accent,
    setAccent,
    data,
    commandOpen,
    setCommandOpen,
    setActiveCaseStudy,
  } = useApp();

  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  const projects = data?.projects || [];
  const email = data?.profile?.email || "ali.mansour.dev@gmail.com";
  const DirArrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;

  const closeAndRun = (fn: () => void) => {
    fn();
    setCommandOpen(false);
    setQuery("");
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(email);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      setCommandOpen(false);
    }, 900);
  };

  const navActions = [
    {
      id: "nav-home",
      titleAr: "الانتقال إلى الواجهة الرئيسية (الرحلة الكاملة)",
      titleEn: "Go to Home (Complete Experience)",
      icon: Home,
      action: () => closeAndRun(() => router.push("/")),
    },
    {
      id: "nav-about",
      titleAr: "من أنا والمسيرة المهنية",
      titleEn: "About Me & Career Timeline",
      icon: User,
      action: () => closeAndRun(() => router.push("/who-am-i")),
    },
    {
      id: "nav-projects",
      titleAr: "معرض الأعمال والمشاريع",
      titleEn: "Projects & Case Studies Archive",
      icon: FolderKanban,
      action: () => closeAndRun(() => router.push("/projects")),
    },
    {
      id: "nav-skills",
      titleAr: "الترسانة التقنية وطرق العرض الثلاث",
      titleEn: "Technical Arsenal (3 Interactive Views)",
      icon: Cpu,
      action: () => closeAndRun(() => router.push("/skills")),
    },
    {
      id: "nav-contact",
      titleAr: "استوديو التواصل المباشر",
      titleEn: "Direct Contact Studio",
      icon: Mail,
      action: () => closeAndRun(() => router.push("/contact")),
    },
    {
      id: "nav-admin",
      titleAr: "فتح لوحة التحكم وإدارة المحتوى (Admin)",
      titleEn: "Open Admin Control Dashboard",
      icon: SlidersHorizontal,
      action: () => closeAndRun(() => router.push("/admin")),
    },
  ];

  const accents: Array<{ id: AccentTheme; labelAr: string; labelEn: string; dotClass: string }> = [
    {
      id: "indigo",
      labelAr: "هوية النيلي الملكي (Royal Indigo)",
      labelEn: "Royal Indigo Accent",
      dotClass: "bg-indigo-500",
    },
    {
      id: "emerald",
      labelAr: "هوية الزمردي السيبراني (Cyber Emerald)",
      labelEn: "Cyber Emerald Accent",
      dotClass: "bg-emerald-500",
    },
    {
      id: "titanium",
      labelAr: "هوية التيتانيوم الفضي (Pure Titanium)",
      labelEn: "Pure Titanium Accent",
      dotClass: "bg-slate-400",
    },
  ];

  const q = query.trim().toLowerCase();

  const filteredNav = navActions.filter(
    (item) =>
      !q ||
      item.titleAr.toLowerCase().includes(q) ||
      item.titleEn.toLowerCase().includes(q)
  );

  const filteredProjects = projects.filter(
    (p) =>
      !q ||
      p.title_ar.toLowerCase().includes(q) ||
      p.title_en.toLowerCase().includes(q) ||
      p.tags.toLowerCase().includes(q)
  );

  return (
    <AnimatePresence>
      {commandOpen && (
        <motion.div
          key="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => setCommandOpen(false)}
          className="fixed inset-0 z-[180] flex items-start justify-center bg-black/65 backdrop-blur-md px-4 pt-16 sm:pt-24"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-[28px] border border-slate-200/90 bg-white/95 shadow-2xl backdrop-blur-2xl dark:border-white/[0.14] dark:bg-[#0b101d]/95"
          >
            {/* Top Search Input Bar */}
            <div className="flex items-center gap-3 border-b border-slate-200/80 px-5 py-4 dark:border-white/[0.09]">
              <Search className="h-5 w-5 text-theme-accent shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === "ar"
                    ? "ابحث عن مشروع، قسم، أو أمر سريع... (ESC للإغلاق)"
                    : "Search projects, sections, or quick actions... (ESC to close)"
                }
                className="w-full bg-transparent text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white dark:placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={() => setCommandOpen(false)}
                className="rounded-xl border border-slate-200/80 bg-slate-100/80 p-1.5 text-slate-500 hover:text-slate-900 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-400 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Command Groups */}
            <div className="max-h-[68vh] overflow-y-auto p-4 sm:p-5 space-y-6">
              {/* Group 1: Live Identity Accent & Theme Controls */}
              <div>
                <p className="px-2 mb-2.5 text-[11px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {lang === "ar"
                    ? "تخصيص الهوية البصرية والإجراءات الفورية"
                    : "LIVE IDENTITY & QUICK ACTIONS"}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-2.5">
                  {accents.map((acc) => {
                    const isActive = accent === acc.id;
                    return (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() => setAccent(acc.id)}
                        className={`flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-xs font-bold transition-all ${
                          isActive
                            ? "border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-950"
                            : "border-slate-200/80 bg-slate-50/80 text-slate-700 hover:bg-slate-100 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-300 dark:hover:bg-white/[0.07]"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className={`h-2.5 w-2.5 rounded-full ${acc.dotClass}`} />
                          <span>{lang === "ar" ? acc.labelAr : acc.labelEn}</span>
                        </div>
                        {isActive && <Check className="h-3.5 w-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => closeAndRun(toggleTheme)}
                    className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-200 dark:hover:bg-white/[0.07]"
                  >
                    {theme === "light" ? (
                      <Moon className="h-4 w-4 text-theme-accent" />
                    ) : (
                      <Sun className="h-4 w-4 text-amber-400" />
                    )}
                    <span>
                      {theme === "light"
                        ? lang === "ar"
                          ? "تفعيل الوضع الليلي"
                          : "Switch to Dark Mode"
                        : lang === "ar"
                        ? "تفعيل الوضع النهاري"
                        : "Switch to Light Mode"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => closeAndRun(toggleLang)}
                    className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-200 dark:hover:bg-white/[0.07]"
                  >
                    <Globe className="h-4 w-4 text-theme-accent" />
                    <span>
                      {lang === "ar"
                        ? "التحويل إلى الإنجليزية (EN)"
                        : "Switch to Arabic (عربي)"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-200 dark:hover:bg-white/[0.07]"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Copy className="h-4 w-4 text-theme-accent" />
                    )}
                    <span>
                      {copied
                        ? lang === "ar"
                          ? "تم نسخ الإيميل!"
                          : "Email Copied!"
                        : lang === "ar"
                        ? "نسخ البريد الإلكتروني"
                        : "Copy Direct Email"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Group 2: Project Case Studies Direct Launch */}
              {filteredProjects.length > 0 && (
                <div>
                  <p className="px-2 mb-2 text-[11px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {lang === "ar"
                      ? "فتح دراسة الحالة التفصيلية للمشاريع (Case Studies)"
                      : "OPEN INTERACTIVE PROJECT CASE STUDIES"}
                  </p>
                  <div className="space-y-1.5">
                    {filteredProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() =>
                          closeAndRun(() => {
                            setActiveCaseStudy(proj);
                          })
                        }
                        className="w-full flex items-center justify-between gap-3 rounded-2xl border border-transparent px-3.5 py-3 text-start transition hover:border-slate-200/80 hover:bg-slate-100/80 dark:hover:border-white/[0.08] dark:hover:bg-white/[0.05]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-800 dark:bg-white/[0.06] dark:text-white">
                            <Sparkles className="h-4 w-4 text-theme-accent" />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                              {lang === "ar" ? proj.title_ar : proj.title_en}
                            </p>
                            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                              {proj.category} • {proj.year}
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-700 dark:bg-white/[0.06] dark:text-slate-300 shrink-0">
                          <span>{lang === "ar" ? "دراسة الحالة" : "Case Study"}</span>
                          <DirArrow className="h-3 w-3" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Group 3: Navigation Pages */}
              {filteredNav.length > 0 && (
                <div>
                  <p className="px-2 mb-2 text-[11px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {lang === "ar" ? "التنقل السريع بين الصفحات" : "NAVIGATION"}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {filteredNav.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={item.action}
                          className="flex items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/[0.06]"
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon className="h-4 w-4 text-theme-accent" />
                            <span>
                              {lang === "ar" ? item.titleAr : item.titleEn}
                            </span>
                          </div>
                          <DirArrow className="h-3.5 w-3.5 opacity-50" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Footer Shortcut Hint */}
            <div className="border-t border-slate-200/80 bg-slate-50/80 px-5 py-3 flex items-center justify-between text-[11px] text-slate-500 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-slate-400">
              <div className="flex items-center gap-2">
                <Palette className="h-3.5 w-3.5 text-theme-accent" />
                <span>
                  {lang === "ar"
                    ? "لوحة الأوامر الذكية وتخصيص الهوية الفوري"
                    : "Interactive Command Center & Theme Studio"}
                </span>
              </div>
              <span className="font-mono" dir="ltr">
                Ctrl + K / ESC
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
