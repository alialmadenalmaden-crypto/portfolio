"use client";

import React, { useMemo } from "react";
import type { SkillItem } from "@/lib/types";
import {
  Layout,
  Server,
  Database,
  Smartphone,
  Terminal,
  Palette,
} from "lucide-react";

export type SkillSectionId =
  | "frontend"
  | "backend"
  | "database"
  | "mobile"
  | "devops"
  | "design";

interface CategoryBoxDef {
  id: SkillSectionId;
  title: string;
  subtitleAr: string;
  subtitleEn: string;
  accentHex: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const SKILL_CATEGORIES: CategoryBoxDef[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    subtitleAr: "واجهات الويب التفاعلية",
    subtitleEn: "Interactive Web UI",
    accentHex: "#38BDF8",
    icon: Layout,
  },
  {
    id: "backend",
    title: "Backend Development",
    subtitleAr: "الخوادم والـ APIs",
    subtitleEn: "Server & API Architecture",
    accentHex: "#34D399",
    icon: Server,
  },
  {
    id: "database",
    title: "Database & Data Management",
    subtitleAr: "قواعد البيانات والـ ORM",
    subtitleEn: "Schemas, ORM & Cache",
    accentHex: "#A78BFA",
    icon: Database,
  },
  {
    id: "mobile",
    title: "Mobile Development",
    subtitleAr: "تطبيقات Android & iOS",
    subtitleEn: "Cross-Platform Mobile",
    accentHex: "#0284C7",
    icon: Smartphone,
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    subtitleAr: "السحابة والأتمتة والنشر",
    subtitleEn: "CI/CD, Containers & Cloud",
    accentHex: "#F59E0B",
    icon: Terminal,
  },
  {
    id: "design",
    title: "UI/UX & Design",
    subtitleAr: "تجربة المستخدم والهوية",
    subtitleEn: "Product Design & Systems",
    accentHex: "#F472B6",
    icon: Palette,
  },
];

// Curated entries for categories without dedicated DB rows yet
const SECTION_SUPPLEMENTAL_SKILLS: Partial<Record<SkillSectionId, SkillItem[]>> = {
  mobile: [
    {
      id: 9001,
      category: "frontend",
      name: "Flutter",
      level: 92,
      description_ar:
        "بناء تطبيقات موبايل عالية الأداء لنظامي Android و iOS بقاعدة كود موحدة وواجهات سلسة.",
      description_en:
        "Building smooth, natively compiled Android & iOS mobile apps from a single Flutter codebase.",
      featured: 1,
    },
    {
      id: 9002,
      category: "frontend",
      name: "React Native",
      level: 88,
      description_ar:
        "تطوير تطبيقات هاتف متكاملة باستخدام React و TypeScript والربط مع واجهات البرمجة الخلفية.",
      description_en:
        "Cross-platform mobile apps leveraging React, TypeScript, and native device APIs.",
      featured: 1,
    },
    {
      id: 9003,
      category: "frontend",
      name: "Dart & Mobile APIs",
      level: 90,
      description_ar:
        "تنظيم إدارة الحالة في تطبيقات الهاتف، التخزين المحلي، وربط الإشعارات والخدمات السحابية.",
      description_en:
        "Clean mobile state management, offline storage, push notifications, and REST integration.",
      featured: 1,
    },
  ],
  design: [
    {
      id: 9101,
      category: "frontend",
      name: "Figma UI/UX",
      level: 92,
      description_ar:
        "تصميم واجهات المستخدم، النماذج الأولية التفاعلية (Prototypes)، وبناء أنظمة تصميم متكاملة.",
      description_en:
        "Designing clean user interfaces, interactive prototypes, and scalable design systems in Figma.",
      featured: 1,
    },
    {
      id: 9102,
      category: "frontend",
      name: "UI/UX Design Systems",
      level: 94,
      description_ar:
        "تأسيس هوية بصرية موحدة، توثيق مكونات الواجهة، وتجربة مستخدم متجاوبة بالعربية والإنجليزية.",
      description_en:
        "Cohesive visual systems, reusable component tokens, and RTL/LTR accessible UX.",
      featured: 1,
    },
    {
      id: 9103,
      category: "frontend",
      name: "Interactive Motion & GSAP",
      level: 90,
      description_ar:
        "تصميم الحركات البصرية الدقيقة، انتقالات الصفحات، والرسوم التفاعلية عبر GSAP و Framer Motion.",
      description_en:
        "Crafting refined micro-interactions, SVG reveals, and fluid UI transitions.",
      featured: 1,
    },
  ],
};

export function getSkillsForCategory(
  skills: SkillItem[],
  categoryId: SkillSectionId
): SkillItem[] {
  const exactDbMatches = skills.filter(
    (sk) => sk.category.toLowerCase() === categoryId
  );

  if (categoryId === "mobile") {
    const mobileDb = skills.filter((sk) => {
      const n = sk.name.toLowerCase();
      return (
        sk.category.toLowerCase() === "mobile" ||
        n.includes("flutter") ||
        n.includes("dart") ||
        n.includes("react native") ||
        n.includes("android") ||
        n.includes("ios")
      );
    });
    return mobileDb.length > 0
      ? mobileDb
      : SECTION_SUPPLEMENTAL_SKILLS.mobile || [];
  }

  if (categoryId === "design") {
    const designDb = skills.filter((sk) => {
      const n = sk.name.toLowerCase();
      return (
        sk.category.toLowerCase() === "design" ||
        n.includes("figma") ||
        n.includes("ui/ux") ||
        n.includes("design")
      );
    });
    return designDb.length > 0
      ? designDb
      : SECTION_SUPPLEMENTAL_SKILLS.design || [];
  }

  return exactDbMatches;
}

export function SkillsCategoryCarousel({
  skills,
  lang,
  activeCategoryId,
  onSelectCategory,
}: {
  skills: SkillItem[];
  lang: "ar" | "en";
  activeCategoryId: SkillSectionId;
  onSelectCategory: (categoryId: SkillSectionId) => void;
}) {
  const countsByCategory = useMemo(() => {
    const map: Record<SkillSectionId, number> = {
      frontend: getSkillsForCategory(skills, "frontend").length,
      backend: getSkillsForCategory(skills, "backend").length,
      database: getSkillsForCategory(skills, "database").length,
      mobile: getSkillsForCategory(skills, "mobile").length,
      devops: getSkillsForCategory(skills, "devops").length,
      design: getSkillsForCategory(skills, "design").length,
    };
    return map;
  }, [skills]);

  return (
    <section
      aria-label={
        lang === "ar"
          ? "أقسام المهارات الرئيسية"
          : "Primary Technical Skill Categories"
      }
    >
      {/* SIX MAIN CATEGORY BOXES ONLY (Direct control for bottom Spotlight & Skills Marquee) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
        {SKILL_CATEGORIES.map((cat) => {
          const isActive = cat.id === activeCategoryId;
          const CatIcon = cat.icon;
          const count = countsByCategory[cat.id];

          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectCategory(cat.id)}
              className={`group relative flex flex-col justify-between gap-3 rounded-[24px] border p-4 text-start transition-all duration-300 ${
                isActive
                  ? "border-slate-900 bg-slate-900 text-white shadow-xl -translate-y-0.5 dark:border-white dark:bg-white dark:text-slate-950"
                  : "cinema-card hover:-translate-y-1 hover:border-slate-300 dark:hover:border-white/25"
              }`}
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${
                    isActive
                      ? "border-white/20 bg-white/15 dark:border-slate-900/15 dark:bg-slate-900/10"
                      : "border-slate-200/90 bg-slate-100/90 dark:border-white/[0.1] dark:bg-white/[0.05]"
                  }`}
                  style={!isActive ? { color: cat.accentHex } : undefined}
                >
                  <CatIcon className="h-5 w-5" />
                </div>

                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
                    isActive
                      ? "bg-white/20 text-white dark:bg-slate-900/15 dark:text-slate-950"
                      : "bg-slate-100 text-slate-500 dark:bg-white/[0.06] dark:text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </div>

              <div className="space-y-1">
                <h2
                  dir="ltr"
                  className={`text-xs sm:text-sm font-extrabold leading-snug ${
                    lang === "ar" ? "text-right" : "text-left"
                  }`}
                >
                  {cat.title}
                </h2>
                <p
                  className={`text-[11px] truncate ${
                    isActive
                      ? "text-white/75 dark:text-slate-600"
                      : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {lang === "ar" ? cat.subtitleAr : cat.subtitleEn}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
