"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { LuxuryProjectCard } from "@/components/LuxuryProjectCard";
import { Sparkles } from "lucide-react";

export default function ProjectsPage() {
  const { lang, data, loading } = useApp();
  const projects = data?.projects || [];
  const [filter, setFilter] = useState<string>("ALL");

  const categories = ["ALL", "Full-Stack", "Backend & API", "DevTools"];
  const filtered =
    filter === "ALL"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-16">
      <div className="cinema-card p-7 sm:p-10 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-theme-accent">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{lang === "ar" ? "معرض الأعمال والمشاريع" : "FEATURED WORKS"}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            {lang === "ar"
              ? "الأنظمة والمنصات التي قمت بتطويرها"
              : "Production Platforms & Case Studies"}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300/90 leading-relaxed">
            {lang === "ar"
              ? "مجموعة من تطبيقات الويب المتكاملة والأنظمة السحابية المصممة بأعلى معايير الأداء وتجربة المستخدم."
              : "A curated showcase of full-stack web platforms and cloud systems built for scale."}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = filter === cat;
            const label =
              cat === "ALL"
                ? lang === "ar"
                  ? "الكل"
                  : "All Projects"
                : cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                    : "border border-slate-200/80 bg-white/80 text-slate-600 hover:text-slate-950 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((proj, idx) => (
            <LuxuryProjectCard
              key={proj.id}
              project={proj}
              index={idx}
              lang={lang}
            />
          ))}
        </div>
      ) : !loading ? (
        <div className="cinema-card p-12 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
          {lang === "ar" ? "لا توجد مشاريع مضافة حالياً." : "No projects added yet."}
        </div>
      ) : null}
    </div>
  );
}
