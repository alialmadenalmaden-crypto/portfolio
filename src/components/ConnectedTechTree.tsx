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
  Cpu,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export function ConnectedTechTree({
  skills,
  lang,
}: {
  skills: SkillItem[];
  lang: "ar" | "en";
}) {
  const [selectedId, setSelectedId] = useState<number>(skills[0]?.id ?? 1);

  if (!skills || skills.length === 0) return null;

  const activeSkill = skills.find((s) => s.id === selectedId) || skills[0];
  const activeBrand = getTechBrandProfile(activeSkill.name, activeSkill.category);
  const activeSegments = Math.round(
    (Math.min(100, Math.max(40, activeSkill.level)) / 100) * 10
  );

  const branches = [
    {
      id: "frontend",
      code: "01",
      titleAr: "الواجهات الأمامية",
      titleEn: "Frontend & UI",
      icon: Layers,
    },
    {
      id: "backend",
      code: "02",
      titleAr: "الأنظمة الخلفية",
      titleEn: "Backend & APIs",
      icon: Server,
    },
    {
      id: "database",
      code: "03",
      titleAr: "قواعد البيانات",
      titleEn: "Databases & Cache",
      icon: Database,
    },
    {
      id: "devops",
      code: "04",
      titleAr: "السحابة والأتمتة",
      titleEn: "Cloud & DevOps",
      icon: Wrench,
    },
  ];

  return (
    <div className="cinema-card p-6 sm:p-10 lg:p-12 relative overflow-hidden">
      {/* 1. ROOT NODE */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="inline-flex items-center gap-3 rounded-full border border-slate-300/90 bg-slate-900 px-6 py-3 text-white shadow-xl dark:border-white/20 dark:bg-white dark:text-slate-950">
          <Cpu className="h-5 w-5 text-theme-accent" />
          <span className="font-mono text-xs sm:text-sm font-extrabold tracking-wide">
            {lang === "ar"
              ? "النواة الهندسية المتكاملة // FULL-STACK CORE"
              : "FULL-STACK ARCHITECTURE // CORE HUB"}
          </span>
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse dark:bg-emerald-500" />
        </div>

        <div className="h-8 w-px bg-gradient-to-b from-slate-900 to-slate-300 dark:from-white dark:to-white/20" />

        <div className="hidden lg:block relative w-[76%] h-px bg-slate-300 dark:bg-white/[0.18]">
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full border-2 border-slate-900 bg-white dark:border-white dark:bg-slate-950" />
        </div>
      </div>

      {/* 2. THE 4 CONNECTED BRANCHES */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
        {branches.map((branch) => {
          const branchSkills = skills.filter((s) => s.category === branch.id);
          const isBranchActive = activeSkill.category === branch.id;
          const BranchIcon = branch.icon;

          return (
            <div key={branch.id} className="flex flex-col items-center lg:items-stretch">
              <div className="hidden lg:flex flex-col items-center">
                <div
                  className={`h-7 w-px transition-colors duration-300 ${
                    isBranchActive
                      ? "bg-slate-900 dark:bg-white"
                      : "bg-slate-300 dark:bg-white/[0.18]"
                  }`}
                />
                <span
                  className={`h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
                    isBranchActive
                      ? "bg-slate-900 ring-4 ring-slate-900/15 dark:bg-white dark:ring-white/20"
                      : "bg-slate-300 dark:bg-white/[0.25]"
                  }`}
                />
              </div>

              <div
                className={`mt-2 w-full rounded-2xl border p-4 transition-all duration-300 ${
                  isBranchActive
                    ? "border-slate-900 bg-slate-900 text-white shadow-lg dark:border-white/50 dark:bg-white/[0.09] dark:text-white"
                    : "border-slate-200/90 bg-slate-50/90 text-slate-800 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-200"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                      isBranchActive
                        ? "border-white/20 bg-white/10 text-white"
                        : "border-slate-200 bg-white text-theme-accent dark:border-white/[0.08] dark:bg-white/[0.04]"
                    }`}
                  >
                    <BranchIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] opacity-60">
                      BRANCH // {branch.code}
                    </span>
                    <h3 className="text-sm font-extrabold">
                      {lang === "ar" ? branch.titleAr : branch.titleEn}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Connected Vertical Tree Trunk + Technology Leaf Nodes with Brand Icons */}
              <div className="relative w-full ps-6 pt-4 space-y-3">
                <div
                  className={`absolute top-0 bottom-6 start-3 w-px transition-colors duration-300 ${
                    isBranchActive
                      ? "bg-slate-900 dark:bg-white/70"
                      : "bg-slate-200 dark:bg-white/[0.12]"
                  }`}
                />

                {branchSkills.map((sk) => {
                  const isNodeSelected = sk.id === activeSkill.id;
                  const brand = getTechBrandProfile(sk.name, sk.category);

                  return (
                    <div key={sk.id} className="relative flex items-center">
                      <div
                        className={`absolute -start-3 top-1/2 h-px w-3 transition-colors duration-200 ${
                          isNodeSelected
                            ? "bg-slate-900 dark:bg-white"
                            : "bg-slate-200 dark:bg-white/[0.14]"
                        }`}
                      />
                      <span
                        className={`absolute -start-[15px] top-1/2 -translate-y-1/2 h-2 w-2 rounded-full transition-all duration-200 ${
                          isNodeSelected
                            ? "bg-slate-900 scale-125 dark:bg-white"
                            : "bg-slate-300 dark:bg-white/[0.2]"
                        }`}
                      />

                      <button
                        type="button"
                        onMouseEnter={() => setSelectedId(sk.id)}
                        onClick={() => setSelectedId(sk.id)}
                        dir="ltr"
                        className={`w-full flex items-center justify-between gap-2.5 rounded-2xl border p-2.5 text-left transition-all duration-200 ${
                          isNodeSelected
                            ? "border-slate-900 bg-slate-900 text-white shadow-md scale-[1.02] dark:border-white dark:bg-white dark:text-slate-950"
                            : "border-slate-200/80 bg-white/80 hover:border-slate-300 hover:bg-white dark:border-white/[0.08] dark:bg-white/[0.03] dark:hover:border-white/[0.18] dark:hover:bg-white/[0.06]"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                              isNodeSelected
                                ? "border-white/20 bg-white/15 text-white dark:border-slate-900/15 dark:bg-slate-900/10 dark:text-slate-950"
                                : "border-slate-200/80 bg-slate-100 text-theme-accent dark:border-white/[0.08] dark:bg-white/[0.05]"
                            }`}
                          >
                            {brand.renderLogo("h-5 w-5")}
                          </div>
                          <div className="min-w-0">
                            <span
                              className={`block truncate text-xs font-bold ${
                                isNodeSelected
                                  ? "text-white dark:text-slate-950"
                                  : "text-slate-800 dark:text-slate-100"
                              }`}
                            >
                              {sk.name}
                            </span>
                            <span
                              className={`block truncate text-[10px] ${
                                isNodeSelected
                                  ? "text-white/75 dark:text-slate-600"
                                  : "text-slate-400 dark:text-slate-400"
                              }`}
                            >
                              {lang === "ar" ? brand.tagAr : brand.tagEn}
                            </span>
                          </div>
                        </div>

                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                            isNodeSelected
                              ? "bg-white/20 text-white dark:bg-slate-900/15 dark:text-slate-950"
                              : "bg-slate-100 text-slate-500 dark:bg-white/[0.06] dark:text-slate-400"
                          }`}
                        >
                          {sk.level}%
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. CONNECTED ACTIVE NODE INSPECTOR PANEL */}
      <div className="relative z-10 mt-10 pt-8 border-t border-slate-200/70 dark:border-white/[0.08]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSkill.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="rounded-3xl border border-slate-200/90 bg-slate-50/90 p-6 sm:p-8 dark:border-white/[0.1] dark:bg-white/[0.03]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center gap-3.5">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-white text-theme-accent shadow-sm dark:border-white/[0.1] dark:bg-[#0d1220]">
                    {activeBrand.renderLogo("h-7 w-7")}
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-theme-accent">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>
                        {lang === "ar" ? activeBrand.tagAr : activeBrand.tagEn}
                      </span>
                    </div>
                    <h4
                      dir="ltr"
                      className={`text-xl font-extrabold text-slate-900 dark:text-white ${
                        lang === "ar" ? "text-right" : "text-left"
                      }`}
                    >
                      {activeSkill.name}
                    </h4>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300/90 leading-[1.85]">
                  {lang === "ar"
                    ? activeSkill.description_ar
                    : activeSkill.description_en}
                </p>
              </div>

              <div className="lg:col-span-5 space-y-4 lg:border-s lg:border-slate-200/70 lg:ps-6 dark:lg:border-white/[0.08]">
                <div className="flex flex-wrap gap-1.5" dir="ltr">
                  {activeBrand.subTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-xl border border-slate-200/90 bg-white px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-white/[0.09] dark:bg-[#0d1220] dark:text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="h-3.5 w-3.5 text-theme-accent" />
                      <span>
                        {lang === "ar"
                          ? "مستوى التمكن في بيئة الإنتاج"
                          : "Production Mastery"}
                      </span>
                    </span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white" dir="ltr">
                      {activeSkill.level}%
                    </span>
                  </div>

                  <div className="grid grid-cols-10 gap-1.5" dir="ltr">
                    {Array.from({ length: 10 }).map((_, segIdx) => (
                      <div
                        key={segIdx}
                        className={`h-2 rounded-full ${
                          segIdx < activeSegments
                            ? "bg-slate-900 dark:bg-white"
                            : "bg-slate-200 dark:bg-white/[0.08]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
