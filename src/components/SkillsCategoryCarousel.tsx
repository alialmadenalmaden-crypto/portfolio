"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import type { SkillItem } from "@/lib/types";
import { getSkillDisplayName } from "@/lib/skillMeta";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layout,
  Server,
  Database,
  Smartphone,
  Terminal,
  Palette,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

export type SkillSectionId =
  | "frontend"
  | "backend"
  | "database"
  | "mobile"
  | "devops"
  | "design";

interface TechItemDef {
  id: string;
  name: string;
  subtitleAr: string;
  subtitleEn: string;
  brandColor: string;
  renderIcon: () => React.ReactNode;
}

interface CategoryBoxDef {
  id: SkillSectionId;
  title: string;
  subtitleAr: string;
  subtitleEn: string;
  accentHex: string;
  icon: React.ComponentType<{ className?: string }>;
  technologies: TechItemDef[];
}

const CATEGORY_SECTIONS: CategoryBoxDef[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    subtitleAr: "واجهات الويب التفاعلية",
    subtitleEn: "Interactive Web UI",
    accentHex: "#38BDF8",
    icon: Layout,
    technologies: [
      {
        id: "nextjs",
        name: "Next.js",
        subtitleAr: "SSR & App Router",
        subtitleEn: "SSR & App Router",
        brandColor: "#FFFFFF",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <circle cx="16" cy="16" r="13" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.5" />
            <path d="M11.5 21V11L21.8 23.8" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20.5 11V17.5" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "react",
        name: "React",
        subtitleAr: "مكتبة الواجهات",
        subtitleEn: "UI Library",
        brandColor: "#61DAFB",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
            <ellipse cx="16" cy="16" rx="12" ry="4.7" stroke="#61DAFB" strokeWidth="1.7" />
            <ellipse cx="16" cy="16" rx="12" ry="4.7" transform="rotate(60 16 16)" stroke="#61DAFB" strokeWidth="1.7" />
            <ellipse cx="16" cy="16" rx="12" ry="4.7" transform="rotate(120 16 16)" stroke="#61DAFB" strokeWidth="1.7" />
          </svg>
        ),
      },
      {
        id: "typescript",
        name: "TypeScript",
        subtitleAr: "أمان الأنواع",
        subtitleEn: "Typed JavaScript",
        brandColor: "#3178C6",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <rect x="3" y="3" width="26" height="26" rx="5.5" fill="#3178C6" />
            <path d="M8.5 14H15.5M12 14V23.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M22.5 15.6C21.6 14.5 19.6 14.4 18.7 15.4C17.8 16.4 18.3 17.7 20.1 18.3C22 18.9 23.1 20 22.5 21.7C21.9 23.3 19.3 23.6 17.8 22.2" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        subtitleAr: "نظام التصميم",
        subtitleEn: "Utility-First CSS",
        brandColor: "#06B6D4",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <path d="M9.5 13.5C10.8 9.8 13.5 8.5 16.5 9.2C18.5 9.7 19.7 11.4 21 12.2C22.4 13.1 24.1 12.8 25.5 11C24.2 14.7 21.5 16 18.5 15.3C16.5 14.8 15.3 13.1 14 12.3C12.6 11.4 10.9 11.7 9.5 13.5Z" fill="#06B6D4" />
            <path d="M6.5 20.5C7.8 16.8 10.5 15.5 13.5 16.2C15.5 16.7 16.7 18.4 18 19.2C19.4 20.1 21.1 19.8 22.5 18C21.2 21.7 18.5 23 15.5 22.3C13.5 21.8 12.3 20.1 11 19.3C9.6 18.4 7.9 18.7 6.5 20.5Z" fill="#06B6D4" />
          </svg>
        ),
      },
      {
        id: "javascript",
        name: "JavaScript ES6+",
        subtitleAr: "منطق الويب",
        subtitleEn: "Core Web Language",
        brandColor: "#F7DF1E",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <rect x="3" y="3" width="26" height="26" rx="5.5" fill="#F7DF1E" />
            <path d="M14.5 14.5V21C14.5 22.8 13.3 23.6 11.6 23.2" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M22.8 15.8C22 14.7 20 14.6 19.1 15.6C18.2 16.5 18.8 17.7 20.5 18.3C22.4 19 23.3 20.1 22.7 21.7C22.1 23.2 19.7 23.5 18.2 22.1" stroke="#111827" strokeWidth="2.1" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "html5",
        name: "HTML5 & Accessibility",
        subtitleAr: "بنية دلالية",
        subtitleEn: "Semantic Markup",
        brandColor: "#E34F26",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <path d="M6 5H26L24.2 24.5L16 27.5L7.8 24.5L6 5Z" fill="#E34F26" />
            <path d="M21 10.5H11.5L12 15H20.5L19.8 21.2L16 22.3L12.2 21.2L11.9 18.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    subtitleAr: "الخوادم والـ APIs",
    subtitleEn: "Server & API Architecture",
    accentHex: "#34D399",
    icon: Server,
    technologies: [
      {
        id: "nodejs",
        name: "Node.js",
        subtitleAr: "بيئة الخادم",
        subtitleEn: "Event-Driven Runtime",
        brandColor: "#339933",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <path d="M16 3.5L26.8 9.75V22.25L16 28.5L5.2 22.25V9.75L16 3.5Z" fill="#339933" fillOpacity="0.18" stroke="#339933" strokeWidth="2" strokeLinejoin="round" />
            <path d="M13 19.5V12.5L19 19.5V12.5" stroke="#339933" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        id: "nestjs",
        name: "NestJS & Express",
        subtitleAr: "واجهات RESTful",
        subtitleEn: "Modular APIs",
        brandColor: "#E0234E",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <circle cx="16" cy="16" r="12" fill="#E0234E" fillOpacity="0.15" stroke="#E0234E" strokeWidth="1.9" />
            <path d="M10.5 21C11.5 14 14 10.5 19.5 10.5C17 12.8 17.5 15.8 21.5 17.5C18.5 21.2 14.5 22 10.5 21Z" fill="#E0234E" />
          </svg>
        ),
      },
      {
        id: "jwt",
        name: "JWT & OAuth2",
        subtitleAr: "الأمان والصلاحيات",
        subtitleEn: "Auth & RBAC Security",
        brandColor: "#D63AFF",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <path d="M16 4L25.5 8V15.5C25.5 21.8 21.4 26.8 16 28.5C10.6 26.8 6.5 21.8 6.5 15.5V8L16 4Z" fill="#D63AFF" fillOpacity="0.14" stroke="#D63AFF" strokeWidth="1.9" strokeLinejoin="round" />
            <circle cx="16" cy="15.5" r="3" stroke="#D63AFF" strokeWidth="1.9" />
          </svg>
        ),
      },
      {
        id: "graphql",
        name: "GraphQL & REST",
        subtitleAr: "نقاط النهاية",
        subtitleEn: "Typed Endpoints",
        brandColor: "#E10098",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <polygon points="16,4.5 26,10.2 26,21.8 16,27.5 6,21.8 6,10.2" stroke="#E10098" strokeWidth="1.8" fill="none" />
            <polygon points="16,6 25,21.5 7,21.5" stroke="#E10098" strokeWidth="1.6" fill="none" />
            <circle cx="16" cy="4.5" r="2.1" fill="#E10098" />
            <circle cx="26" cy="21.8" r="2.1" fill="#E10098" />
            <circle cx="6" cy="21.8" r="2.1" fill="#E10098" />
          </svg>
        ),
      },
      {
        id: "websockets",
        name: "WebSockets & Queues",
        subtitleAr: "الأنظمة اللحظية",
        subtitleEn: "Realtime Events",
        brandColor: "#10B981",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <path d="M18 4L8 17.5H15.8L14 28L24 14.5H16.2L18 4Z" fill="#10B981" fillOpacity="0.2" stroke="#10B981" strokeWidth="1.9" strokeLinejoin="round" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "database",
    title: "Database & Data Management",
    subtitleAr: "قواعد البيانات والـ ORM",
    subtitleEn: "Schemas, ORM & Cache",
    accentHex: "#A78BFA",
    icon: Database,
    technologies: [
      {
        id: "postgresql",
        name: "PostgreSQL",
        subtitleAr: "قواعد علائقية",
        subtitleEn: "Relational SQL",
        brandColor: "#336791",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <ellipse cx="16" cy="9" rx="9" ry="4" fill="#336791" fillOpacity="0.25" stroke="#336791" strokeWidth="1.9" />
            <path d="M7 9V16C7 18.2 11 20 16 20C21 20 25 18.2 25 16V9" stroke="#336791" strokeWidth="1.9" />
            <path d="M7 16V23C7 25.2 11 27 16 27C21 27 25 25.2 25 23V16" stroke="#336791" strokeWidth="1.9" />
          </svg>
        ),
      },
      {
        id: "prisma",
        name: "Prisma ORM",
        subtitleAr: "استعلامات آمنة",
        subtitleEn: "Type-Safe ORM",
        brandColor: "#5A67D8",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <path d="M7 22.8L16.2 4.8L25 23.6L14.5 27.2L7 22.8Z" fill="#5A67D8" fillOpacity="0.18" stroke="#5A67D8" strokeWidth="2" strokeLinejoin="round" />
            <path d="M16.2 4.8L14.5 27.2" stroke="#5A67D8" strokeWidth="1.8" />
          </svg>
        ),
      },
      {
        id: "supabase",
        name: "Supabase",
        subtitleAr: "Postgres سحابي",
        subtitleEn: "Cloud Postgres & Auth",
        brandColor: "#3ECF8E",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <path d="M17.8 4.2L8.2 17.5H16.2L14.2 27.8L23.8 14.5H15.8L17.8 4.2Z" fill="#3ECF8E" stroke="#3ECF8E" strokeWidth="1.2" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        id: "redis",
        name: "Redis Cache",
        subtitleAr: "تخزين فوري",
        subtitleEn: "In-Memory Cache",
        brandColor: "#DC382D",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <path d="M16 7L26.5 11.5L16 16L5.5 11.5L16 7Z" fill="#DC382D" fillOpacity="0.25" stroke="#DC382D" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M5.5 16L16 20.5L26.5 16" stroke="#DC382D" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M5.5 20.5L16 25L26.5 20.5" stroke="#DC382D" strokeWidth="1.8" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        id: "sqlite",
        name: "SQLite / Turso",
        subtitleAr: "قواعد خفيفة",
        subtitleEn: "Edge SQL Storage",
        brandColor: "#4EAAFF",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <rect x="6" y="5" width="20" height="22" rx="4" fill="#4EAAFF" fillOpacity="0.16" stroke="#4EAAFF" strokeWidth="1.9" />
            <path d="M11 12H21M11 16.5H21M11 21H17" stroke="#4EAAFF" strokeWidth="1.9" strokeLinecap="round" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    subtitleAr: "تطبيقات Android & iOS",
    subtitleEn: "Cross-Platform Mobile",
    accentHex: "#0284C7",
    icon: Smartphone,
    technologies: [
      {
        id: "flutter",
        name: "Flutter",
        subtitleAr: "تطبيقات متعددة المنصات",
        subtitleEn: "iOS & Android UI",
        brandColor: "#54C5F8",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <path d="M18 4L6 16L9.8 19.8L25.6 4H18Z" fill="#54C5F8" />
            <path d="M18 14.8L11.8 21L18 27.2H25.6L19.4 21L25.6 14.8H18Z" fill="#02569B" />
            <path d="M11.8 21L15.6 17.2L19.4 21L15.6 24.8L11.8 21Z" fill="#29B6F6" />
          </svg>
        ),
      },
      {
        id: "dart",
        name: "Dart",
        subtitleAr: "لغة فلاتر",
        subtitleEn: "Client-Optimized Lang",
        brandColor: "#0175C2",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <path d="M8 9.5L15.5 4.5L26 15V24.5H16.5L8 16V9.5Z" fill="#0175C2" fillOpacity="0.22" stroke="#0175C2" strokeWidth="1.9" strokeLinejoin="round" />
            <path d="M8 9.5L26 24.5" stroke="#00D2B8" strokeWidth="2" />
          </svg>
        ),
      },
      {
        id: "react-native",
        name: "React Native",
        subtitleAr: "تطبيقات أصلية",
        subtitleEn: "Native Mobile Bridge",
        brandColor: "#61DAFB",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <circle cx="16" cy="16" r="2.5" fill="#61DAFB" />
            <ellipse cx="16" cy="16" rx="11.5" ry="4.5" stroke="#61DAFB" strokeWidth="1.7" />
            <ellipse cx="16" cy="16" rx="11.5" ry="4.5" transform="rotate(60 16 16)" stroke="#61DAFB" strokeWidth="1.7" />
            <ellipse cx="16" cy="16" rx="11.5" ry="4.5" transform="rotate(120 16 16)" stroke="#61DAFB" strokeWidth="1.7" />
          </svg>
        ),
      },
      {
        id: "android",
        name: "Android SDK",
        subtitleAr: "تطوير أندرويد",
        subtitleEn: "Android Runtime",
        brandColor: "#3DDC84",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <path d="M7.5 18.5C7.5 13.8 11.3 10 16 10C20.7 10 24.5 13.8 24.5 18.5H7.5Z" fill="#3DDC84" />
            <path d="M11.5 10.8L9.5 7.2M20.5 10.8L22.5 7.2" stroke="#3DDC84" strokeWidth="1.9" strokeLinecap="round" />
            <circle cx="12.8" cy="14.5" r="1.1" fill="#0F172A" />
            <circle cx="19.2" cy="14.5" r="1.1" fill="#0F172A" />
          </svg>
        ),
      },
      {
        id: "ios-apple",
        name: "iOS Integration",
        subtitleAr: "بناء ونشر iOS",
        subtitleEn: "Apple Ecosystem",
        brandColor: "#A3AAAE",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <rect x="9.5" y="4.5" width="13" height="23" rx="3.2" fill="#A3AAAE" fillOpacity="0.15" stroke="#A3AAAE" strokeWidth="1.9" />
            <path d="M14 7.5H18M15 24H17" stroke="#A3AAAE" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    subtitleAr: "السحابة والأتمتة والنشر",
    subtitleEn: "CI/CD, Containers & Cloud",
    accentHex: "#F59E0B",
    icon: Terminal,
    technologies: [
      {
        id: "docker",
        name: "Docker",
        subtitleAr: "حاويات معزولة",
        subtitleEn: "Containers",
        brandColor: "#2496ED",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <rect x="6" y="12.5" width="4.5" height="4.5" rx="0.8" fill="#2496ED" />
            <rect x="11.5" y="12.5" width="4.5" height="4.5" rx="0.8" fill="#2496ED" />
            <rect x="17" y="12.5" width="4.5" height="4.5" rx="0.8" fill="#2496ED" />
            <rect x="11.5" y="7" width="4.5" height="4.5" rx="0.8" fill="#2496ED" />
            <path d="M4 19H25C26.6 19 28 17.7 28.4 16.2C27 15.8 25.8 16.1 25 17.2C23.6 22.8 19.2 25.2 13 25.2C6.8 25.2 4.3 22.3 4 19Z" fill="#2496ED" fillOpacity="0.25" stroke="#2496ED" strokeWidth="1.8" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        id: "git",
        name: "Git & GitHub",
        subtitleAr: "إدارة الإصدارات",
        subtitleEn: "Version Control",
        brandColor: "#F05032",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <rect x="6" y="6" width="20" height="20" rx="5" transform="rotate(45 16 16)" fill="#F05032" fillOpacity="0.18" stroke="#F05032" strokeWidth="1.9" />
            <circle cx="16" cy="11.5" r="2" fill="#F05032" />
            <circle cx="16" cy="21" r="2" fill="#F05032" />
            <circle cx="20.5" cy="16.5" r="2" fill="#F05032" />
            <path d="M16 13.5V19M16 14L19.5 16" stroke="#F05032" strokeWidth="1.8" />
          </svg>
        ),
      },
      {
        id: "actions",
        name: "GitHub Actions",
        subtitleAr: "أتمتة الاختبار والنشر",
        subtitleEn: "CI/CD Pipelines",
        brandColor: "#2088FF",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <circle cx="16" cy="16" r="11" fill="#2088FF" fillOpacity="0.16" stroke="#2088FF" strokeWidth="1.9" />
            <path d="M13.5 11.5L21 16L13.5 20.5V11.5Z" fill="#2088FF" />
          </svg>
        ),
      },
      {
        id: "vercel",
        name: "Vercel Cloud",
        subtitleAr: "استضافة سحابية",
        subtitleEn: "Edge Deployment",
        brandColor: "#FFFFFF",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <circle cx="16" cy="16" r="12.5" fill="#0F172A" stroke="#CBD5E1" strokeWidth="1.5" />
            <polygon points="16,9 23.5,22 8.5,22" fill="#FFFFFF" />
          </svg>
        ),
      },
      {
        id: "linux",
        name: "Linux & Nginx",
        subtitleAr: "إدارة السيرفرات",
        subtitleEn: "Server & Reverse Proxy",
        brandColor: "#009639",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <polygon points="16,4.5 26.5,10.5 26.5,21.5 16,27.5 5.5,21.5 5.5,10.5" fill="#009639" fillOpacity="0.18" stroke="#009639" strokeWidth="1.9" />
            <path d="M12.5 20.5V11.5L19.5 20.5V11.5" stroke="#009639" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "design",
    title: "UI/UX & Design",
    subtitleAr: "تجربة المستخدم والهوية",
    subtitleEn: "Product Design & Systems",
    accentHex: "#F472B6",
    icon: Palette,
    technologies: [
      {
        id: "figma",
        name: "Figma",
        subtitleAr: "تصميم الواجهات",
        subtitleEn: "Interface & Prototypes",
        brandColor: "#F24E1E",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <path d="M12 5H16V12H12C10.1 12 8.5 10.4 8.5 8.5C8.5 6.6 10.1 5 12 5Z" fill="#F24E1E" />
            <path d="M16 5H20C21.9 5 23.5 6.6 23.5 8.5C23.5 10.4 21.9 12 20 12H16V5Z" fill="#FF7262" />
            <path d="M12 12H16V19H12C10.1 19 8.5 17.4 8.5 15.5C8.5 13.6 10.1 12 12 12Z" fill="#A259FF" />
            <circle cx="19.8" cy="15.5" r="3.5" fill="#1ABCFE" />
            <path d="M12 19H16V22.5C16 24.4 14.4 26 12.5 26C10.6 26 9 24.4 9 22.5C9 20.6 10.3 19 12 19Z" fill="#0ACF83" />
          </svg>
        ),
      },
      {
        id: "design-systems",
        name: "Design Systems",
        subtitleAr: "مكتبات المكونات",
        subtitleEn: "Reusable UI Tokens",
        brandColor: "#8B5CF6",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <rect x="5" y="5" width="9.5" height="9.5" rx="2.5" fill="#8B5CF6" />
            <rect x="17.5" y="5" width="9.5" height="9.5" rx="4.75" fill="#EC4899" />
            <rect x="5" y="17.5" width="9.5" height="9.5" rx="2.5" fill="#06B6D4" />
            <rect x="17.5" y="17.5" width="9.5" height="9.5" rx="2.5" fill="#F59E0B" />
          </svg>
        ),
      },
      {
        id: "framer-motion",
        name: "Framer & Motion",
        subtitleAr: "الأنيميشن التفاعلي",
        subtitleEn: "Interactive Motion",
        brandColor: "#0055FF",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <path d="M8 5H24V13H16L8 5ZM8 13H16L24 21H8V13ZM8 21H16V28L8 21Z" fill="#0055FF" />
          </svg>
        ),
      },
      {
        id: "gsap",
        name: "GSAP Animation",
        subtitleAr: "حركات الـ SVG",
        subtitleEn: "Timeline Motion",
        brandColor: "#88CE02",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <circle cx="16" cy="16" r="11.5" fill="#88CE02" fillOpacity="0.18" stroke="#88CE02" strokeWidth="2" />
            <path d="M12 16.5L15 19.5L21 12.5" stroke="#88CE02" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        id: "adobe-xd",
        name: "Wireframing & UX",
        subtitleAr: "تدفق المستخدم",
        subtitleEn: "User Flows & Architecture",
        brandColor: "#FF61F6",
        renderIcon: () => (
          <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none">
            <rect x="4" y="4" width="24" height="24" rx="6" fill="#470137" stroke="#FF61F6" strokeWidth="1.8" />
            <path d="M9.5 11.5L14.5 20.5M14.5 11.5L9.5 20.5" stroke="#FF61F6" strokeWidth="2" strokeLinecap="round" />
            <path d="M22.5 11V20.5M22.5 16.2C21.8 15 19.8 14.8 18.8 16C17.8 17.2 18 19.5 19.5 20.3C20.8 20.9 22 20.3 22.5 19.3" stroke="#FF61F6" strokeWidth="1.9" strokeLinecap="round" />
          </svg>
        ),
      },
    ],
  },
];

export function SkillsCategoryCarousel({
  skills,
  lang,
  onSelectMatchingSkill,
}: {
  skills: SkillItem[];
  lang: "ar" | "en";
  onSelectMatchingSkill?: (skillId: number) => void;
}) {
  const [activeCategoryId, setActiveCategoryId] =
    useState<SkillSectionId>("frontend");
  const [isPaused, setIsPaused] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const pauseTimeoutRef = useRef<number | null>(null);

  const activeCategory = useMemo(
    () =>
      CATEGORY_SECTIONS.find((c) => c.id === activeCategoryId) ||
      CATEGORY_SECTIONS[0],
    [activeCategoryId]
  );

  // Merge section technologies with any custom DB skills added for this category
  const sectionTechnologies = useMemo(() => {
    const base = [...activeCategory.technologies];
    const existingNames = new Set(base.map((t) => t.name.toLowerCase()));

    for (const sk of skills) {
      if (sk.category === activeCategory.id) {
        const displayName = getSkillDisplayName(sk.name, lang);
        const alreadyPresent = base.some((t) => {
          const tLower = t.name.toLowerCase();
          const sLower = displayName.toLowerCase();
          return (
            tLower === sLower ||
            sLower.includes(tLower.split(" ")[0]) ||
            tLower.includes(sLower.split(" ")[0])
          );
        });
        if (!alreadyPresent && !existingNames.has(displayName.toLowerCase())) {
          existingNames.add(displayName.toLowerCase());
          base.push({
            id: `db-${sk.id}`,
            name: displayName,
            subtitleAr: `${sk.level}% إتقان`,
            subtitleEn: `${sk.level}% Proficiency`,
            brandColor: activeCategory.accentHex,
            renderIcon: () => (
              <span
                className="flex h-6 w-6 items-center justify-center rounded-lg font-mono text-xs font-extrabold text-white"
                style={{ backgroundColor: activeCategory.accentHex }}
              >
                {displayName.slice(0, 2).toUpperCase()}
              </span>
            ),
          });
        }
      }
    }
    return base;
  }, [activeCategory, skills, lang]);

  // Reset carousel scroll when switching sections
  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollLeft = 0;
    }
  }, [activeCategoryId]);

  // Smooth infinite horizontal motion (with seamless half-track loop, hover pause, & touch drag friendly)
  useEffect(() => {
    const el = trackRef.current;
    if (!el || isPaused) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let rafId: number;
    let accum = 0;

    const step = () => {
      if (el && !isPaused) {
        const half = el.scrollWidth / 2;
        if (half > 0) {
          accum += 0.55;
          if (accum >= 1) {
            const delta = Math.floor(accum);
            accum -= delta;
            el.scrollLeft += delta;
            if (el.scrollLeft >= half) {
              el.scrollLeft -= half;
            }
          }
        }
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, activeCategoryId, sectionTechnologies.length]);

  const pauseTemporarily = () => {
    setIsPaused(true);
    if (pauseTimeoutRef.current) {
      window.clearTimeout(pauseTimeoutRef.current);
    }
    pauseTimeoutRef.current = window.setTimeout(() => {
      setIsPaused(false);
    }, 1800);
  };

  const handleManualScroll = (direction: "left" | "right") => {
    const el = trackRef.current;
    if (!el) return;
    pauseTemporarily();
    const half = el.scrollWidth / 2;
    const step = 240;
    if (direction === "left" && el.scrollLeft < step && half > 0) {
      el.scrollLeft += half;
    }
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  const findMatchingSkillId = (techName: string): number | null => {
    const tLow = techName.toLowerCase();
    const keyToken = tLow.split(" ")[0];
    const match = skills.find((sk) => {
      const display = getSkillDisplayName(sk.name, "en").toLowerCase();
      return (
        display === tLow ||
        display.includes(keyToken) ||
        tLow.includes(display.split(" ")[0])
      );
    });
    return match ? match.id : null;
  };

  // Exactly 2x items so horizontal wrap stays seamless without excessive repetition
  const carouselTrackItems = useMemo(
    () => [...sectionTechnologies, ...sectionTechnologies],
    [sectionTechnologies]
  );

  return (
    <section
      aria-label={
        lang === "ar"
          ? "أقسام المهارات وشريط التقنيات المتحرك"
          : "Skills Categories & Technology Carousel"
      }
      className="space-y-6"
    >
      {/* 1. SIX MAIN CATEGORY BOXES */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {CATEGORY_SECTIONS.map((cat) => {
          const isActive = cat.id === activeCategoryId;
          const CatIcon = cat.icon;
          return (
            <button
              key={cat.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                setActiveCategoryId(cat.id);
                const firstCatSkill = skills.find((s) => s.category === cat.id);
                if (firstCatSkill && onSelectMatchingSkill) {
                  onSelectMatchingSkill(firstCatSkill.id);
                }
              }}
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
                  {cat.technologies.length}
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

      {/* 2. INFINITE HORIZONTAL TECHNOLOGY CAROUSEL FOR SELECTED CATEGORY */}
      <div
        className="w-full max-w-full cinema-card p-5 sm:p-7 space-y-5 overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Balanced Header Bar: Title + Count Pill | Unified Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/70 dark:border-white/[0.08]">
          <div className="flex flex-wrap items-center gap-2.5 min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-slate-100/90 px-3.5 py-1.5 dark:border-white/[0.1] dark:bg-white/[0.05]">
              <span
                className="h-2.5 w-2.5 rounded-full shrink-0"
                style={{ backgroundColor: activeCategory.accentHex }}
              />
              <span
                dir="ltr"
                className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white truncate"
              >
                {activeCategory.title}
              </span>
            </span>

            <span className="rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 font-mono text-[11px] font-semibold text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300">
              {lang === "ar"
                ? `${sectionTechnologies.length} تقنيات`
                : `${sectionTechnologies.length} Tech`}
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-100/70 p-1 dark:border-white/[0.08] dark:bg-white/[0.04] shrink-0" dir="ltr">
            <button
              type="button"
              onClick={() => handleManualScroll("left")}
              aria-label={lang === "ar" ? "تحريك لليسار" : "Scroll left"}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm transition hover:bg-white dark:bg-white/[0.06] dark:text-slate-200 dark:hover:bg-white/[0.14]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Resume carousel" : "Pause carousel"}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-sm transition hover:text-slate-950 dark:bg-white/[0.06] dark:text-slate-300 dark:hover:text-white"
            >
              {isPaused ? (
                <Play className="h-3.5 w-3.5" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => handleManualScroll("right")}
              aria-label={lang === "ar" ? "تحريك لليمين" : "Scroll right"}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm transition hover:bg-white dark:bg-white/[0.06] dark:text-slate-200 dark:hover:bg-white/[0.14]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Soft Edge-Faded Carousel Viewport Matching Main Container Width */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full overflow-hidden rounded-2xl"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 3.5%, black 96.5%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 3.5%, black 96.5%, transparent 100%)",
            }}
          >
            <div
              ref={trackRef}
              dir="ltr"
              onTouchStart={() => setIsPaused(true)}
              onTouchEnd={pauseTemporarily}
              className="flex items-stretch gap-4 overflow-x-auto px-4 sm:px-5 py-1.5 select-none cursor-grab active:cursor-grabbing touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {carouselTrackItems.map((tech, idx) => {
                const matchedId = findMatchingSkillId(tech.name);
                return (
                  <button
                    key={`${activeCategory.id}-${tech.id}-${idx}`}
                    type="button"
                    onClick={() => {
                      if (matchedId !== null && onSelectMatchingSkill) {
                        onSelectMatchingSkill(matchedId);
                      }
                    }}
                    className={`group/tech flex h-[74px] w-[212px] sm:w-[224px] items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white/90 px-4 py-3 text-left shadow-sm transition-all duration-300 hover:border-slate-300 hover:bg-white hover:shadow-md dark:border-white/[0.1] dark:bg-[#0d1322]/90 dark:hover:border-white/[0.24] dark:hover:bg-[#11192e] shrink-0 ${
                      matchedId !== null ? "cursor-pointer" : "cursor-default"
                    }`}
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-100/90 dark:border-white/[0.08] dark:bg-[#131b30] transition-transform duration-300 group-hover/tech:scale-105">
                      {tech.renderIcon()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {tech.name}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {lang === "ar" ? tech.subtitleAr : tech.subtitleEn}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
