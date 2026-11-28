"use client";

import React, { useState } from "react";
import type { SkillItem } from "@/lib/db";
import { getTechBrandProfile } from "@/components/TechBrandIcon";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  Server,
  Database,
  Wrench,
  CheckCircle2,
  Sparkles,
  ArrowDown,
} from "lucide-react";

export function ArchitecturalStackLayers({
  skills,
  lang,
  filterCategory = "all",
}: {
  skills: SkillItem[];
  lang: "ar" | "en";
  filterCategory?: string;
}) {
  const [selectedByLayer, setSelectedByLayer] = useState<Record<string, number>>({});

  const layersConfig = [
    {
      id: "frontend",
      num: "01",
      code: "LAYER 01 // CLIENT & UI",
      titleAr: "طبقة الواجهات وتجربة المستخدم",
      titleEn: "Frontend & Interactive UI Layer",
      descAr:
        "بناء واجهات ويب سينمائية سريعة الاستجابة ومتوافقة مع جميع الأجهزة والشاشات.",
      descEn:
        "Crafting fast, accessible, and responsive interfaces across mobile, tablet, and desktop.",
      icon: Layers,
    },
    {
      id: "backend",
      num: "02",
      code: "LAYER 02 // CORE & API",
      titleAr: "طبقة الأنظمة الخلفية والـ APIs",
      titleEn: "Backend Services & API Gateway",
      descAr:
        "تصميم المحركات الخلفية، إدارة الصلاحيات، ومعالجة العمليات المتزامنة بأعلى أمان.",
      descEn:
        "Engineering modular service logic, authentication boundaries, and real-time event pipelines.",
      icon: Server,
    },
    {
      id: "database",
      num: "03",
      code: "LAYER 03 // DATA & CACHE",
      titleAr: "طبقة قواعد البيانات والتخزين",
      titleEn: "Relational Data & In-Memory Cache",
      descAr:
        "نمذجة الجداول العلائقية، فهرسة الاستعلامات، والتخزين المؤقت فائق السرعة.",
      descEn:
        "Normalized relational schemas, type-safe ORM migrations, and sub-millisecond caching.",
      icon: Database,
    },
    {
      id: "devops",
      num: "04",
      code: "LAYER 04 // CLOUD & OPS",
      titleAr: "طبقة السحابة والأتمتة والنشر",
      titleEn: "Cloud Infrastructure & CI/CD",
      descAr:
        "تجهيز الحاويات السحابية وأتمتة الفحص والنشر المستمر لضمان استقرار المنصة.",
      descEn:
        "Containerized workloads, automated testing workflows, and zero-downtime cloud delivery.",
      icon: Wrench,
    },
  ];

  const visibleLayers =
    filterCategory === "all"
      ? layersConfig
      : layersConfig.filter((l) => l.id === filterCategory);

  return (
    <div className="space-y-4">
      {visibleLayers.map((layer, layerIdx) => {
        const layerSkills = skills.filter((s) => s.category === layer.id);
        if (layerSkills.length === 0) return null;

        const activeSkillId = selectedByLayer[layer.id] ?? layerSkills[0].id;
        const activeSkill =
          layerSkills.find((s) => s.id === activeSkillId) || layerSkills[0];
        const activeBrand = getTechBrandProfile(
          activeSkill.name,
          activeSkill.category
        );
        const activeSegments = Math.round(
          (Math.min(100, Math.max(40, activeSkill.level)) / 100) * 10
        );
        const LayerIcon = layer.icon;

        return (
          <React.Fragment key={layer.id}>
            <section className="group relative overflow-hidden cinema-card p-6 sm:p-8 lg:p-9 transition-all duration-300">
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Layer Identity Column (4 cols) */}
                <div className="lg:col-span-4 space-y-4 lg:border-e lg:border-slate-200/70 lg:pe-7 dark:lg:border-white/[0.08]">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-slate-100/90 px-3.5 py-1 font-mono text-[11px] font-bold text-slate-700 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-white">
                      {layer.code}
                    </span>
                    <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                      {layerSkills.length} {lang === "ar" ? "تقنيات" : "Nodes"}
                    </span>
                  </div>

                  <div className="flex items-center gap-3.5 pt-1">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-slate-200/90 bg-slate-50 text-theme-accent shadow-sm dark:border-white/[0.1] dark:bg-white/[0.05]">
                      <LayerIcon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
                      {lang === "ar" ? layer.titleAr : layer.titleEn}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300/90 leading-[1.85]">
                    {lang === "ar" ? layer.descAr : layer.descEn}
                  </p>
                </div>

                {/* Interactive Technology Icon Cards + Live Inspector (8 cols) */}
                <div className="lg:col-span-8 space-y-5">
                  {/* Grid of Sculpted Skill Cards with Official Brand Logos */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" dir="ltr">
                    {layerSkills.map((sk) => {
                      const isSelected = sk.id === activeSkill.id;
                      const brand = getTechBrandProfile(sk.name, sk.category);
                      return (
                        <button
                          key={sk.id}
                          type="button"
                          onMouseEnter={() =>
                            setSelectedByLayer((prev) => ({
                              ...prev,
                              [layer.id]: sk.id,
                            }))
                          }
                          onClick={() =>
                            setSelectedByLayer((prev) => ({
                              ...prev,
                              [layer.id]: sk.id,
                            }))
                          }
                          className={`group/pill relative flex items-center justify-between gap-3 rounded-2xl border p-3 text-left transition-all duration-200 ${
                            isSelected
                              ? "border-slate-900 bg-slate-900 text-white shadow-lg dark:border-white dark:bg-white dark:text-slate-950"
                              : "border-slate-200/90 bg-white/85 text-slate-800 hover:border-slate-300 hover:bg-white dark:border-white/[0.09] dark:bg-white/[0.03] dark:text-slate-100 dark:hover:border-white/[0.2] dark:hover:bg-white/[0.07]"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {/* Sculpted Brand Icon Box */}
                            <div
                              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover/pill:scale-105 ${
                                isSelected
                                  ? "border-white/20 bg-white/15 text-white dark:border-slate-900/15 dark:bg-slate-900/10 dark:text-slate-950"
                                  : "border-slate-200/80 bg-slate-100 text-theme-accent dark:border-white/[0.08] dark:bg-white/[0.06]"
                              }`}
                            >
                              {brand.renderLogo("h-6 w-6")}
                            </div>

                            <div className="min-w-0">
                              <div className="font-bold text-sm truncate">
                                {sk.name}
                              </div>
                              <div
                                className={`text-[11px] truncate ${
                                  isSelected
                                    ? "text-white/80 dark:text-slate-700"
                                    : "text-slate-500 dark:text-slate-400"
                                }`}
                              >
                                {lang === "ar" ? brand.tagAr : brand.tagEn}
                              </div>
                            </div>
                          </div>

                          <span
                            className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-xs font-bold ${
                              isSelected
                                ? "bg-white/20 text-white dark:bg-slate-900/15 dark:text-slate-950"
                                : "bg-slate-100 text-slate-600 dark:bg-white/[0.07] dark:text-slate-300"
                            }`}
                          >
                            {sk.level}%
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Live Inspector Bar for the Active Skill */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSkill.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-2xl border border-slate-200/80 bg-slate-50/90 p-5 dark:border-white/[0.08] dark:bg-white/[0.03]"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-slate-200/70 dark:border-white/[0.07]">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-theme-accent shadow-sm dark:border-white/[0.1] dark:bg-[#0d1220]">
                            {activeBrand.renderLogo("h-5 w-5")}
                          </div>
                          <div>
                            <h4
                              dir="ltr"
                              className="text-base font-extrabold text-slate-900 dark:text-white"
                            >
                              {activeSkill.name}
                            </h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              {lang === "ar" ? activeBrand.tagAr : activeBrand.tagEn}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-slate-200/90 bg-white px-3 py-1 text-[11px] font-semibold text-slate-700 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-200">
                          <Sparkles className="h-3 w-3 text-theme-accent" />
                          <span>
                            {lang === "ar" ? activeBrand.tierAr : activeBrand.tierEn}
                          </span>
                        </span>
                      </div>

                      <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300/90 leading-[1.85]">
                        {lang === "ar"
                          ? activeSkill.description_ar
                          : activeSkill.description_en}
                      </p>

                      <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex flex-wrap gap-1.5" dir="ltr">
                          {activeBrand.subTags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-lg border border-slate-200/80 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2.5 shrink-0" dir="ltr">
                          <CheckCircle2 className="h-3.5 w-3.5 text-theme-accent" />
                          <div className="grid grid-cols-10 gap-1 w-28">
                            {Array.from({ length: 10 }).map((_, segIdx) => (
                              <div
                                key={segIdx}
                                className={`h-1.5 rounded-full ${
                                  segIdx < activeSegments
                                    ? "bg-slate-900 dark:bg-white"
                                    : "bg-slate-200 dark:bg-white/[0.1]"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                            {activeSkill.level}%
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </section>

            {layerIdx < visibleLayers.length - 1 && (
              <div
                aria-hidden="true"
                className="flex flex-col items-center justify-center py-0.5"
              >
                <div className="h-4 w-px bg-slate-300 dark:bg-white/[0.15]" />
                <div className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 shadow-sm dark:border-white/[0.12] dark:bg-[#0d1220] dark:text-slate-300">
                  <ArrowDown className="h-3 w-3" />
                </div>
                <div className="h-4 w-px bg-slate-300 dark:bg-white/[0.15]" />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
