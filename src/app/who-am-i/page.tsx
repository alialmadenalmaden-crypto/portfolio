"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { resolveAvatarUrl } from "@/lib/media";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

export default function WhoAmIPage() {
  const { lang, data } = useApp();
  const p = data?.profile;
  const experiences = data?.experiences || [];

  const name = p
    ? lang === "ar"
      ? p.name_ar
      : p.name_en
    : "";

  const title = p
    ? lang === "ar"
      ? p.title_ar
      : p.title_en
    : "";

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-5 sm:pt-6 pb-12">
      {/* Main Two-Column Cinematic Bio Section */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="cinema-card p-6 sm:p-10 lg:p-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Studio Portrait Card (5 cols) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[360px]">
              <div className="relative rounded-[28px] border border-slate-200/90 bg-white/90 p-3 shadow-2xl dark:border-white/[0.12] dark:bg-[#0d1220]/90">
                <div className="relative aspect-[3/3.7] w-full overflow-hidden rounded-[20px] bg-[#08080a]">
                  <img
                    src={resolveAvatarUrl(p?.avatar_url)}
                    alt={name || "Portfolio"}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                {(name || p?.badge_text) && (
                  <div className="mt-3 flex items-center justify-between px-2 py-1">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {name}
                    </span>
                    {p?.badge_text && (
                      <span className="text-xs font-medium text-theme-accent">
                        {p.badge_text}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bio Narrative & Principles (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-semibold text-theme-accent">
                {lang === "ar" ? "من أنا" : "ABOUT ME"}
              </span>
              {title && (
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white leading-[1.45]">
                  {title}
                </h1>
              )}
            </div>

            {(() => {
              const aboutMain = lang === "ar" ? p?.bio_p2_ar : p?.bio_p2_en;
              const homeIntro = lang === "ar" ? p?.bio_p1_ar : p?.bio_p1_en;
              const textToRender = aboutMain?.trim() ? aboutMain : homeIntro;

              return textToRender ? (
                <p className="text-base sm:text-lg font-medium text-slate-800 dark:text-slate-100 leading-[1.95] whitespace-pre-line">
                  {textToRender}
                </p>
              ) : null;
            })()}

            {/* Key Counters inside Bio */}
            <div className="pt-4 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-5 text-center dark:border-white/[0.08] dark:bg-white/[0.03]">
                <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
                  <AnimatedCounter value={p?.projects_count ?? 0} />
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {lang === "ar" ? "مشاريع منفذة" : "Completed Projects"}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-5 text-center dark:border-white/[0.08] dark:bg-white/[0.03]">
                <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
                  <AnimatedCounter value={p?.years_experience ?? 0} />
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {lang === "ar" ? "سنوات الخبرة" : "Years of Experience"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Career Experience Section */}
      {experiences.length > 0 && (
        <section className="mt-8 sm:mt-10">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-4 sm:mb-5">
            {lang === "ar" ? "المسيرة والخبرات العملية" : "Professional Experience"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="cinema-card cinema-card-hover p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-theme-accent">
                    <Briefcase className="h-4 w-4" />
                    {lang === "ar" ? exp.company_ar : exp.company_en}
                  </span>
                  <span className="rounded-full border border-slate-200/80 bg-slate-100/80 px-3 py-1 font-mono text-xs text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-slate-300">
                    {lang === "ar" ? exp.period_ar : exp.period_en}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {lang === "ar" ? exp.role_ar : exp.role_en}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300/90 leading-[1.85]">
                  {lang === "ar" ? exp.description_ar : exp.description_en}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
