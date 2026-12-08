"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { MarqueeSpotlightSkills } from "@/components/MarqueeSpotlightSkills";
import { SkillsCategoryCarousel } from "@/components/SkillsCategoryCarousel";
import { KineticHeading } from "@/components/KineticHeading";
import { Sparkles } from "lucide-react";

export default function SkillsPage() {
  const { lang, data, loading } = useApp();
  const skills = data?.skills || [];
  const [externalSkillId, setExternalSkillId] = useState<number | null>(null);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 pb-20 space-y-8">
      {/* 1. Title & Description (Consistent with existing design) */}
      <header className="cinema-card p-6 sm:p-9 space-y-2.5">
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
            ? "استكشف منظومة التقنيات حسب كل تخصص برمجي، ثم استعرض تفاصيل كل تقنية ومستوى إتقانها في بيئة الإنتاج."
            : "Explore core stacks by engineering discipline above, then inspect proficiency levels and capabilities below."}
        </p>
      </header>

      {/* 2 & 3. New Enhancement: 6 Main Category Boxes + Animated Horizontal Technology Carousel */}
      <SkillsCategoryCarousel
        skills={skills}
        lang={lang}
        onSelectMatchingSkill={(skillId) => setExternalSkillId(skillId)}
      />

      {/* 4 & 5. Preserved Existing Design: Spotlight Details Panel + Counter-Scrolling Skill Ribbons */}
      {skills.length > 0 ? (
        <MarqueeSpotlightSkills
          skills={skills}
          lang={lang}
          externalSkillId={externalSkillId}
        />
      ) : !loading ? (
        <div className="cinema-card p-12 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
          {lang === "ar" ? "لا توجد مهارات مضافة حالياً." : "No skills added yet."}
        </div>
      ) : null}
    </div>
  );
}
