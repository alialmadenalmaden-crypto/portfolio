"use client";

import React from "react";
import type { ProjectItem } from "@/lib/db";
import { useApp } from "@/context/AppContext";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import { ExternalLink, Github, Sparkles, Eye } from "lucide-react";

export function LuxuryProjectCard({
  project,
  index,
  lang,
}: {
  project: ProjectItem;
  index: number;
  lang: "ar" | "en";
}) {
  const { setActiveCaseStudy } = useApp();

  let tags: string[] = [];
  try {
    tags = JSON.parse(project.tags);
  } catch {
    tags = [];
  }

  const title = lang === "ar" ? project.title_ar : project.title_en;
  const summary = lang === "ar" ? project.summary_ar : project.summary_en;
  const metrics = lang === "ar" ? project.metrics_ar : project.metrics_en;

  const resolveProjectImage = (key: string) => {
    const bp = process.env.NEXT_PUBLIC_BASE_PATH || "";
    if (key && (key.startsWith("http") || key.startsWith("data:"))) {
      return key;
    }
    if (key && key.startsWith("/")) {
      return `${bp}${key}`;
    }
    if (key === "project-fintech") return `${bp}/images/project-fintech.png?v=2`;
    if (key === "project-devtools") return `${bp}/images/project-devtools.png?v=2`;
    if (key === "project-health") return `${bp}/images/project-health.png?v=2`;
    if (key === "project-erp") return `${bp}/images/project-erp.png?v=2`;
    return `${bp}/images/ali-logo.jpg`;
  };

  const imgSrc = resolveProjectImage(project.image_url);

  return (
    <Tilt3DCard intensity={5}>
      <article className="group cinema-card cinema-card-hover h-full overflow-hidden flex flex-col justify-between p-4 sm:p-5">
        <div>
          {/* Large Widescreen 16:10 Project Showcase Image (Click opens Interactive Case Study Modal) */}
          <div
            onClick={() => setActiveCaseStudy(project)}
            className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[22px] bg-slate-900 border border-slate-200/70 dark:border-white/[0.08]"
          >
            <img
              src={imgSrc}
              alt={title}
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Soft Cinematic Bottom Gradient Vignette */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

            {/* Floating Glass Category & Year Badges Over Image */}
            <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
              <span className="rounded-full border border-white/20 bg-black/55 backdrop-blur-md px-3.5 py-1 text-xs font-semibold text-white">
                {project.category}
              </span>
              <span className="rounded-full border border-white/15 bg-black/55 backdrop-blur-md px-3 py-1 font-mono text-xs text-zinc-200">
                SCENE 0{index + 1} • {project.year}
              </span>
            </div>

            {/* Hover "Inspect Case Study" Pill Center Overlay */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/75 px-4 py-2 text-xs font-bold text-white backdrop-blur-md shadow-xl">
                <Eye className="h-3.5 w-3.5 text-theme-accent" />
                <span>
                  {lang === "ar"
                    ? "فتح دراسة الحالة والتفاصيل"
                    : "Inspect Case Study"}
                </span>
              </span>
            </div>

            {/* Floating Outcome Pill Bottom of Image */}
            <div className="absolute bottom-3.5 inset-x-3.5">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-black/65 backdrop-blur-md px-3.5 py-2 text-xs text-zinc-100">
                <Sparkles className="h-3.5 w-3.5 text-theme-accent shrink-0" />
                <span className="line-clamp-1">{metrics}</span>
              </div>
            </div>
          </div>

          {/* Spacious Editorial Typography Below Image */}
          <div className="px-2 pt-6 pb-2">
            <h3
              onClick={() => setActiveCaseStudy(project)}
              className="cursor-pointer text-xl sm:text-2xl font-bold text-slate-900 transition hover:text-theme-accent dark:text-white leading-snug"
            >
              {title}
            </h3>

            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300/90 leading-[1.85]">
              {summary}
            </p>
          </div>
        </div>

        {/* Bottom Tech Tags & Action Buttons */}
        <div className="mt-5 px-2 pt-4 border-t border-slate-200/70 dark:border-white/[0.08] space-y-4">
          <div className="flex flex-wrap gap-2" dir="ltr">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-slate-200/90 bg-slate-100/80 px-3 py-1 text-xs font-medium text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveCaseStudy(project)}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200/90 bg-white/80 px-3.5 py-2.5 text-xs font-bold text-slate-800 transition hover:border-slate-300 hover:bg-slate-100 dark:border-white/[0.12] dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/[0.1]"
              >
                <Eye className="h-3.5 w-3.5 text-theme-accent" />
                <span>{lang === "ar" ? "دراسة الحالة" : "Case Study"}</span>
              </button>

              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200/90 bg-white/80 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-950 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-200 dark:hover:bg-white/[0.09]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              )}
            </div>

            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cinema-primary inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-semibold"
              >
                <span>{lang === "ar" ? "معاينة المنصة" : "Live Preview"}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </article>
    </Tilt3DCard>
  );
}
