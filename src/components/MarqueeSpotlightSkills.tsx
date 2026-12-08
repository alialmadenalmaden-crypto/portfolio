"use client";

import React, { useEffect, useState } from "react";
import type { SkillItem } from "@/lib/types";
import { getTechBrandProfile } from "@/components/TechBrandIcon";
import { getSkillDisplayName } from "@/lib/skillMeta";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export function MarqueeSpotlightSkills({
  skills,
  lang,
  externalSkillId,
  categoryKey,
  ribbonsFirst = false,
}: {
  skills: SkillItem[];
  lang: "ar" | "en";
  externalSkillId?: number | null;
  categoryKey?: string;
  ribbonsFirst?: boolean;
}) {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  useEffect(() => {
    setSelectedIndex(0);
  }, [categoryKey]);

  useEffect(() => {
    if (externalSkillId === undefined || externalSkillId === null) return;
    const foundIdx = skills.findIndex((s) => s.id === externalSkillId);
    if (foundIdx !== -1) {
      setSelectedIndex(foundIdx);
    }
  }, [externalSkillId, skills]);

  if (!skills || skills.length === 0) return null;

  const safeIdx = selectedIndex < skills.length ? selectedIndex : 0;
  const activeSkill = skills[safeIdx];
  const activeBrand = getTechBrandProfile(activeSkill.name, activeSkill.category);
  const activeSegments = Math.round(
    (Math.min(100, Math.max(40, activeSkill.level)) / 100) * 10
  );

  // Split skills into two ribbons for counter-scrolling marquees
  const midPoint = Math.ceil(skills.length / 2);
  const firstHalf = skills.slice(0, midPoint);
  const secondHalf = skills.slice(midPoint);

  const repeatList = (chunk: SkillItem[]) => {
    if (chunk.length === 0) return [];
    const times = chunk.length <= 2 ? 6 : 4;
    return Array.from({ length: times }, () => chunk).flat();
  };

  const ribbonOne = repeatList(firstHalf);
  const ribbonTwo = repeatList(secondHalf);

  const categoryLabel = (cat: string) => {
    switch (cat) {
      case "frontend":
        return lang === "ar" ? "طبقة الواجهات // FRONTEND" : "LAYER 01 // FRONTEND";
      case "backend":
        return lang === "ar" ? "طبقة الخلفية // BACKEND" : "LAYER 02 // BACKEND";
      case "database":
        return lang === "ar" ? "طبقة البيانات // DATABASE" : "LAYER 03 // DATABASE";
      case "devops":
        return lang === "ar" ? "طبقة السحابة // DEVOPS" : "LAYER 04 // DEVOPS";
      default:
        return cat;
    }
  };

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev - 1 + skills.length) % skills.length);
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % skills.length);
  };

  const renderSculptedSkillBadge = (
    sk: SkillItem,
    keyStr: string,
    realIdx: number,
    isSelected: boolean
  ) => {
    const brand = getTechBrandProfile(sk.name, sk.category);
    return (
      <button
        key={keyStr}
        type="button"
        onMouseEnter={() => {
          if (realIdx !== -1) setSelectedIndex(realIdx);
        }}
        onClick={() => {
          if (realIdx !== -1) setSelectedIndex(realIdx);
        }}
        className={`group/badge inline-flex items-center gap-3.5 rounded-[22px] border p-2.5 pe-4 text-left transition-all duration-300 shrink-0 ${
          isSelected
            ? "border-slate-900 bg-slate-900 text-white shadow-xl scale-[1.03] dark:border-white dark:bg-white dark:text-slate-950"
            : "border-slate-200/90 bg-white/90 text-slate-800 hover:border-slate-300 hover:bg-white shadow-sm dark:border-white/[0.1] dark:bg-[#0d1322]/90 dark:text-slate-100 dark:hover:border-white/[0.22]"
        }`}
      >
        {/* Dedicated Sculpted Icon Emblem Box */}
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover/badge:scale-105 ${
            isSelected
              ? "border-white/20 bg-white/15 text-white dark:border-slate-900/15 dark:bg-slate-900/10 dark:text-slate-950"
              : "border-slate-200/80 bg-slate-100/90 text-theme-accent dark:border-white/[0.08] dark:bg-white/[0.05]"
          }`}
        >
          {brand.renderLogo("h-6 w-6")}
        </div>

        {/* Crisp Name + Subtitle */}
        <div className="min-w-0 pe-1">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm tracking-tight truncate">
              {getSkillDisplayName(sk.name, lang)}
            </span>
            <span
              className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                isSelected
                  ? "bg-white/20 text-white dark:bg-slate-900/15 dark:text-slate-950"
                  : "bg-slate-100 text-slate-600 dark:bg-white/[0.07] dark:text-slate-300"
              }`}
            >
              {sk.level}%
            </span>
          </div>
          <p
            className={`text-[11px] truncate mt-0.5 ${
              isSelected
                ? "text-white/80 dark:text-slate-700"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {lang === "ar" ? brand.tagAr : brand.tagEn}
          </p>
        </div>
      </button>
    );
  };

  const spotlightStage = (
      <div className="relative overflow-hidden cinema-card p-5 sm:p-8">
        {/* Top Bar of Spotlight Stage */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-200/70 dark:border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-slate-100/90 px-3.5 py-1.5 font-mono text-xs font-bold text-slate-800 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-white">
              <Sparkles className="h-3.5 w-3.5 text-theme-accent" />
              <span>{categoryLabel(activeSkill.category)}</span>
            </span>

            <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
              {String(safeIdx + 1).padStart(2, "0")} / {String(skills.length).padStart(2, "0")}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous skill"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 bg-white/80 text-slate-700 transition hover:bg-slate-100 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/[0.12]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next skill"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 bg-white/80 text-slate-700 transition hover:bg-slate-100 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/[0.12]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Animated Spotlight Body */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSkill.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Tech Identity & Description (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 sm:h-18 sm:w-18 shrink-0 items-center justify-center rounded-[22px] border border-slate-200/90 bg-slate-100/90 text-theme-accent shadow-md dark:border-white/[0.12] dark:bg-white/[0.06]">
                  {activeBrand.renderLogo("h-9 w-9")}
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="rounded-full border border-slate-200/80 bg-white/90 px-3 py-0.5 text-[11px] font-bold text-theme-accent dark:border-white/[0.09] dark:bg-white/[0.05]">
                      {lang === "ar" ? activeBrand.tagAr : activeBrand.tagEn}
                    </span>
                    <span className="text-xs text-slate-400 dark:text-slate-500">
                      • {lang === "ar" ? activeBrand.tierAr : activeBrand.tierEn}
                    </span>
                  </div>
                  <h3
                    className={`text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight ${
                      lang === "ar" ? "text-right" : "text-left"
                    }`}
                  >
                    {getSkillDisplayName(activeSkill.name, lang)}
                  </h3>
                </div>
              </div>

              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-[1.85]">
                {lang === "ar"
                  ? activeSkill.description_ar
                  : activeSkill.description_en}
              </p>

              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {lang === "ar" ? activeBrand.archRoleAr : activeBrand.archRoleEn}
              </p>
            </div>

            {/* Side Specs Panel (5 cols) */}
            <div className="lg:col-span-5 rounded-3xl border border-slate-200/80 bg-slate-50/90 p-5 sm:p-6 dark:border-white/[0.08] dark:bg-white/[0.03] space-y-5">
              <div>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-3">
                  {lang === "ar"
                    ? "الأدوات والقدرات الفرعية المتقنة:"
                    : "Sub-Ecosystem & Capabilities:"}
                </p>
                <div className="flex flex-wrap gap-2" dir="ltr">
                  {activeBrand.subTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-xl border border-slate-200/90 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-slate-700 shadow-sm dark:border-white/[0.09] dark:bg-[#0d1220] dark:text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/70 dark:border-white/[0.08]">
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <span className="inline-flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="h-4 w-4 text-theme-accent" />
                    <span>
                      {lang === "ar"
                        ? "مستوى الإتقان في بيئة الإنتاج"
                        : "Production Mastery Level"}
                    </span>
                  </span>
                  <span className="font-mono text-sm font-extrabold text-slate-900 dark:text-white" dir="ltr">
                    {activeSkill.level}%
                  </span>
                </div>

                <div className="grid grid-cols-10 gap-1.5" dir="ltr">
                  {Array.from({ length: 10 }).map((_, segIdx) => (
                    <div
                      key={segIdx}
                      className={`h-2 rounded-full transition-all duration-500 ${
                        segIdx < activeSegments
                          ? "bg-slate-900 dark:bg-white"
                          : "bg-slate-200/80 dark:bg-white/[0.08]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Quick Icon Dock Grid inside Stage (So on Mobile & Desktop every Skill Icon is immediately tappable) */}
        <div className="relative z-10 mt-7 pt-6 border-t border-slate-200/70 dark:border-white/[0.08]">
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mb-3">
            {lang === "ar"
              ? "اضغط على أي أيقونة تقنية للتبديل الفوري:"
              : "Tap any technology icon to inspect immediately:"}
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5" dir="ltr">
            {skills.map((sk, idx) => {
              const isSelected = sk.id === activeSkill.id;
              const brand = getTechBrandProfile(sk.name, sk.category);
              return (
                <button
                  key={sk.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`flex items-center gap-2.5 rounded-2xl border p-2.5 text-left transition-all ${
                    isSelected
                      ? "border-slate-900 bg-slate-900 text-white shadow-md dark:border-white dark:bg-white dark:text-slate-950"
                      : "border-slate-200/80 bg-white/80 text-slate-700 hover:border-slate-300 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-200 dark:hover:bg-white/[0.07]"
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                      isSelected
                        ? "bg-white/15 text-white dark:bg-slate-900/10 dark:text-slate-950"
                        : "bg-slate-100 text-theme-accent dark:bg-white/[0.06]"
                    }`}
                  >
                    {brand.renderLogo("h-4 w-4")}
                  </div>
                  <span className="truncate text-xs font-bold">
                    {getSkillDisplayName(sk.name, lang)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
  );

  const marqueeRibbons = (
      <div className="marquee-container space-y-2.5 py-0.5" dir="ltr">
        <div className="relative overflow-hidden marquee-fade-mask py-0.5">
          <div className="animate-marquee-left gap-3">
            {ribbonOne.map((sk, i) => {
              const realIdx = skills.findIndex((s) => s.id === sk.id);
              const isSelected = sk.id === activeSkill.id;
              return renderSculptedSkillBadge(
                sk,
                `r1-${sk.id}-${i}`,
                realIdx,
                isSelected
              );
            })}
          </div>
        </div>

        {ribbonTwo.length > 0 && (
          <div className="relative overflow-hidden marquee-fade-mask py-0.5">
            <div className="animate-marquee-right gap-3">
              {ribbonTwo.map((sk, i) => {
                const realIdx = skills.findIndex((s) => s.id === sk.id);
                const isSelected = sk.id === activeSkill.id;
                return renderSculptedSkillBadge(
                  sk,
                  `r2-${sk.id}-${i}`,
                  realIdx,
                  isSelected
                );
              })}
            </div>
          </div>
        )}
      </div>
  );

  return (
    <div className="space-y-4 sm:space-y-5">
      {ribbonsFirst ? (
        <>
          {marqueeRibbons}
          {spotlightStage}
        </>
      ) : (
        <>
          {spotlightStage}
          {marqueeRibbons}
        </>
      )}
    </div>
  );
}
