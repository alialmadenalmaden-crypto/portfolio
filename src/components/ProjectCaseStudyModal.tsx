"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import { getTechBrandProfile } from "@/components/TechBrandIcon";
import {
  CUSTOM_SOFTWARE_PROJECTS,
  COMPANY_PROFILE_WORKS,
  dbProjectToPortfolioProject,
  type PortfolioProject,
} from "@/lib/projectsPortfolio";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Github,
  Layers,
  CheckCircle2,
  Sparkles,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  Target,
  Briefcase,
  Images,
  BookOpen,
} from "lucide-react";

export function ProjectCaseStudyModal() {
  const { lang, activeCaseStudy, setActiveCaseStudy } = useApp();
  const [zoomIndex, setZoomIndex] = useState<number | null>(null);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [bannerPaused, setBannerPaused] = useState(false);

  const customMatch: PortfolioProject | undefined = activeCaseStudy
    ? [...CUSTOM_SOFTWARE_PROJECTS, ...COMPANY_PROFILE_WORKS].find(
        (item) => String(item.id) === String(activeCaseStudy.id)
      )
    : undefined;

  const project: PortfolioProject | null = activeCaseStudy
    ? customMatch || dbProjectToPortfolioProject(activeCaseStudy, lang)
    : null;

  const galleryImages = project
    ? project.gallery.length > 0
      ? project.gallery
      : [project.mainImage]
    : [];

  useEffect(() => {
    setZoomIndex(null);
    setActiveSlideIdx(0);
  }, [activeCaseStudy]);

  useEffect(() => {
    if (!activeCaseStudy || galleryImages.length <= 1 || bannerPaused || zoomIndex !== null) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveSlideIdx((prev) => (prev + 1) % galleryImages.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [activeCaseStudy, galleryImages.length, bannerPaused, zoomIndex]);

  useEffect(() => {
    if (!activeCaseStudy) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (zoomIndex !== null) {
          setZoomIndex(null);
        } else {
          setActiveCaseStudy(null);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCaseStudy, zoomIndex, setActiveCaseStudy]);

  if (!activeCaseStudy || !project) return null;

  const challengeText = project.challenge || project.description;
  const solutionText =
    project.solution ||
    (lang === "ar" ? activeCaseStudy.metrics_ar : activeCaseStudy.metrics_en);

  return (
    <AnimatePresence>
      <motion.div
        key="case-study-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setActiveCaseStudy(null)}
        className="fixed inset-0 z-[190] flex items-center justify-center bg-black/75 backdrop-blur-lg p-3 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          className="relative my-auto w-full max-w-4xl overflow-hidden rounded-[32px] border border-slate-200/90 bg-white shadow-2xl dark:border-white/[0.14] dark:bg-[#090d18] max-h-[90vh] flex flex-col"
        >
          {/* Floating Close Button */}
          <button
            type="button"
            onClick={() => setActiveCaseStudy(null)}
            aria-label={lang === "ar" ? "إغلاق" : "Close modal"}
            className="absolute top-4 end-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/80"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Scrollable Modal Body */}
          <div className="overflow-y-auto">
            {/* 1. PROJECT OVERVIEW: Auto-Rotating Hero Banner & Header */}
            <div
              onMouseEnter={() => setBannerPaused(true)}
              onMouseLeave={() => setBannerPaused(false)}
              onClick={() => setZoomIndex(activeSlideIdx)}
              className="group relative aspect-[16/9] max-h-[360px] w-full cursor-zoom-in overflow-hidden bg-slate-950"
            >
              {galleryImages.map((src, idx) => (
                <img
                  key={`${src}-${idx}`}
                  src={src}
                  alt={`${project.title} ${idx + 1}`}
                  className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 group-hover:scale-[1.02] ${
                    idx === activeSlideIdx
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-[1.02] pointer-events-none"
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-[#090d18] via-black/30 to-transparent" />

              <span className="absolute top-4 start-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
                <ZoomIn className="h-3.5 w-3.5 text-theme-accent" />
                <span>
                  {galleryImages.length > 1
                    ? `${activeSlideIdx + 1}/${galleryImages.length} • ${
                        lang === "ar" ? "اضغط للتكبير" : "Click to Zoom"
                      }`
                    : lang === "ar"
                    ? "اضغط لتكبير الصورة"
                    : "Click to Zoom"}
                </span>
              </span>

              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous slide"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveSlideIdx(
                        (activeSlideIdx - 1 + galleryImages.length) % galleryImages.length
                      );
                    }}
                    className="absolute start-4 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition hover:bg-black/85"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next slide"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveSlideIdx((activeSlideIdx + 1) % galleryImages.length);
                    }}
                    className="absolute end-4 top-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition hover:bg-black/85"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}

              <div className="absolute bottom-5 inset-x-6 flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-3.5 py-1 text-xs font-bold text-white"
                      >
                        {cat}
                      </span>
                    ))}
                    {project.status && (
                      <span className="rounded-full border border-emerald-400/30 bg-emerald-500/20 backdrop-blur-md px-3 py-1 text-xs font-bold text-emerald-200">
                        {project.status}
                      </span>
                    )}
                    {project.year && (
                      <span className="rounded-full border border-white/15 bg-black/50 backdrop-blur-md px-3 py-1 font-mono text-xs text-slate-200">
                        {project.year}
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white drop-shadow">
                    {project.title}
                  </h2>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-9 space-y-8">
              {/* Overview Description & Outcome */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 space-y-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-theme-accent">
                    {lang === "ar" ? "نظرة عامة على المشروع" : "PROJECT OVERVIEW"}
                  </span>
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-[1.9]">
                    {project.description}
                  </p>
                </div>

                {solutionText && (
                  <div className="lg:col-span-5 rounded-2xl border border-slate-200/90 bg-slate-50/90 p-5 dark:border-white/[0.1] dark:bg-white/[0.04]">
                    <div className="flex items-center gap-2 text-xs font-bold text-theme-accent mb-1.5">
                      <Sparkles className="h-4 w-4" />
                      <span>
                        {lang === "ar"
                          ? "الأثر والنتيجة المحققة"
                          : "PROJECT OUTCOME & IMPACT"}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed">
                      {solutionText}
                    </p>
                  </div>
                )}
              </div>

              {/* 2. PROJECT DETAILS: Challenge, Solution, Goals & Features */}
              {(challengeText ||
                solutionText ||
                (project.goals && project.goals.length > 0) ||
                project.features.length > 0) && (
                <div className="space-y-4">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {lang === "ar" ? "تفاصيل المشروع" : "Project Details"}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {challengeText && (
                      <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 dark:border-white/[0.08] dark:bg-white/[0.02] space-y-2">
                        <span className="font-mono text-xs font-bold text-theme-accent">
                          01 // {lang === "ar" ? "المشكلة / نطاق المشروع" : "PROBLEM & SCOPE"}
                        </span>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-[1.85]">
                          {challengeText}
                        </p>
                      </div>
                    )}

                    {solutionText && (
                      <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 dark:border-white/[0.08] dark:bg-white/[0.02] space-y-2">
                        <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          02 // {lang === "ar" ? "الحل المنفّذ" : "IMPLEMENTED SOLUTION"}
                        </span>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-[1.85]">
                          {solutionText}
                        </p>
                      </div>
                    )}
                  </div>

                  {project.goals && project.goals.length > 0 && (
                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 dark:border-white/[0.08] dark:bg-white/[0.02] space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                        <Target className="h-4 w-4 text-theme-accent" />
                        <span>{lang === "ar" ? "أهداف المشروع" : "Project Goals"}</span>
                      </div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {project.goals.map((goal) => (
                          <li
                            key={goal}
                            className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
                          >
                            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{goal}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.features.length > 0 && (
                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 dark:border-white/[0.08] dark:bg-white/[0.02] space-y-3">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                        <Layers className="h-4 w-4 text-theme-accent" />
                        <span>{lang === "ar" ? "أهم المميزات" : "Key Features"}</span>
                      </div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {project.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
                          >
                            <CheckCircle2 className="h-4 w-4 text-theme-accent shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* 3. MY ROLE (Only displays verified roles from project data) */}
              {project.role.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                    <Briefcase className="h-4 w-4 text-theme-accent" />
                    <span>{lang === "ar" ? "دوري في تنفيذ المشروع" : "My Role"}</span>
                  </div>
                  <div className="flex flex-wrap gap-2.5" dir="ltr">
                    {project.role.map((roleItem) => (
                      <span
                        key={roleItem}
                        className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-800 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-100"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                        <span>{roleItem}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. PROJECT GALLERY (Multi-image strip + zoom support) */}
              {galleryImages.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                      <Images className="h-4 w-4 text-theme-accent" />
                      <span>{lang === "ar" ? "معرض صور المشروع" : "Project Gallery"}</span>
                    </div>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {lang === "ar" ? "اضغط على أي صورة للتكبير" : "Click any image to zoom"}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {galleryImages.map((src, idx) => (
                      <button
                        key={`${src}-${idx}`}
                        type="button"
                        onClick={() => setZoomIndex(idx)}
                        className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-950 text-start dark:border-white/[0.1]"
                      >
                        <img
                          src={src}
                          alt={`${project.title} ${idx + 1}`}
                          loading="lazy"
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition group-hover:bg-black/35">
                          <ZoomIn className="h-5 w-5 text-white opacity-0 transition group-hover:opacity-100" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 5. TECHNOLOGIES USED & 6. PROJECT LINKS (No fake links shown) */}
              <div className="pt-5 border-t border-slate-200/80 dark:border-white/[0.08] flex flex-col gap-5">
                {project.technologies.length > 0 && (
                  <div className="space-y-2.5">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {lang === "ar" ? "التقنيات المستخدمة" : "Technologies Used"}
                    </h3>
                    <div className="flex flex-wrap gap-2" dir="ltr">
                      {project.technologies.map((tech) => {
                        const profile = getTechBrandProfile(tech, "frontend");
                        return (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-slate-100/80 px-3.5 py-1.5 font-mono text-xs font-semibold text-slate-800 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-200"
                          >
                            <span className="shrink-0">{profile.renderLogo("h-4 w-4")}</span>
                            <span>{tech}</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}

                {(project.liveUrl ||
                  project.githubUrl ||
                  project.linkedinUrl ||
                  project.figmaUrl ||
                  project.docsUrl) && (
                  <div className="flex flex-wrap items-center justify-end gap-2.5" dir="ltr">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-800 transition hover:bg-slate-100 dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/[0.1]"
                      >
                        <Github className="h-4 w-4" />
                        <span>GitHub</span>
                      </a>
                    )}

                    {project.linkedinUrl && (
                      <a
                        href={project.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-800 transition hover:bg-slate-100 dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/[0.1]"
                      >
                        <span>LinkedIn</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {project.figmaUrl && (
                      <a
                        href={project.figmaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-800 transition hover:bg-slate-100 dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/[0.1]"
                      >
                        <span>Figma</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {project.docsUrl && (
                      <a
                        href={project.docsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-800 transition hover:bg-slate-100 dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/[0.1]"
                      >
                        <BookOpen className="h-4 w-4" />
                        <span>Documentation</span>
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-cinema-primary inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-xs sm:text-sm font-bold"
                      >
                        <span>{lang === "ar" ? "المعاينة الحية" : "Live Demo"}</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Fullscreen Image Zoom Lightbox */}
        {zoomIndex !== null && galleryImages[zoomIndex] && (
          <div
            onClick={(e) => {
              e.stopPropagation();
              setZoomIndex(null);
            }}
            className="fixed inset-0 z-[210] flex items-center justify-center bg-black/92 backdrop-blur-xl p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setZoomIndex(null);
              }}
              aria-label={lang === "ar" ? "إغلاق التكبير" : "Close zoom"}
              className="absolute top-5 end-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            {galleryImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoomIndex(
                      (zoomIndex - 1 + galleryImages.length) % galleryImages.length
                    );
                  }}
                  aria-label="Previous image"
                  className="absolute start-4 sm:start-8 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:bg-black/90"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setZoomIndex((zoomIndex + 1) % galleryImages.length);
                  }}
                  aria-label="Next image"
                  className="absolute end-4 sm:end-8 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition hover:bg-black/90"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <img
              src={galleryImages[zoomIndex]}
              alt={`${project.title} zoomed`}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[94vw] rounded-2xl object-contain shadow-2xl border border-white/10"
            />
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
