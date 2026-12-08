"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { MarqueeSpotlightSkills } from "@/components/MarqueeSpotlightSkills";

export default function SkillsPage() {
  const { lang, data, loading } = useApp();
  const skills = data?.skills || [];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 pb-20">
      {skills.length > 0 ? (
        <MarqueeSpotlightSkills skills={skills} lang={lang} />
      ) : !loading ? (
        <div className="cinema-card p-12 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
          {lang === "ar" ? "لا توجد مهارات مضافة حالياً." : "No skills added yet."}
        </div>
      ) : null}
    </div>
  );
}
