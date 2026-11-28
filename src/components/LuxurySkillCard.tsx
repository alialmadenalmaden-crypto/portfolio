"use client";

import React from "react";
import type { SkillItem } from "@/lib/db";
import { CheckCircle2, Sparkles } from "lucide-react";

interface TechMeta {
  subTags: string[];
  tierAr: string;
  tierEn: string;
  renderIcon: () => React.ReactNode;
}

function getUnifiedTechMeta(name: string, category: string): TechMeta {
  const lower = name.toLowerCase();

  if (lower.includes("react") || lower.includes("next")) {
    return {
      subTags: ["App Router", "SSR & ISR", "Server Actions", "React 19"],
      tierAr: "تمكّن متقدم جداً",
      tierEn: "Principal Mastery",
      renderIcon: () => (
        <svg viewBox="0 0 32 32" className="h-6 w-6 text-slate-800 dark:text-indigo-300" fill="none">
          <circle cx="16" cy="16" r="2.6" fill="currentColor" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="currentColor" strokeWidth="1.8" />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            transform="rotate(60 16 16)"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            transform="rotate(120 16 16)"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      ),
    };
  }

  if (lower.includes("typescript")) {
    return {
      subTags: ["Strict Types", "Generics", "Zod Schemas", "Type Safety"],
      tierAr: "أساسي يومي",
      tierEn: "Daily Core",
      renderIcon: () => (
        <svg viewBox="0 0 32 32" className="h-6 w-6 text-slate-800 dark:text-indigo-300" fill="none">
          <rect x="4" y="4" width="24" height="24" rx="5" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M10 15H17M13.5 15V23.5M23.5 16.5C22.8 15.7 21.8 15.4 20.7 15.6C19.5 15.8 19 16.7 19.3 17.5C19.6 18.4 20.9 18.8 22 19.2C23.3 19.7 24 20.5 23.7 21.8C23.4 23.1 21.9 23.7 20.4 23.4C19.4 23.2 18.8 22.6 18.4 22.1"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      ),
    };
  }

  if (lower.includes("tailwind")) {
    return {
      subTags: ["Design Systems", "Dark/Light Mode", "RTL & LTR", "Responsive UI"],
      tierAr: "هندسة واجهات",
      tierEn: "UI Systems",
      renderIcon: () => (
        <svg viewBox="0 0 32 32" className="h-6 w-6 text-slate-800 dark:text-indigo-300" fill="none">
          <path
            d="M16 9C12.3 9 10 10.8 9.1 14.5C10.5 12.7 12.1 12 13.9 12.5C15 12.8 15.7 13.6 16.6 14.5C18 15.9 19.6 17.5 23.1 17.5C26.8 17.5 29.1 15.7 30 12C28.6 13.8 27 14.5 25.2 14C24.1 13.7 23.4 12.9 22.5 12C21.1 10.6 19.5 9 16 9ZM9.1 17.5C5.4 17.5 3.1 19.3 2.2 23C3.6 21.2 5.2 20.5 7 21C8.1 21.3 8.8 22.1 9.7 23C11.1 24.4 12.7 26 16.2 26C19.9 26 22.2 24.2 23.1 20.5C21.7 22.3 20.1 23 18.3 22.5C17.2 22.2 16.5 21.4 15.6 20.5C14.2 19.1 12.6 17.5 9.1 17.5Z"
            fill="currentColor"
          />
        </svg>
      ),
    };
  }

  if (lower.includes("node") || lower.includes("nest") || lower.includes("express")) {
    return {
      subTags: ["RESTful APIs", "Microservices", "Modular Architecture", "Streams"],
      tierAr: "معمارية خلفية",
      tierEn: "Backend Core",
      renderIcon: () => (
        <svg viewBox="0 0 32 32" className="h-6 w-6 text-slate-800 dark:text-indigo-300" fill="none">
          <path
            d="M16 3.5L27 9.8V22.2L16 28.5L5 22.2V9.8L16 3.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M12 12V20L16 22.2L20 20V12L16 9.8L12 12Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      ),
    };
  }

  if (lower.includes("auth") || lower.includes("jwt") || lower.includes("security")) {
    return {
      subTags: ["JWT & Refresh", "OAuth2 / SSO", "RBAC Guards", "Rate Limiting"],
      tierAr: "أمن الأنظمة",
      tierEn: "Security Layer",
      renderIcon: () => (
        <svg viewBox="0 0 32 32" className="h-6 w-6 text-slate-800 dark:text-indigo-300" fill="none">
          <path
            d="M16 3.5L25.5 7.8V15.5C25.5 22 21.4 27 16 29C10.6 27 6.5 22 6.5 15.5V7.8L16 3.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="16" cy="15" r="2.4" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16 17.5V21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      ),
    };
  }

  if (lower.includes("postgres") || lower.includes("sql")) {
    return {
      subTags: ["ACID Modeling", "B-Tree Indexing", "Query Tuning", "Migrations"],
      tierAr: "هندسة البيانات",
      tierEn: "Data Architect",
      renderIcon: () => (
        <svg viewBox="0 0 32 32" className="h-6 w-6 text-slate-800 dark:text-indigo-300" fill="none">
          <ellipse cx="16" cy="8" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M6.5 8V16C6.5 18.1 10.8 19.8 16 19.8C21.2 19.8 25.5 18.1 25.5 16V8"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M6.5 16V24C6.5 26.1 10.8 27.8 16 27.8C21.2 27.8 25.5 26.1 25.5 24V16"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      ),
    };
  }

  if (lower.includes("prisma") || lower.includes("drizzle") || lower.includes("orm")) {
    return {
      subTags: ["Type-Safe SQL", "Schema Migrations", "Relation Joins", "Pooling"],
      tierAr: "إدارة البيانات",
      tierEn: "ORM Specialist",
      renderIcon: () => (
        <svg viewBox="0 0 32 32" className="h-6 w-6 text-slate-800 dark:text-indigo-300" fill="none">
          <path
            d="M17.5 4L6.8 21.5L14 28L26 23.8L17.5 4Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path d="M17.5 4L14 28" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      ),
    };
  }

  if (lower.includes("redis") || lower.includes("cach")) {
    return {
      subTags: ["In-Memory Cache", "Pub/Sub Events", "Session Store", "Sub-ms Latency"],
      tierAr: "تسريع الاستجابة",
      tierEn: "Performance Cache",
      renderIcon: () => (
        <svg viewBox="0 0 32 32" className="h-6 w-6 text-slate-800 dark:text-indigo-300" fill="none">
          <path d="M16 5.5L26.5 10.8L16 16L5.5 10.8L16 5.5Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M5.5 16L16 21.2L26.5 16" stroke="currentColor" strokeWidth="1.8" />
          <path d="M5.5 21.2L16 26.5L26.5 21.2" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      ),
    };
  }

  if (lower.includes("docker") || lower.includes("cloud") || lower.includes("git")) {
    return {
      subTags: ["Docker Containers", "CI/CD Pipelines", "Linux Servers", "Zero-Downtime"],
      tierAr: "بنية سحابية",
      tierEn: "Cloud & DevOps",
      renderIcon: () => (
        <svg viewBox="0 0 32 32" className="h-6 w-6 text-slate-800 dark:text-indigo-300" fill="none">
          <rect x="5" y="13" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.8" />
          <rect x="11" y="13" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.8" />
          <rect x="17" y="13" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.8" />
          <rect x="11" y="7" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M3.5 19.5H25C26.5 19.5 27.8 18 28.2 16.5C26.8 16 25.5 16.3 24.8 17.5C23.5 22.8 19 25.2 13 25.2C7 25.2 3.8 22.6 3.5 19.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      ),
    };
  }

  return {
    subTags:
      category === "frontend"
        ? ["Optimistic UI", "Client Cache", "Zustand", "TanStack Query"]
        : ["WebSockets", "Event Queues", "Realtime Sync", "Workers"],
    tierAr: "تزامن لحظي",
    tierEn: "Realtime Engine",
    renderIcon: () => (
      <svg viewBox="0 0 32 32" className="h-6 w-6 text-slate-800 dark:text-indigo-300" fill="none">
        <path
          d="M17.5 4.5L7.5 18H16L14.5 27.5L24.5 14H16L17.5 4.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
  };
}

export function LuxurySkillCard({
  skill,
  index,
  lang,
}: {
  skill: SkillItem;
  index: number;
  lang: "ar" | "en";
}) {
  const meta = getUnifiedTechMeta(skill.name, skill.category);
  const activeSegments = Math.round((Math.min(100, Math.max(40, skill.level)) / 100) * 10);

  const categoryLabel = (cat: string) => {
    switch (cat) {
      case "frontend":
        return lang === "ar" ? "الواجهات الأمامية" : "Frontend Architecture";
      case "backend":
        return lang === "ar" ? "الأنظمة الخلفية" : "Backend Engineering";
      case "database":
        return lang === "ar" ? "قواعد البيانات" : "Data & Persistence";
      case "devops":
        return lang === "ar" ? "السحابة والأدوات" : "DevOps & Cloud";
      default:
        return cat;
    }
  };

  return (
    <div className="group relative overflow-hidden cinema-card cinema-card-hover p-6 sm:p-7 flex flex-col justify-between">
      {/* Unified Theme Ambient Spotlight in Top Corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-gradient-to-br from-indigo-500/15 via-slate-400/5 to-transparent dark:from-indigo-400/20 dark:via-sky-400/5 dark:to-transparent blur-2xl opacity-70 transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative z-10">
        {/* Top Row: Unified Sculpted Glass Emblem + Unified Theme Badges */}
        <div className="flex items-start justify-between gap-4">
          <div className="relative flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-slate-200/90 bg-slate-50/90 p-3 shadow-sm transition-transform duration-300 group-hover:scale-105 dark:border-white/[0.1] dark:bg-white/[0.04]">
            {meta.renderIcon()}
          </div>

          <div className="flex flex-col items-end gap-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-slate-100/90 px-3 py-1 text-[11px] font-semibold text-slate-700 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-200">
              <Sparkles className="h-3 w-3 text-indigo-500 dark:text-indigo-400" />
              <span>{lang === "ar" ? meta.tierAr : meta.tierEn}</span>
            </span>
            <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
              {categoryLabel(skill.category)} • #{String(index + 1).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Technology Title & Description */}
        <div className="mt-5">
          <h3
            dir="ltr"
            className={`text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight ${
              lang === "ar" ? "text-right" : "text-left"
            }`}
          >
            {skill.name}
          </h3>

          <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300/90 leading-[1.85]">
            {lang === "ar" ? skill.description_ar : skill.description_en}
          </p>
        </div>

        {/* Unified Sub-Technology Chips */}
        <div className="mt-4 flex flex-wrap gap-1.5" dir="ltr">
          {meta.subTags.map((sub) => (
            <span
              key={sub}
              className="rounded-lg border border-slate-200/80 bg-slate-100/70 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600 dark:border-white/[0.07] dark:bg-white/[0.03] dark:text-slate-300"
            >
              {sub}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom: Unified 10-Segment Mastery Meter Matching the Theme */}
      <div className="relative z-10 mt-6 pt-4 border-t border-slate-200/70 dark:border-white/[0.08]">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-500 dark:text-slate-400">
            <CheckCircle2 className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
            <span>
              {lang === "ar" ? "مستوى الإتقان العملي" : "Production Proficiency"}
            </span>
          </span>
          <span className="font-mono font-bold text-slate-900 dark:text-white" dir="ltr">
            {skill.level}%
          </span>
        </div>

        <div className="grid grid-cols-10 gap-1.5" dir="ltr">
          {Array.from({ length: 10 }).map((_, segIdx) => {
            const isLit = segIdx < activeSegments;
            return (
              <div
                key={segIdx}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  isLit
                    ? "bg-slate-900 dark:bg-indigo-400"
                    : "bg-slate-200/80 dark:bg-white/[0.07]"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
