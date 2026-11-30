"use client";

import React from "react";
import { parseSkillMeta } from "@/lib/skillMeta";

export interface TechBrandProfile {
  shortName: string;
  tagAr: string;
  tagEn: string;
  tierAr: string;
  tierEn: string;
  archRoleAr: string;
  archRoleEn: string;
  subTags: string[];
  renderLogo: (className?: string) => React.ReactNode;
}

export function getTechBrandProfile(rawName: string, category: string): TechBrandProfile {
  const meta = parseSkillMeta(rawName);
  const name = meta.en || meta.ar || rawName;
  const customIcon = meta.icon;
  const lower = `${name} ${customIcon}`.toLowerCase();

  const customRenderer = customIcon
    ? customIcon.startsWith("data:") ||
      customIcon.startsWith("http://") ||
      customIcon.startsWith("https://") ||
      customIcon.startsWith("/")
      ? (className = "h-6 w-6") => (
          <img
            src={customIcon}
            alt={name}
            className={`${className} object-contain rounded-md`}
          />
        )
      : null
    : null;

  if (customRenderer) {
    return {
      shortName: name,
      tagAr: "مهارة تقنية متخصصة",
      tagEn: "Specialized Skill",
      tierAr: "خبرة عملية",
      tierEn: "Production Skill",
      archRoleAr: "تقنية مضافة من لوحة التحكم وتُستخدم في بناء وتطوير المشاريع الحديثة.",
      archRoleEn: "Custom engineering skill managed directly from the dashboard.",
      subTags: [name, category.toUpperCase()],
      renderLogo: customRenderer,
    };
  }

  // Flutter
  if (lower.includes("flutter")) {
    return {
      shortName: name,
      tagAr: "تطوير تطبيقات الموبايل",
      tagEn: "Cross-Platform Mobile",
      tierAr: "تطبيقات Android & iOS",
      tierEn: "Mobile Craft",
      archRoleAr: "بناء تطبيقات موبايل عالية الأداء لنظامي Android و iOS بقاعدة كود موحّدة.",
      archRoleEn: "Building smooth native-compiled Android & iOS applications from a single codebase.",
      subTags: ["Dart", "Android & iOS", "State Management", "REST APIs"],
      renderLogo: (className = "h-6 w-6") => (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path d="M18.5 3.5L6 16l3.8 3.8L26 3.5h-7.5z" fill="currentColor" fillOpacity="0.85" />
          <path d="M18.5 15.2L11.7 22l6.8 6.5H26l-6.8-6.5 6.8-6.8h-7.5z" fill="currentColor" />
        </svg>
      ),
    };
  }

  // Python
  if (lower.includes("python")) {
    return {
      shortName: name,
      tagAr: "البرمجة والذكاء الاصطناعي",
      tagEn: "Backend & AI Engineering",
      tierAr: "خوادم وأتمتة",
      tierEn: "Backend & Automation",
      archRoleAr: "تطوير الخدمات الخلفية، الأتمتة، ومعالجة البيانات وتكاملات الذكاء الاصطناعي.",
      archRoleEn: "Backend APIs, automation workflows, and AI/data engineering.",
      subTags: ["FastAPI", "Django", "Automation", "AI / ML"],
      renderLogo: (className = "h-6 w-6") => (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path d="M15.8 4C11 4 11.4 6.1 11.4 6.1V8.8H16V9.6H9.2C9.2 9.6 6 9.2 6 14.1C6 19 8.8 18.8 8.8 18.8H10.6V16.4C10.6 16.4 10.5 13.6 13.4 13.6H18.1C18.1 13.6 20.6 13.6 20.6 11.1V6.6C20.6 6.6 21 4 15.8 4ZM13.5 5.6C14 5.6 14.4 6 14.4 6.5C14.4 7 14 7.4 13.5 7.4C13 7.4 12.6 7 12.6 6.5C12.6 6 13 5.6 13.5 5.6Z" fill="currentColor" />
          <path d="M16.2 28C21 28 20.6 25.9 20.6 25.9V23.2H16V22.4H22.8C22.8 22.4 26 22.8 26 17.9C26 13 23.2 13.2 23.2 13.2H21.4V15.6C21.4 15.6 21.5 18.4 18.6 18.4H13.9C13.9 18.4 11.4 18.4 11.4 20.9V25.4C11.4 25.4 11 28 16.2 28ZM18.5 26.4C18 26.4 17.6 26 17.6 25.5C17.6 25 18 24.6 18.5 24.6C19 24.6 19.4 25 19.4 25.5C19.4 26 19 26.4 18.5 26.4Z" fill="currentColor" fillOpacity="0.72" />
        </svg>
      ),
    };
  }

  // Figma / Design
  if (lower.includes("figma") || lower.includes("design") || lower.includes("ui/ux")) {
    return {
      shortName: name,
      tagAr: "تصميم الواجهات وتجربة المستخدم",
      tagEn: "UI/UX & Product Design",
      tierAr: "تصميم احترافي",
      tierEn: "Design Systems",
      archRoleAr: "تصميم واجهات عصرية وأنظمة تصميم متكاملة ونماذج تفاعلية قبل التنفيذ البرمجي.",
      archRoleEn: "Crafting design systems, wireframes, and high-fidelity interactive prototypes.",
      subTags: ["UI/UX", "Design Systems", "Prototyping", "Responsive"],
      renderLogo: (className = "h-6 w-6") => (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path d="M12.5 5H16V12H12.5A3.5 3.5 0 0 1 12.5 5Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16 5H19.5A3.5 3.5 0 0 1 19.5 12H16V5Z" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12.5 12H16V19H12.5A3.5 3.5 0 0 1 12.5 12Z" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="19.5" cy="15.5" r="3.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12.5 19H16V22.5A3.5 3.5 0 1 1 12.5 19Z" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      ),
    };
  }

  // Firebase / Supabase
  if (lower.includes("firebase") || lower.includes("supabase")) {
    return {
      shortName: name,
      tagAr: "قواعد بيانات وخدمات سحابية",
      tagEn: "Cloud Backend Platform",
      tierAr: "سحابة فورية",
      tierEn: "Realtime Cloud",
      archRoleAr: "إدارة المصادقة، قواعد البيانات اللحظية، والتخزين السحابي بسرعة وموثوقية.",
      archRoleEn: "Realtime databases, cloud authentication, and serverless storage.",
      subTags: ["Auth", "Realtime DB", "Cloud Storage", "APIs"],
      renderLogo: (className = "h-6 w-6") => (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path d="M17.5 4L7 18.5h8.2L14.5 28L25 13.5h-8.2L17.5 4z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      ),
    };
  }

  // 1. Next.js
  if (lower.includes("next")) {
    return {
      shortName: "Next.js 15",
      tagAr: "إطار عمل Full-Stack",
      tagEn: "Full-Stack React Framework",
      tierAr: "تمكّن متقدم جداً",
      tierEn: "Principal Mastery",
      archRoleAr: "الركيزة الأساسية لبناء تطبيقات الويب الحديثة مع SSR و App Router وتحسين محركات البحث.",
      archRoleEn: "Primary framework for server-rendered, edge-ready web applications.",
      subTags: ["App Router", "Server Actions", "SSR & ISR", "Edge Middleware", "SEO"],
      renderLogo: (className = "h-6 w-6") => (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <circle cx="16" cy="16" r="13" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M11.5 21.5V10.5L22.5 24.5M20.5 10.5V17.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    };
  }

  // 2. React
  if (lower.includes("react")) {
    return {
      shortName: "React 19",
      tagAr: "مكتبة واجهات المستخدم",
      tagEn: "UI Component Library",
      tierAr: "تمكّن متقدم جداً",
      tierEn: "Principal Mastery",
      archRoleAr: "بناء مكونات واجهة تفاعلية قابلة لإعادة الاستخدام مع إدارة حالة متقدمة.",
      archRoleEn: "Building composable, reactive user interfaces with concurrent rendering.",
      subTags: ["Hooks & Context", "Server Components", "Suspense", "Custom Hooks", "Framer Motion"],
      renderLogo: (className = "h-6 w-6") => (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <circle cx="16" cy="16" r="2.4" fill="currentColor" />
          <ellipse cx="16" cy="16" rx="12.5" ry="4.8" stroke="currentColor" strokeWidth="1.75" />
          <ellipse cx="16" cy="16" rx="12.5" ry="4.8" transform="rotate(60 16 16)" stroke="currentColor" strokeWidth="1.75" />
          <ellipse cx="16" cy="16" rx="12.5" ry="4.8" transform="rotate(120 16 16)" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      ),
    };
  }

  // 3. TypeScript
  if (lower.includes("typescript")) {
    return {
      shortName: "TypeScript",
      tagAr: "برمجة آمنة الأنواع",
      tagEn: "Type-Safe Language",
      tierAr: "أساسي يومي",
      tierEn: "Daily Core",
      archRoleAr: "ضمان أمان الأنواع البرمجية ومنع الأخطاء بين الواجهة الأمامية والخادم وقاعدة البيانات.",
      archRoleEn: "Strict compile-time type safety across client and backend boundaries.",
      subTags: ["Strict Mode", "Generics", "Zod Schemas", "Utility Types", "Type Inference"],
      renderLogo: (className = "h-6 w-6") => (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <rect x="3.5" y="3.5" width="25" height="25" rx="6" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M9.5 14.5H16.5M13 14.5V23.5M23.5 16.2C22.8 15.4 21.7 15.1 20.6 15.3C19.4 15.5 18.9 16.4 19.2 17.2C19.5 18.1 20.8 18.5 21.9 18.9C23.2 19.4 24 20.2 23.7 21.6C23.4 23 21.8 23.6 20.3 23.3C19.3 23.1 18.6 22.5 18.2 21.9"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    };
  }

  // 4. Tailwind CSS
  if (lower.includes("tailwind")) {
    return {
      shortName: "Tailwind CSS",
      tagAr: "نظام تصميم الواجهات",
      tagEn: "Utility-First CSS System",
      tierAr: "هندسة واجهات",
      tierEn: "UI Systems",
      archRoleAr: "تصميم أنظمة واجهات متناسقة ومتجاوبة تدعم الوضع الليلي والنهاري وتعدد اللغات.",
      archRoleEn: "Crafting responsive design systems, dark/light themes, and RTL/LTR layouts.",
      subTags: ["Design Tokens", "Dark & Light Mode", "RTL & LTR", "Responsive Grid", "Animations"],
      renderLogo: (className = "h-6 w-6") => (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path
            d="M16 8.5C12.1 8.5 9.7 10.4 8.7 14.3C10.2 12.4 11.9 11.7 13.8 12.2C14.9 12.5 15.7 13.3 16.6 14.3C18.1 15.8 19.8 17.5 23.5 17.5C27.4 17.5 29.8 15.6 30.8 11.7C29.3 13.6 27.6 14.3 25.7 13.8C24.6 13.5 23.8 12.7 22.9 11.7C21.4 10.2 19.7 8.5 16 8.5ZM8.7 17.5C4.8 17.5 2.4 19.4 1.4 23.3C2.9 21.4 4.6 20.7 6.5 21.2C7.6 21.5 8.4 22.3 9.3 23.3C10.8 24.8 12.5 26.5 16.2 26.5C20.1 26.5 22.5 24.6 23.5 20.7C22 22.6 20.3 23.3 18.4 22.8C17.3 22.5 16.5 21.7 15.6 20.7C14.1 19.2 12.4 17.5 8.7 17.5Z"
            fill="currentColor"
          />
        </svg>
      ),
    };
  }

  // 5. Node.js
  if (lower.includes("node")) {
    return {
      shortName: "Node.js",
      tagAr: "بيئة تشغيل الخوادم",
      tagEn: "Backend Runtime Engine",
      tierAr: "معمارية خلفية",
      tierEn: "Backend Core",
      archRoleAr: "تطوير الخوادم والخدمات الخلفية غير المتزامنة عالية الأداء.",
      archRoleEn: "Event-driven, non-blocking backend runtime for scalable network applications.",
      subTags: ["Event Loop", "RESTful APIs", "Streams & Buffers", "Worker Threads", "Cluster"],
      renderLogo: (className = "h-6 w-6") => (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path
            d="M16 3L27.2 9.5V22.5L16 29L4.8 22.5V9.5L16 3Z"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 12V19.5L16 22L20.5 19.5V12L16 9.5L11.5 12Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M16 9.5V22" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      ),
    };
  }

  // 6. NestJS
  if (lower.includes("nest") || lower.includes("express")) {
    return {
      shortName: "NestJS & Express",
      tagAr: "هندسة الـ APIs والخدمات",
      tagEn: "Enterprise API Framework",
      tierAr: "معمارية خلفية",
      tierEn: "API Architect",
      archRoleAr: "بناء واجهات برمجية معيارية (Modular APIs) مع حقن الاعتماديات وفحص البيانات.",
      archRoleEn: "Modular backend architecture with dependency injection, guards, and pipes.",
      subTags: ["Dependency Injection", "Controllers & Guards", "OpenAPI / Swagger", "Microservices"],
      renderLogo: (className = "h-6 w-6") => (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path
            d="M16 3.5C9.5 3.5 4.5 8.5 4.5 15C4.5 20.4 8.1 24.9 13 26.2L16 28.5L19 26.2C23.9 24.9 27.5 20.4 27.5 15C27.5 8.5 22.5 3.5 16 3.5Z"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M11 19V11L16 16.5L21 11V19"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    };
  }

  // 7. PostgreSQL
  if (lower.includes("postgres") || lower.includes("sql")) {
    return {
      shortName: "PostgreSQL",
      tagAr: "قواعد بيانات علائقية",
      tagEn: "Relational SQL Database",
      tierAr: "هندسة البيانات",
      tierEn: "Data Architect",
      archRoleAr: "تصميم الجداول العلائقية، الفهرسة المركبة، وضمان سلامة المعاملات المالية (ACID).",
      archRoleEn: "Enterprise relational database modeling, B-Tree indexing, and ACID transactions.",
      subTags: ["ACID Transactions", "Composite Indexes", "JSONB Queries", "Query Tuning"],
      renderLogo: (className = "h-6 w-6") => (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <ellipse
            cx="16"
            cy="7.5"
            rx="10"
            ry="4"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.85"
          />
          <path
            d="M6 7.5V16C6 18.2 10.5 20 16 20C21.5 20 26 18.2 26 16V7.5"
            stroke="currentColor"
            strokeWidth="1.85"
          />
          <path
            d="M6 16V24.5C6 26.7 10.5 28.5 16 28.5C21.5 28.5 26 26.7 26 24.5V16"
            stroke="currentColor"
            strokeWidth="1.85"
          />
          <circle cx="11" cy="14" r="1" fill="currentColor" />
          <circle cx="11" cy="22.5" r="1" fill="currentColor" />
        </svg>
      ),
    };
  }

  // 8. Prisma ORM
  if (lower.includes("prisma") || lower.includes("drizzle") || lower.includes("orm")) {
    return {
      shortName: "Prisma ORM",
      tagAr: "إدارة وترحيل البيانات",
      tagEn: "Type-Safe Database ORM",
      tierAr: "إدارة البيانات",
      tierEn: "ORM Specialist",
      archRoleAr: "ربط الكود بقاعدة البيانات مع توليد أنواع TypeScript تلقائياً وإدارة الترحيلات.",
      archRoleEn: "Auto-generated type-safe database client and declarative schema migrations.",
      subTags: ["Schema Modeling", "Automated Migrations", "Relation Joins", "Connection Pooling"],
      renderLogo: (className = "h-6 w-6") => (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path
            d="M17.2 3.5L6.2 21.2L13.8 28.5L26.2 24.2L17.2 3.5Z"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M17.2 3.5L13.8 28.5M15.2 19.5L26.2 24.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      ),
    };
  }

  // 9. Redis
  if (lower.includes("redis") || lower.includes("cach")) {
    return {
      shortName: "Redis Cache",
      tagAr: "تخزين مؤقت فائق السرعة",
      tagEn: "In-Memory Data Store",
      tierAr: "تسريع الأداء",
      tierEn: "Performance Layer",
      archRoleAr: "تخزين الاستعلامات المتكررة في الذاكرة لتقليص زمن الاستجابة إلى أقل من أجزاء الثانية.",
      archRoleEn: "Sub-millisecond in-memory caching, rate limiting, and pub/sub event streams.",
      subTags: ["In-Memory Cache", "Pub/Sub Messaging", "Rate Limiting", "Session Store"],
      renderLogo: (className = "h-6 w-6") => (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path
            d="M16 4.5L27 10L16 15.5L5 10L16 4.5Z"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          <path
            d="M5 15.5L16 21L27 15.5"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 21L16 26.5L27 21"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    };
  }

  // 10. Auth & Security
  if (lower.includes("auth") || lower.includes("jwt") || lower.includes("security")) {
    return {
      shortName: "JWT & OAuth2",
      tagAr: "أمن الأنظمة والصلاحيات",
      tagEn: "Authentication & RBAC",
      tierAr: "حماية الأنظمة",
      tierEn: "Security Hardened",
      archRoleAr: "تأمين جلسات المستخدمين، تشفير التوكنات، وإدارة الصلاحيات متعددة الأدوار (RBAC).",
      archRoleEn: "End-to-end authentication flows, JWT rotation, and granular RBAC permissions.",
      subTags: ["JWT & Refresh Tokens", "OAuth2 / SSO", "RBAC Permissions", "CSRF & CORS Guards"],
      renderLogo: (className = "h-6 w-6") => (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path
            d="M16 3.5L26 7.8V15.5C26 22.2 21.7 27.3 16 29.3C10.3 27.3 6 22.2 6 15.5V7.8L16 3.5Z"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinejoin="round"
          />
          <rect x="12" y="14.5" width="8" height="6.5" rx="1.8" stroke="currentColor" strokeWidth="1.75" />
          <path d="M13.5 14.5V12.2C13.5 10.8 14.6 9.8 16 9.8C17.4 9.8 18.5 10.8 18.5 12.2V14.5" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      ),
    };
  }

  // 11. Git & CI/CD
  if (lower.includes("git") || lower.includes("ci/cd")) {
    return {
      shortName: "Git & CI/CD",
      tagAr: "إدارة الأكواد والأتمتة",
      tagEn: "Version Control & Automation",
      tierAr: "أتمتة مستمرة",
      tierEn: "DevOps Pipeline",
      archRoleAr: "إدارة فروع الكود وأتمتة اختبارات الجودة والنشر التلقائي عبر GitHub Actions.",
      archRoleEn: "Automated build, lint, test, and zero-downtime deployment workflows.",
      subTags: ["GitHub Actions", "Automated Testing", "Branch Workflows", "Release Pipelines"],
      renderLogo: (className = "h-6 w-6") => (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <circle cx="9" cy="8" r="2.8" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.85" />
          <circle cx="9" cy="24" r="2.8" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.85" />
          <circle cx="23" cy="16" r="2.8" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.85" />
          <path
            d="M9 10.8V21.2M9 11.5C9 14.5 12 16 20.2 16"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      ),
    };
  }

  // 12. Docker & Cloud
  if (lower.includes("docker") || lower.includes("cloud") || lower.includes("linux")) {
    return {
      shortName: "Docker & Cloud",
      tagAr: "الحاويات والاستضافة السحابية",
      tagEn: "Containers & Cloud Hosting",
      tierAr: "بنية سحابية",
      tierEn: "Cloud Infrastructure",
      archRoleAr: "تشغيل التطبيقات داخل حاويات Docker معزولة ونشرها على خوادم Linux و Vercel و AWS.",
      archRoleEn: "Containerized microservices, Linux server management, and edge cloud hosting.",
      subTags: ["Docker Compose", "Linux / Nginx", "Vercel & AWS", "SSL & Domains"],
      renderLogo: (className = "h-6 w-6") => (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <rect x="5" y="12.5" width="4.8" height="4.8" rx="1" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.65" />
          <rect x="11" y="12.5" width="4.8" height="4.8" rx="1" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.65" />
          <rect x="17" y="12.5" width="4.8" height="4.8" rx="1" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.65" />
          <rect x="11" y="6.8" width="4.8" height="4.8" rx="1" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.65" />
          <path
            d="M3.2 19.2H25.2C26.8 19.2 28.2 17.8 28.6 16.2C27.1 15.8 25.8 16.1 25 17.2C23.6 22.8 19.2 25.5 13 25.5C6.8 25.5 3.6 22.6 3.2 19.2Z"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      ),
    };
  }

  // 13. WebSockets / State / Realtime
  return {
    shortName: category === "frontend" ? "TanStack & Zustand" : "WebSockets & Queues",
    tagAr: category === "frontend" ? "إدارة الحالة والمزامنة" : "الأنظمة اللحظية والطوابير",
    tagEn: category === "frontend" ? "State & Data Caching" : "Real-Time Event Systems",
    tierAr: "تزامن لحظي",
    tierEn: "Realtime Systems",
    archRoleAr: "مزامنة البيانات الحية والتنبيهات الفورية بين الخادم وواجهة المستخدم دون تأخير.",
    archRoleEn: "Real-time bidirectional sockets, optimistic updates, and background queues.",
    subTags:
      category === "frontend"
        ? ["TanStack Query", "Zustand Store", "Optimistic UI", "Client Caching"]
        : ["Socket.io / WS", "Background Queues", "Webhooks", "Event Streaming"],
    renderLogo: (className = "h-6 w-6") => (
      <svg viewBox="0 0 32 32" className={className} fill="none">
        <path
          d="M17.5 3.8L7 17.5H15.8L14.5 28.2L25 14.5H16.2L17.5 3.8Z"
          fill="currentColor"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinejoin="round"
        />
      </svg>
    ),
  };
}
