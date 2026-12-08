"use client";

import React, { useMemo, useState } from "react";
import { useApp } from "@/context/AppContext";
import { LuxuryProjectCard } from "@/components/LuxuryProjectCard";
import {
  PROJECT_FILTER_CATEGORIES,
  CATEGORY_LABELS,
  normalizePortfolioList,
  portfolioProjectToDbShape,
  type ProjectCategoryFilter,
} from "@/lib/projectsPortfolio";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Code2,
  Palette,
  Layers,
  FolderOpen,
} from "lucide-react";

type ShowcaseView = "software" | "company-profiles";

export default function ProjectsPage() {
  const { lang, data, loading } = useApp();
  const dbProjects = data?.projects || [];

  const [activeView, setActiveView] = useState<ShowcaseView>("software");
  const [filter, setFilter] = useState<ProjectCategoryFilter>("ALL");

  const { softwareProjects, companyProfiles } = useMemo(
    () => normalizePortfolioList(dbProjects, lang),
    [dbProjects, lang]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: softwareProjects.length };
    for (const cat of PROJECT_FILTER_CATEGORIES) {
      if (cat === "ALL") continue;
      counts[cat] = softwareProjects.filter((proj) =>
        proj.categories.includes(cat)
      ).length;
    }
    return counts;
  }, [softwareProjects]);

  const filteredSoftware = useMemo(() => {
    if (filter === "ALL") return softwareProjects;
    return softwareProjects.filter((proj) => proj.categories.includes(filter));
  }, [filter, softwareProjects]);

  const designSpecialties =
    lang === "ar"
      ? [
          "بروفايلات الشركات والمؤسسات",
          "التصاميم التعريفية",
          "البروشورات",
          "العروض التقديمية",
          "التصاميم التسويقية",
        ]
      : [
          "Corporate & Company Profiles",
          "Editorial Brand Decks",
          "Print & Digital Brochures",
          "Executive Presentations",
          "Marketing Campaigns",
        ];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-5 sm:pt-6 pb-14 space-y-5 sm:space-y-6">
      {/* HERO HEADER + SECTION SWITCHER + HORIZONTAL FILTER PILLS */}
      <section className="cinema-card p-5 sm:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-theme-accent">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {lang === "ar"
                  ? "معرض الأعمال والمشاريع"
                  : "FULL-STACK PORTFOLIO SHOWCASE"}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {activeView === "software"
                ? lang === "ar"
                  ? "الأنظمة والتطبيقات البرمجية"
                  : "Engineering Systems & Production Apps"
                : "Company Profiles & Graphic Design"}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300/90 leading-relaxed">
              {activeView === "software"
                ? lang === "ar"
                  ? "استعرض مشاريع تطوير مواقع الويب، تطبيقات الموبايل، لوحات التحكم، والأنظمة الخلفية مع تفاصيل الدور والتقنيات المستخدمة."
                  : "Explore web platforms, mobile apps, operational dashboards, backend APIs, and UI/UX engineering case studies."
                : lang === "ar"
                ? "قسم مستقل مخصص لبروفايلات الشركات والمؤسسات، التصاميم التعريفية، البروشورات، العروض التقديمية، والتصاميم التسويقية."
                : "Dedicated showcase for company profiles, brochures, presentations, brand decks, and marketing visuals."}
            </p>
          </div>

          {/* Dedicated Section Tabs (Software Development vs Company Profiles & Graphic Design) */}
          <div
            role="tablist"
            aria-label={lang === "ar" ? "أقسام المعرض" : "Portfolio sections"}
            className="inline-flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200/80 bg-slate-100/80 p-1.5 dark:border-white/[0.08] dark:bg-white/[0.04] self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeView === "software"}
              onClick={() => setActiveView("software")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                activeView === "software"
                  ? "bg-slate-900 text-white shadow-md dark:bg-white dark:text-slate-950"
                  : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>
                {lang === "ar" ? "تطوير البرمجيات" : "Software Projects"}
              </span>
              <span className="font-mono text-[10px] opacity-75">
                ({softwareProjects.length})
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeView === "company-profiles"}
              onClick={() => setActiveView("company-profiles")}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                activeView === "company-profiles"
                  ? "bg-slate-900 text-white shadow-md dark:bg-white dark:text-slate-950"
                  : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              <Palette className="h-3.5 w-3.5" />
              <span>Company Profiles &amp; Graphic Design</span>
              {companyProfiles.length > 0 && (
                <span className="font-mono text-[10px] opacity-75">
                  ({companyProfiles.length})
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Horizontal Filter Pills for Software Categories (Never uses dropdowns) */}
        {activeView === "software" && (
          <div
            role="group"
            aria-label={lang === "ar" ? "تصنيفات المشاريع" : "Project categories"}
            className="pt-5 border-t border-slate-200/70 dark:border-white/[0.08] flex flex-wrap items-center gap-2"
          >
            {PROJECT_FILTER_CATEGORIES.map((cat) => {
              const active = filter === cat;
              const label = CATEGORY_LABELS[cat][lang];
              const count = categoryCounts[cat] ?? 0;

              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(cat)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                    active
                      ? "bg-slate-900 text-white shadow-md scale-[1.02] dark:bg-white dark:text-slate-950"
                      : "border border-slate-200/90 bg-white/80 text-slate-700 hover:border-slate-300 hover:text-slate-950 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300 dark:hover:bg-white/[0.09] dark:hover:text-white"
                  }`}
                >
                  <span>{label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                      active
                        ? "bg-white/20 text-white dark:bg-slate-900/15 dark:text-slate-950"
                        : "bg-slate-200/70 text-slate-600 dark:bg-white/10 dark:text-slate-300"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* SOFTWARE DEVELOPMENT PROJECTS GRID */}
      {activeView === "software" && (
        <section aria-label={lang === "ar" ? "المشاريع البرمجية" : "Software Projects"}>
          {loading && dbProjects.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {[0, 1].map((n) => (
                <div
                  key={n}
                  className="cinema-card p-5 space-y-4 animate-pulse"
                >
                  <div className="aspect-[16/10] w-full rounded-[22px] bg-slate-200/70 dark:bg-white/[0.06]" />
                  <div className="h-6 w-2/3 rounded-xl bg-slate-200/70 dark:bg-white/[0.08]" />
                  <div className="h-4 w-full rounded-xl bg-slate-200/60 dark:bg-white/[0.05]" />
                </div>
              ))}
            </div>
          ) : filteredSoftware.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredSoftware.map((proj, idx) => (
                  <motion.div
                    key={proj.slug}
                    layout
                    initial={{ opacity: 0, y: 14, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <LuxuryProjectCard
                      project={portfolioProjectToDbShape(proj)}
                      portfolio={proj}
                      index={idx}
                      lang={lang}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="cinema-card p-10 sm:p-14 text-center space-y-4"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/80 bg-slate-100 text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                <FolderOpen className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {lang === "ar"
                    ? "لا توجد مشاريع ضمن هذا التصنيف حالياً"
                    : "No projects in this category yet"}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {lang === "ar"
                    ? `لم تُضف مشاريع مصنفة تحت «${CATEGORY_LABELS[filter].ar}» بعد.`
                    : `No works tagged under "${CATEGORY_LABELS[filter].en}" have been added yet.`}
                </p>
              </div>
              {filter !== "ALL" && (
                <button
                  type="button"
                  onClick={() => setFilter("ALL")}
                  className="btn-cinema-primary inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-xs font-bold"
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "عرض الكل" : "Show All Projects"}</span>
                </button>
              )}
            </motion.div>
          )}
        </section>
      )}

      {/* INDEPENDENT SECTION: COMPANY PROFILES & GRAPHIC DESIGN (Never mixed with software projects) */}
      <section
        id="company-profiles"
        aria-labelledby="company-profiles-heading"
        className="pt-4 border-t border-slate-200/70 dark:border-white/[0.08] space-y-4 sm:space-y-5"
      >
        <div className="cinema-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-theme-accent">
              <Palette className="h-3.5 w-3.5" />
              <span>
                {lang === "ar"
                  ? "قسم مستقل // الهوية والعروض البصرية"
                  : "STANDALONE SECTION // VISUAL IDENTITY & EDITORIAL"}
              </span>
            </div>
            <h2
              id="company-profiles-heading"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white"
            >
              Company Profiles &amp; Graphic Design
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300/90 leading-relaxed">
              {lang === "ar"
                ? "مساحة مخصصة ومنفصلة عن مشاريع البرمجة لاستعراض بروفايلات الشركات والمؤسسات، التصاميم التعريفية، البروشورات، العروض التقديمية، والتصاميم التسويقية."
                : "A dedicated space kept separate from software systems for corporate profiles, editorial branding, brochures, pitch decks, and marketing visuals."}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 max-w-md">
            {designSpecialties.map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-200/90 bg-slate-100/80 px-3 py-1.5 text-[11px] font-semibold text-slate-700 dark:border-white/[0.09] dark:bg-white/[0.04] dark:text-slate-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {companyProfiles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {companyProfiles.map((work, idx) => (
              <LuxuryProjectCard
                key={work.slug}
                project={portfolioProjectToDbShape(work)}
                portfolio={work}
                index={idx}
                lang={lang}
              />
            ))}
          </div>
        ) : (
          <div className="cinema-card p-8 sm:p-10 text-center space-y-2">
            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
              {lang === "ar"
                ? "لم تُضف أعمال بروفايلات شركات أو تصاميم جرافيك بعد"
                : "No company profiles or graphic design works added yet"}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === "ar"
                ? "الأعمال المضافة لهذا القسم تظهر هنا بشكل مستقل تماماً عن مشاريع تطوير البرمجيات."
                : "Works added to this section appear here completely separate from software engineering projects."}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
