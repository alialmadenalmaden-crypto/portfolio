import type { ProjectItem } from "@/lib/types";

export const PROJECT_FILTER_CATEGORIES = [
  "ALL",
  "Web Development",
  "Mobile Apps",
  "Dashboards",
  "Backend & APIs",
  "UI/UX Design",
] as const;

export type ProjectCategoryFilter = (typeof PROJECT_FILTER_CATEGORIES)[number];
export type SoftwareCategory = Exclude<ProjectCategoryFilter, "ALL">;

export interface PortfolioProject {
  id: number | string;
  title: string;
  titleAr?: string;
  titleEn?: string;
  slug: string;
  description: string;
  descriptionAr?: string;
  descriptionEn?: string;
  category: string;
  categories: string[];
  technologies: string[];
  role: string[];
  mainImage: string;
  gallery: string[];
  features: string[];
  goals?: string[];
  challenge?: string;
  solution?: string;
  liveUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  figmaUrl?: string;
  docsUrl?: string;
  status?: string;
  featured: boolean;
  year?: string;
  createdAt?: string;
  isCompanyProfile?: boolean;
  /** Original DB record when mapped from backend so existing modal/state stays compatible */
  rawProject?: ProjectItem;
}

export const CATEGORY_LABELS: Record<
  ProjectCategoryFilter,
  { ar: string; en: string }
> = {
  ALL: { ar: "الكل", en: "All" },
  "Web Development": { ar: "تطوير مواقع الويب", en: "Web Development" },
  "Mobile Apps": { ar: "تطبيقات الموبايل", en: "Mobile Apps" },
  Dashboards: { ar: "لوحات التحكم", en: "Dashboards" },
  "Backend & APIs": { ar: "Backend & APIs", en: "Backend & APIs" },
  "UI/UX Design": { ar: "UI/UX Design", en: "UI/UX Design" },
};

/**
 * Add curated multi-category software projects here when extending beyond `/admin`.
 * Keep fields optional-safe and only document verified work.
 */
export const CUSTOM_SOFTWARE_PROJECTS: PortfolioProject[] = [];

/**
 * Dedicated independent showcase for Company Profiles, Brochures,
 * Presentations, Brand Identity & Graphic Design works.
 * Kept strictly separate from software engineering projects.
 */
export const COMPANY_PROFILE_WORKS: PortfolioProject[] = [];

export function slugifyProjectTitle(input: string, fallbackId: string | number): string {
  const cleaned = input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
  return cleaned || `project-${fallbackId}`;
}

export function parseProjectGallery(rawImageUrl?: string | null): string[] {
  const val = (rawImageUrl || "").trim();
  if (!val) return [resolvePortfolioImage("")];

  if (val.startsWith("[")) {
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) {
        const list = parsed
          .map((item) => String(item || "").trim())
          .filter(Boolean)
          .map((item) => resolvePortfolioImage(item));
        if (list.length > 0) return list;
      }
    } catch {
      // Fallback to single image below
    }
  }

  return [resolvePortfolioImage(val)];
}

export function resolvePortfolioImage(key?: string | null): string {
  const bp = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const val = (key || "").trim();
  if (!val) return `${bp}/images/ali-logo.jpg`;
  if (val.startsWith("[")) {
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return resolvePortfolioImage(String(parsed[0] || ""));
      }
    } catch {
      // Ignore invalid JSON
    }
  }
  if (val.startsWith("http://") || val.startsWith("https://") || val.startsWith("data:")) {
    return val;
  }
  if (val.startsWith("/")) {
    return `${bp}${val}`;
  }
  if (val === "project-fintech") return `${bp}/images/project-fintech.png?v=2`;
  if (val === "project-devtools") return `${bp}/images/project-devtools.png?v=2`;
  if (val === "project-health") return `${bp}/images/project-health.png?v=2`;
  if (val === "project-erp") return `${bp}/images/project-erp.png?v=2`;
  return `${bp}/images/ali-logo.jpg`;
}

export function encodeProjectLinksBundle(links: {
  live?: string;
  linkedin?: string;
  figma?: string;
  docs?: string;
}): string {
  const live = (links.live || "").trim();
  const linkedin = (links.linkedin || "").trim();
  const figma = (links.figma || "").trim();
  const docs = (links.docs || "").trim();

  if (!linkedin && !figma && !docs) {
    return live;
  }

  return JSON.stringify({
    ...(live ? { live } : {}),
    ...(linkedin ? { linkedin } : {}),
    ...(figma ? { figma } : {}),
    ...(docs ? { docs } : {}),
  });
}

export function parseProjectLinks(
  rawLiveUrl?: string | null,
  rawGithubUrl?: string | null
): {
  liveUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  figmaUrl?: string;
  docsUrl?: string;
} {
  const val = (rawLiveUrl || "").trim();
  const githubUrl = sanitizeExternalUrl(rawGithubUrl, "github");

  if (val.startsWith("{")) {
    try {
      const parsed = JSON.parse(val) as Record<string, string | undefined>;
      return {
        liveUrl: sanitizeExternalUrl(parsed.live, "live"),
        githubUrl,
        linkedinUrl: sanitizeExternalUrl(parsed.linkedin, "live"),
        figmaUrl: sanitizeExternalUrl(parsed.figma, "live"),
        docsUrl: sanitizeExternalUrl(parsed.docs, "live"),
      };
    } catch {
      // Fallback below
    }
  }

  return {
    liveUrl: sanitizeExternalUrl(val, "live"),
    githubUrl,
  };
}

export function sanitizeExternalUrl(url?: string | null, type?: "github" | "live"): string | undefined {
  const val = (url || "").trim();
  if (!val) return undefined;

  const lower = val.toLowerCase().replace(/\/+$/, "");
  if (type === "github") {
    // Do not display generic root links without a real repository path
    if (lower === "https://github.com" || lower === "http://github.com") {
      return undefined;
    }
  }
  if (lower.startsWith("http://") || lower.startsWith("https://")) {
    return val;
  }
  return `https://${val}`;
}

export function parseProjectTechnologies(rawTags?: string | null): string[] {
  if (!rawTags) return [];
  try {
    const parsed = JSON.parse(rawTags);
    if (Array.isArray(parsed)) {
      return parsed.map((t) => String(t).trim()).filter(Boolean);
    }
  } catch {
    return rawTags
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function isCompanyProfileCategory(category?: string | null): boolean {
  const lower = (category || "").toLowerCase();
  return (
    lower.includes("company profile") ||
    lower.includes("graphic") ||
    lower.includes("brochure") ||
    lower.includes("presentation") ||
    lower.includes("branding") ||
    lower.includes("بروفايل") ||
    lower.includes("جرافيك")
  );
}

/**
 * Infers normalized portfolio categories from an existing DB project's real
 * category, description, and technologies without inventing capabilities.
 */
export function inferSoftwareCategories(project: ProjectItem, technologies: string[]): string[] {
  const haystack = [
    project.category,
    project.title_ar,
    project.title_en,
    project.summary_ar,
    project.summary_en,
    ...technologies,
  ]
    .join(" ")
    .toLowerCase();

  const cats = new Set<string>();

  if (
    haystack.includes("full-stack") ||
    haystack.includes("next.js") ||
    haystack.includes("react") ||
    haystack.includes("web") ||
    haystack.includes("موقع") ||
    haystack.includes("ويب") ||
    haystack.includes("portal") ||
    haystack.includes("commerce")
  ) {
    cats.add("Web Development");
  }

  if (
    haystack.includes("mobile") ||
    haystack.includes("flutter") ||
    haystack.includes("react native") ||
    haystack.includes("android") ||
    haystack.includes("ios") ||
    haystack.includes("تطبيق موبايل") ||
    haystack.includes("تطبيق جوال") ||
    haystack.includes("تطبيقات الموبايل") ||
    haystack.includes("تطبيق هاتف")
  ) {
    cats.add("Mobile Apps");
  }

  if (
    haystack.includes("dashboard") ||
    haystack.includes("erp") ||
    haystack.includes("telemetry") ||
    haystack.includes("analytics") ||
    haystack.includes("observability") ||
    haystack.includes("monitor") ||
    haystack.includes("لوحة تحكم") ||
    haystack.includes("لوحات تحكم") ||
    haystack.includes("لوحات التحكم") ||
    haystack.includes("لوحة إدارة")
  ) {
    cats.add("Dashboards");
  }

  if (
    haystack.includes("backend") ||
    haystack.includes("api") ||
    haystack.includes("node.js") ||
    haystack.includes("nestjs") ||
    haystack.includes("postgresql") ||
    haystack.includes("prisma") ||
    haystack.includes("redis") ||
    haystack.includes("sqlite") ||
    haystack.includes("websocket") ||
    haystack.includes("devtools")
  ) {
    cats.add("Backend & APIs");
  }

  if (
    haystack.includes("ui/ux") ||
    haystack.includes("figma") ||
    haystack.includes("ux")
  ) {
    cats.add("UI/UX Design");
  }

  if (cats.size === 0 && project.category) {
    cats.add(project.category);
  }

  return Array.from(cats);
}

/**
 * Derives explicit verified role badges strictly from real project metadata
 * stored on the record (never fabricates unperformed roles).
 */
export function deriveVerifiedRoles(
  project: ProjectItem,
  categories: string[],
  technologies: string[]
): string[] {
  const roles: string[] = [];
  const catLower = (project.category || "").toLowerCase();
  const techLower = technologies.join(" ").toLowerCase();

  if (
    catLower.includes("full-stack") ||
    categories.includes("Web Development") ||
    techLower.includes("react") ||
    techLower.includes("next")
  ) {
    roles.push("Frontend Development");
  }

  if (
    catLower.includes("full-stack") ||
    catLower.includes("backend") ||
    categories.includes("Backend & APIs") ||
    techLower.includes("node") ||
    techLower.includes("nest") ||
    techLower.includes("api")
  ) {
    roles.push("Backend Development");
  }

  if (
    techLower.includes("postgres") ||
    techLower.includes("prisma") ||
    techLower.includes("sqlite") ||
    techLower.includes("redis") ||
    techLower.includes("sql")
  ) {
    roles.push("Database Design");
  }

  if (
    techLower.includes("api") ||
    techLower.includes("stripe") ||
    techLower.includes("websocket")
  ) {
    roles.push("API Integration");
  }

  if (categories.includes("UI/UX Design")) {
    roles.push("UI/UX Design");
  }

  return roles;
}

export function parseExplicitCategories(rawCategory?: string | null): string[] {
  const raw = (rawCategory || "").trim();
  if (!raw) return [];
  if (raw.includes("|")) {
    return raw
      .split("|")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  const knownSingle = PROJECT_FILTER_CATEGORIES.filter((c) => c !== "ALL") as string[];
  if (knownSingle.includes(raw)) {
    return [raw];
  }
  return [];
}

export function dbProjectToPortfolioProject(
  project: ProjectItem,
  lang: "ar" | "en" = "ar"
): PortfolioProject {
  const technologies = parseProjectTechnologies(project.tags);
  const companyProfile = isCompanyProfileCategory(project.category);
  const explicitCats = parseExplicitCategories(project.category);
  const categories = companyProfile
    ? ["Company Profiles & Graphic Design"]
    : explicitCats.length > 0
    ? explicitCats
    : inferSoftwareCategories(project, technologies);

  const gallery = parseProjectGallery(project.image_url);
  const mainImage = gallery[0] || resolvePortfolioImage(project.image_url);
  const title = lang === "ar" ? project.title_ar : project.title_en;
  const description = lang === "ar" ? project.summary_ar : project.summary_en;
  const metrics = (lang === "ar" ? project.metrics_ar : project.metrics_en)?.trim();

  const parsedLinks = parseProjectLinks(project.live_url, project.github_url);

  return {
    id: project.id,
    title: title || project.title_en || project.title_ar,
    titleAr: project.title_ar,
    titleEn: project.title_en,
    slug: slugifyProjectTitle(project.title_en || project.title_ar, project.id),
    description: description || project.summary_en || project.summary_ar,
    descriptionAr: project.summary_ar,
    descriptionEn: project.summary_en,
    category: categories[0] || project.category || "Web Development",
    categories,
    technologies,
    role: companyProfile ? [] : deriveVerifiedRoles(project, categories, technologies),
    mainImage,
    gallery,
    features: [],
    goals: undefined,
    challenge: undefined,
    solution: metrics || undefined,
    liveUrl: parsedLinks.liveUrl,
    githubUrl: parsedLinks.githubUrl,
    linkedinUrl: parsedLinks.linkedinUrl,
    figmaUrl: parsedLinks.figmaUrl,
    docsUrl: parsedLinks.docsUrl,
    status: undefined,
    featured: Boolean(project.featured),
    year: project.year,
    isCompanyProfile: companyProfile,
    rawProject: project,
  };
}

export function normalizePortfolioList(
  dbProjects: ProjectItem[],
  lang: "ar" | "en" = "ar"
): {
  softwareProjects: PortfolioProject[];
  companyProfiles: PortfolioProject[];
} {
  const mapped = dbProjects.map((p) => dbProjectToPortfolioProject(p, lang));

  const seenSlugs = new Set(mapped.map((p) => p.slug));
  const combined = [
    ...mapped,
    ...CUSTOM_SOFTWARE_PROJECTS.filter((p) => !seenSlugs.has(p.slug)),
    ...COMPANY_PROFILE_WORKS.filter((p) => !seenSlugs.has(p.slug)),
  ];

  // Sort newest -> oldest when year or createdAt is available
  combined.sort((a, b) => {
    const yearA = Number(a.year || 0);
    const yearB = Number(b.year || 0);
    if (yearB !== yearA) return yearB - yearA;
    if (a.createdAt && b.createdAt) {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    return Number(b.id || 0) - Number(a.id || 0);
  });

  return {
    softwareProjects: combined.filter((p) => !p.isCompanyProfile),
    companyProfiles: combined.filter((p) => Boolean(p.isCompanyProfile)),
  };
}

export function portfolioProjectToDbShape(p: PortfolioProject): ProjectItem {
  if (p.rawProject) return p.rawProject;
  return {
    id: typeof p.id === "number" ? p.id : Number(p.id) || 0,
    title_ar: p.titleAr || p.title,
    title_en: p.titleEn || p.title,
    summary_ar: p.descriptionAr || p.description,
    summary_en: p.descriptionEn || p.description,
    category: p.category,
    tags: JSON.stringify(p.technologies),
    image_url: p.mainImage,
    live_url: p.liveUrl || "",
    github_url: p.githubUrl || "",
    metrics_ar: p.solution || "",
    metrics_en: p.solution || "",
    featured: p.featured ? 1 : 0,
    year: p.year || "",
  };
}
