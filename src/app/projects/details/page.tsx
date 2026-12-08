"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { getTechBrandProfile } from "@/components/TechBrandIcon";
import {
  normalizePortfolioList,
  type PortfolioProject,
} from "@/lib/projectsPortfolio";
import {
  ArrowLeft,
  ArrowRight,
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
  X,
} from "lucide-react";

function LinkedInMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function FigmaMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M9 3h3v6H9a3 3 0 0 1 0-6Z" fill="#F24E1E" />
      <path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z" fill="#FF7262" />
      <path d="M9 9h3v6H9a3 3 0 0 1 0-6Z" fill="#A259FF" />
      <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
      <path d="M9 15h3v3a3 3 0 0 1-3-3Z" fill="#0ACF83" />
    </svg>
  );
}

export default function ProjectDetailsPage() {
  const { lang, data, loading } = useApp();
  const [slugParam, setSlugParam] = useState<string>("");
  const [idParam, setIdParam] = useState<string>("");
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [bannerPaused, setBannerPaused] = useState(false);
  const [zoomIndex, setZoomIndex] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    setSlugParam(params.get("slug") || "");
    setIdParam(params.get("id") || "");
  }, []);

  const allProjects = useMemo(() => {
    const { softwareProjects, companyProfiles } = normalizePortfolioList(
      data?.projects || [],
      lang
    );
    return [...softwareProjects, ...companyProfiles];
  }, [data?.projects, lang]);

  const project: PortfolioProject | null = useMemo(() => {
    if (allProjects.length === 0) return null;
    if (slugParam) {
      const bySlug = allProjects.find((p) => p.slug === slugParam);
      if (bySlug) return bySlug;
    }
    if (idParam) {
      const byId = allProjects.find((p) => String(p.id) === idParam);
      if (byId) return byId;
    }
    return allProjects[0];
  }, [allProjects, slugParam, idParam]);

  const galleryImages = useMemo(() => {
    if (!project) return [];
    return project.gallery.length > 0 ? project.gallery : [project.mainImage];
  }, [project]);

  useEffect(() => {
    if (galleryImages.length <= 1 || bannerPaused || zoomIndex !== null) return;
    const timer = window.setInterval(() => {
      setActiveSlideIdx((prev) => (prev + 1) % galleryImages.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [galleryImages.length, bannerPaused, zoomIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && zoomIndex !== null) {
        setZoomIndex(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomIndex]);

  const BackIcon = lang === "ar" ? ArrowRight : ArrowLeft;

  if (loading && allProjects.length === 0) {
    return (
      <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-10 pb-20">
        <div className="cinema-card p-8 space-y-6 animate-pulse">
          <div className="h-6 w-40 rounded-xl bg-slate-200/70 dark:bg-white/10" />
          <div className="aspect-[16/9] w-full rounded-3xl bg-slate-200/70 dark:bg-white/[0.06]" />
          <div className="h-8 w-2/3 rounded-xl bg-slate-200/70 dark:bg-white/10" />
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-4 sm:px-6 pt-12 pb-20">
        <div className="cinema-card p-10 text-center space-y-4">
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">
            {lang === "ar" ? "المشروع غير موجود" : "Project Not Found"}
          </h1>
          <Link
            href="/projects"
            className="btn-cinema-primary inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-xs font-bold"
          >
            <BackIcon className="h-4 w-4" />
            <span>{lang === "ar" ? "العودة إلى معرض الأعمال" : "Back to Projects"}</span>
          </Link>
        </div>
      </div>
    );
  }

  const challengeText = project.challenge || project.description;
  const solutionText = project.solution;

  const externalLinks = [
    project.githubUrl
      ? {
          key: "github",
          label: "GitHub",
          url: project.githubUrl,
          icon: <Github className="h-4 w-4" />,
        }
      : null,
    project.liveUrl
      ? {
          key: "live",
          label: "Live Demo",
          url: project.liveUrl,
          icon: <ExternalLink className="h-4 w-4" />,
        }
      : null,
    project.linkedinUrl
      ? {
          key: "linkedin",
          label: "LinkedIn",
          url: project.linkedinUrl,
          icon: <LinkedInMark className="h-4 w-4 text-[#0A66C2]" />,
        }
      : null,
    project.figmaUrl
      ? {
          key: "figma",
          label: "Figma",
          url: project.figmaUrl,
          icon: <FigmaMark className="h-4 w-4" />,
        }
      : null,
    project.docsUrl
      ? {
          key: "docs",
          label: "Documentation",
          url: project.docsUrl,
          icon: <BookOpen className="h-4 w-4" />,
        }
      : null,
  ].filter(Boolean) as Array<{
    key: string;
    label: string;
    url: string;
    icon: React.ReactNode;
  }>;

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 pt-5 sm:pt-6 pb-14 space-y-5">
      {/* Top Breadcrumb Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/85 px-4 py-2.5 text-xs font-bold text-slate-800 shadow-sm transition hover:bg-white dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-100 dark:hover:bg-white/[0.1]"
        >
          <BackIcon className="h-4 w-4" />
          <span>{lang === "ar" ? "العودة إلى معرض الأعمال" : "Back to Projects"}</span>
        </Link>

        {externalLinks.length > 0 && (
          <div className="flex flex-wrap items-center gap-2" dir="ltr">
            {externalLinks.map((lnk) => (
              <a
                key={lnk.key}
                href={lnk.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/85 px-3.5 py-2 text-xs font-bold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:bg-white dark:border-white/[0.1] dark:bg-[#0d1322]/90 dark:text-white dark:hover:border-white/25"
              >
                {lnk.icon}
                <span>{lnk.label}</span>
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Main Details Card */}
      <article className="cinema-card overflow-hidden">
        {/* 1. PROJECT OVERVIEW HERO BANNER */}
        <div
          onMouseEnter={() => setBannerPaused(true)}
          onMouseLeave={() => setBannerPaused(false)}
          onClick={() => setZoomIndex(activeSlideIdx)}
          className="group relative aspect-[16/9] max-h-[440px] w-full cursor-zoom-in overflow-hidden bg-slate-950"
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

          <span className="absolute top-4 start-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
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
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveSlideIdx(
                    (activeSlideIdx - 1 + galleryImages.length) % galleryImages.length
                  );
                }}
                className="absolute start-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition hover:bg-black/85"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveSlideIdx((activeSlideIdx + 1) % galleryImages.length);
                }}
                className="absolute end-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition hover:bg-black/85"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div className="absolute bottom-6 inset-x-6 sm:inset-x-8 space-y-2.5">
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
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white drop-shadow">
              {project.title}
            </h1>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-10 space-y-9">
          {/* Overview Description + Impact */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-2">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-theme-accent">
                {lang === "ar" ? "نظرة عامة على المشروع" : "PROJECT OVERVIEW"}
              </span>
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 leading-[1.9]">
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

          {/* 2. PROJECT DETAILS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {challengeText && (
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 dark:border-white/[0.08] dark:bg-white/[0.02] space-y-2">
                <span className="font-mono text-xs font-bold text-theme-accent">
                  01 // {lang === "ar" ? "المشكلة ونطاق المشروع" : "PROBLEM & SCOPE"}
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
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Target className="h-4 w-4 text-theme-accent" />
                <span>{lang === "ar" ? "أهداف المشروع" : "Project Goals"}</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.goals.map((g) => (
                  <li
                    key={g}
                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.features.length > 0 && (
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 dark:border-white/[0.08] dark:bg-white/[0.02] space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Layers className="h-4 w-4 text-theme-accent" />
                <span>{lang === "ar" ? "أهم المميزات" : "Key Features"}</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
                  >
                    <CheckCircle2 className="h-4 w-4 text-theme-accent shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 3. MY ROLE */}
          {project.role.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                <Briefcase className="h-4 w-4 text-theme-accent" />
                <span>{lang === "ar" ? "دوري في تنفيذ المشروع" : "My Role"}</span>
              </div>
              <div className="flex flex-wrap gap-2.5" dir="ltr">
                {project.role.map((r) => (
                  <span
                    key={r}
                    className="inline-flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-800 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-100"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                    <span>{r}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 4. PROJECT GALLERY */}
          {galleryImages.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                  <Images className="h-4 w-4 text-theme-accent" />
                  <span>{lang === "ar" ? "معرض صور المشروع" : "Project Gallery"}</span>
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === "ar" ? "اضغط على أي صورة للتكبير" : "Click any image to zoom"}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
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

          {/* 5. TECHNOLOGIES USED */}
          {project.technologies.length > 0 && (
            <div className="pt-5 border-t border-slate-200/80 dark:border-white/[0.08] space-y-3">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {lang === "ar" ? "التقنيات المستخدمة" : "Technologies Used"}
              </h2>
              <div className="flex flex-wrap gap-2.5" dir="ltr">
                {project.technologies.map((tech) => {
                  const brand = getTechBrandProfile(tech, "frontend");
                  return (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-slate-100/80 px-3.5 py-1.5 font-mono text-xs font-semibold text-slate-800 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-200"
                    >
                      <span className="shrink-0">{brand.renderLogo("h-4 w-4")}</span>
                      <span>{tech}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </article>

      {/* Fullscreen Image Zoom Lightbox */}
      {zoomIndex !== null && galleryImages[zoomIndex] && (
        <div
          onClick={() => setZoomIndex(null)}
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
    </div>
  );
}
