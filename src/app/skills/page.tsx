"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { ArchitecturalStackLayers } from "@/components/ArchitecturalStackLayers";
import { MarqueeSpotlightSkills } from "@/components/MarqueeSpotlightSkills";
import { ConnectedTechTree } from "@/components/ConnectedTechTree";
import { Layers, Sparkles, GitBranch, Tv } from "lucide-react";

export default function SkillsPage() {
  const { lang, data } = useApp();
  const skills = data?.skills || [];
  const [viewMode, setViewMode] = useState<"layers" | "spotlight" | "tree">(
    "layers"
  );

  const viewOptions = [
    {
      id: "layers",
      labelAr: "الطبقات المعمارية",
      labelEn: "Architectural Layers",
      icon: Layers,
    },
    {
      id: "spotlight",
      labelAr: "منصة العرض والشريط المتحرك",
      labelEn: "Spotlight & Marquee",
      icon: Tv,
    },
    {
      id: "tree",
      labelAr: "شجرة الترابط",
      labelEn: "Connected Tree",
      icon: GitBranch,
    },
  ] as const;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-20">
      {/* Top Cinematic Header with View Switcher */}
      <div className="cinema-card p-7 sm:p-10 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {lang === "ar"
                  ? "الترسانة التقنية والمهارات الهندسية"
                  : "FULL-STACK ENGINEERING ARSENAL"}
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
              {lang === "ar"
                ? "منظومة اللغات، الأطر البرمجية، وقواعد البيانات"
                : "Languages, Frameworks & Cloud Infrastructure"}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300/90 leading-relaxed">
              {lang === "ar"
                ? "مقسمة بتناسق عبر طبقات النظام الأربعة من واجهات المستخدم التفاعلية إلى الخوادم وقواعد البيانات السحابية."
                : "Harmoniously structured across the four core layers of full-stack software engineering."}
            </p>
          </div>

          {/* Interactive View Mode Switcher */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-slate-100/80 p-1.5 dark:border-white/[0.08] dark:bg-white/[0.04] self-start lg:self-auto">
            {viewOptions.map((opt) => {
              const Icon = opt.icon;
              const active = viewMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setViewMode(opt.id)}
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
      </div>

      {/* Render Active Skills Presentation */}
      {viewMode === "layers" && (
        <ArchitecturalStackLayers skills={skills} lang={lang} />
      )}
      {viewMode === "spotlight" && (
        <MarqueeSpotlightSkills skills={skills} lang={lang} />
      )}
      {viewMode === "tree" && (
        <ConnectedTechTree skills={skills} lang={lang} />
      )}
    </div>
  );
}
