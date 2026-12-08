"use client";

import React, { useMemo, useState } from "react";
import { useApp } from "@/context/AppContext";
import { MarqueeSpotlightSkills } from "@/components/MarqueeSpotlightSkills";
import {
  SkillsCategoryCarousel,
  getSkillsForCategory,
  type SkillSectionId,
} from "@/components/SkillsCategoryCarousel";
import { KineticHeading } from "@/components/KineticHeading";
import { Sparkles } from "lucide-react";

export default function SkillsPage() {
  const { lang, data, loading } = useApp();
  const skills = data?.skills || [];
  const [activeCategoryId, setActiveCategoryId] =
    useState<SkillSectionId>("frontend");

  const filteredSkills = useMemo(
    () => getSkillsForCategory(skills, activeCategoryId),
    [skills, activeCategoryId]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-5 sm:pt-6 pb-14 space-y-4 sm:space-y-5">
      {/* 1. Title & Description (Consistent with existing design) */}
      <header className="cinema-card p-5 sm:p-7 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-theme-accent">
          <Sparkles className="h-3.5 w-3.5" />
          <span>
            {lang === "ar"
              ? "الفصل الثاني // المهارات والتقنيات"
              : "CHAPTER 02 // TECHNICAL SKILLS"}
          </span>
        </div>
        <KineticHeading
          as="h1"
          text={
            lang === "ar"
              ? "المهارات والتقنيات البرمجية"
              : "Core Full-Stack Engineering Skills"
          }
          className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white"
        />
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300/90 max-w-2xl leading-relaxed">
          {lang === "ar"
            ? "اختر التخصص البرمجي لعرض تقنياته في الشريط المتحرك واستعراض تفاصيل كل تقنية ومستوى إتقانها في بيئة الإنتاج."
            : "Select a discipline below to filter the technology spotlight and infinite skills marquee."}
        </p>
      </header>

      {/* 2. Six Main Category Boxes Directly Controlling the Bottom Skills Component */}
      <SkillsCategoryCarousel
        skills={skills}
        lang={lang}
        activeCategoryId={activeCategoryId}
        onSelectCategory={(categoryId) => setActiveCategoryId(categoryId)}
      />

      {/* 3 & 4. Moving Skill Ribbons Directly Under Categories + Spotlight Details Box */}
      {filteredSkills.length > 0 ? (
        <MarqueeSpotlightSkills
          skills={filteredSkills}
          lang={lang}
          categoryKey={activeCategoryId}
          ribbonsFirst
        />
      ) : !loading ? (
        <div className="cinema-card p-12 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
          {lang === "ar" ? "لا توجد مهارات مضافة حالياً." : "No skills added yet."}
        </div>
      ) : null}
    </div>
  );
}
