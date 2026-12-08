"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ProjectItem } from "@/lib/types";
import { Tilt3DCard } from "@/components/Tilt3DCard";
import {
  dbProjectToPortfolioProject,
  type PortfolioProject,
} from "@/lib/projectsPortfolio";
import { ExternalLink, Github, Sparkles, Eye, Layers, BookOpen } from "lucide-react";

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

export function LuxuryProjectCard({
  project,
  portfolio,
  index,
  lang,
}: {
  project: ProjectItem;
  portfolio?: PortfolioProject;
  index: number;
  lang: "ar" | "en";
}) {
  const router = useRouter();

  const item = portfolio || dbProjectToPortfolioProject(project, lang);
  const gallery = item.gallery.length > 0 ? item.gallery : [item.mainImage];
  const detailsHref = `/projects/details?slug=${encodeURIComponent(item.slug)}&id=${encodeURIComponent(String(item.id))}`;

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [item.id, gallery.length]);

  useEffect(() => {
    if (gallery.length <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveImageIdx((prev) => (prev + 1) % gallery.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [gallery.length, isPaused]);

  const openDetails = () => {
    router.push(detailsHref);
  };

  const externalLinks = [
    item.githubUrl
      ? {
          key: "github",
          label: "GitHub",
          url: item.githubUrl,
          icon: <Github className="h-4 w-4" />,
        }
      : null,
    item.liveUrl
      ? {
          key: "live",
          label: "Live Demo",
          url: item.liveUrl,
          icon: <ExternalLink className="h-4 w-4" />,
        }
      : null,
    item.linkedinUrl
      ? {
          key: "linkedin",
          label: "LinkedIn",
          url: item.linkedinUrl,
          icon: <LinkedInMark className="h-4 w-4 text-[#0A66C2]" />,
        }
      : null,
    item.figmaUrl
      ? {
          key: "figma",
          label: "Figma",
          url: item.figmaUrl,
          icon: <FigmaMark className="h-4 w-4" />,
        }
      : null,
    item.docsUrl
      ? {
          key: "docs",
          label: "Documentation",
          url: item.docsUrl,
          icon: <BookOpen className="h-4 w-4" />,
        }
      : null,
  ].filter(Boolean) as Array<{
    key: string;
    label: string;
    url: string;
    icon: React.ReactNode;
  }>;

  const metrics = (lang === "ar" ? project.metrics_ar : project.metrics_en)?.trim();

  return (
    <Tilt3DCard intensity={5}>
      <article
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="group cinema-card cinema-card-hover h-full overflow-hidden flex flex-col justify-between p-4 sm:p-5"
      >
        <div>
          {/* Primary Visual Focus: Uniform 16:10 Auto-Rotating Showcase Carousel */}
          <div
            role="button"
            tabIndex={0}
            onClick={openDetails}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openDetails();
              }
            }}
            aria-label={
              lang === "ar"
                ? `عرض تفاصيل مشروع ${item.title}`
                : `View details for ${item.title}`
            }
            className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[22px] bg-slate-900 border border-slate-200/70 dark:border-white/[0.08] focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            {gallery.map((imgUrl, idx) => (
              <img
                key={`${imgUrl}-${idx}`}
                src={imgUrl}
                alt={`${item.title} ${idx + 1}`}
                loading="lazy"
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105 ${
                  idx === activeImageIdx ? "opacity-100 scale-100" : "opacity-0 scale-[1.03] pointer-events-none"
                }`}
              />
            ))}

            {/* Soft Cinematic Bottom Gradient Vignette */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

            {/* Top Badges: Multi-Categories & Year / Slide Counter */}
            <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {item.categories.slice(0, 3).map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full border border-white/20 bg-black/60 backdrop-blur-md px-3 py-1 text-[11px] font-semibold text-white"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <span className="rounded-full border border-white/15 bg-black/60 backdrop-blur-md px-3 py-1 font-mono text-[11px] text-zinc-200 shrink-0">
                {gallery.length > 1
                  ? `${activeImageIdx + 1}/${gallery.length}`
                  : item.year
                  ? `${item.year} • #${String(index + 1).padStart(2, "0")}`
                  : `#${String(index + 1).padStart(2, "0")}`}
              </span>
            </div>

            {/* Hover Overlay Action */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/80 px-4 py-2 text-xs font-bold text-white backdrop-blur-md shadow-xl">
                <Eye className="h-3.5 w-3.5 text-theme-accent" />
                <span>{lang === "ar" ? "عرض التفاصيل" : "View Project"}</span>
              </span>
            </div>

            {/* Bottom Outcome Pill + Interactive Gallery Dots */}
            <div className="absolute bottom-3.5 inset-x-3.5 flex items-end justify-between gap-3">
              {metrics ? (
                <div className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-white/15 bg-black/65 backdrop-blur-md px-3.5 py-2 text-xs text-zinc-100">
                  <Sparkles className="h-3.5 w-3.5 text-theme-accent shrink-0" />
                  <span className="line-clamp-1">{metrics}</span>
                </div>
              ) : (
                <span />
              )}

              {gallery.length > 1 && (
                <div
                  className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 backdrop-blur-md px-2.5 py-1.5 shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  {gallery.map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      type="button"
                      aria-label={`Slide ${dotIdx + 1}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveImageIdx(dotIdx);
                      }}
                      className={`h-1.5 rounded-full transition-all ${
                        dotIdx === activeImageIdx
                          ? "w-4 bg-white"
                          : "w-1.5 bg-white/40 hover:bg-white/75"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Editorial Content Below Image */}
          <div className="px-2 pt-5 pb-2 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-bold tracking-wide text-theme-accent">
                {item.categories.join(" • ")}
              </span>
              {item.status && (
                <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                  {item.status}
                </span>
              )}
            </div>

            <h3
              onClick={openDetails}
              className="cursor-pointer text-xl sm:text-2xl font-bold text-slate-900 transition hover:text-theme-accent dark:text-white leading-snug"
            >
              {item.title}
            </h3>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300/90 leading-[1.8] line-clamp-3">
              {item.description}
            </p>

            {/* Verified Role Strip (Only rendered when actual roles exist) */}
            {item.role.length > 0 && (
              <div className="pt-1 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Layers className="h-3.5 w-3.5 text-theme-accent shrink-0" />
                <span className="truncate font-medium">
                  {lang === "ar" ? "الدور: " : "Role: "}
                  <span className="text-slate-700 dark:text-slate-200">
                    {item.role.slice(0, 3).join(" • ")}
                  </span>
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Technologies & Actions */}
        <div className="mt-4 px-2 pt-4 border-t border-slate-200/70 dark:border-white/[0.08] space-y-4">
          {item.technologies.length > 0 && (
            <div className="flex flex-wrap gap-1.5" dir="ltr">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-200/90 bg-slate-100/80 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            {/* Existing "عرض التفاصيل" button preserved cleanly — navigates to independent project details page */}
            <Link
              href={detailsHref}
              className="btn-cinema-primary inline-flex items-center gap-1.5 rounded-2xl px-4 py-2.5 text-xs font-bold shrink-0"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>{lang === "ar" ? "عرض التفاصيل" : "View Project"}</span>
            </Link>

            {/* Compact Dark-Compatible External Project Links Bar (Only displays available links) */}
            {externalLinks.length > 0 && (
              <div
                dir="ltr"
                aria-label={lang === "ar" ? "روابط المشروع الخارجية" : "External project links"}
                className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-slate-100/80 p-1 dark:border-white/[0.1] dark:bg-[#0b101d]/90"
              >
                {externalLinks.map((lnk) => (
                  <a
                    key={lnk.key}
                    href={lnk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={lnk.label}
                    aria-label={`${lnk.label} - ${item.title}`}
                    className="flex h-8 w-8 items-center justify-center rounded-xl text-slate-700 transition-all duration-200 hover:scale-105 hover:bg-white hover:text-slate-950 hover:shadow-sm dark:text-slate-200 dark:hover:bg-white/[0.12] dark:hover:text-white"
                  >
                    {lnk.icon}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </article>
    </Tilt3DCard>
  );
}
