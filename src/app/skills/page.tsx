"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { MarqueeSpotlightSkills } from "@/components/MarqueeSpotlightSkills";

export default function SkillsPage() {
  const { lang, data } = useApp();
  const skills = data?.skills || [];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-8 pb-20">
      <MarqueeSpotlightSkills skills={skills} lang={lang} />
    </div>
  );
}
