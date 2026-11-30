import path from "node:path";
import fs from "node:fs";
import type { DatabaseSync as DatabaseSyncType } from "node:sqlite";

const DATA_DIR = path.join(process.cwd(), "data");
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_PATH = path.join(DATA_DIR, "portfolio.sqlite");

export interface ProfileData {
  id: number;
  name_ar: string;
  name_en: string;
  title_ar: string;
  title_en: string;
  badge_text: string;
  headline_ar: string;
  headline_en: string;
  bio_p1_ar: string;
  bio_p1_en: string;
  bio_p2_ar: string;
  bio_p2_en: string;
  avatar_url: string;
  projects_count: number;
  years_experience: number;
  clients_count: number;
  commits_count: number;
  location_ar: string;
  location_en: string;
  email: string;
  phone: string;
  github_url: string;
  linkedin_url: string;
  whatsapp_url: string;
  telegram_url: string;
  instagram_url: string;
  facebook_url: string;
  custom_socials?: string;
  cv_url: string;
  available_for_work: number;
}

export interface SkillItem {
  id: number;
  category: "frontend" | "backend" | "database" | "devops";
  name: string;
  level: number;
  description_ar: string;
  description_en: string;
  featured: number;
}

export interface ProjectItem {
  id: number;
  title_ar: string;
  title_en: string;
  summary_ar: string;
  summary_en: string;
  category: string;
  tags: string; // JSON array string
  image_url: string;
  live_url: string;
  github_url: string;
  metrics_ar: string;
  metrics_en: string;
  featured: number;
  year: string;
}

export interface ExperienceItem {
  id: number;
  role_ar: string;
  role_en: string;
  company_ar: string;
  company_en: string;
  period_ar: string;
  period_en: string;
  description_ar: string;
  description_en: string;
}

export interface ContactMessage {
  id: number;
  sender_name: string;
  sender_email: string;
  subject: string;
  message: string;
  created_at: string;
  is_read: number;
}

let dbInstance: DatabaseSyncType | null = null;

export function getDb(): DatabaseSyncType {
  if (dbInstance) return dbInstance;

  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { DatabaseSync } = require("node:sqlite");
  const db = new DatabaseSync(DB_PATH) as DatabaseSyncType;

  db.exec(`
    CREATE TABLE IF NOT EXISTS profile (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      name_ar TEXT NOT NULL,
      name_en TEXT NOT NULL,
      title_ar TEXT NOT NULL,
      title_en TEXT NOT NULL,
      badge_text TEXT NOT NULL,
      headline_ar TEXT NOT NULL,
      headline_en TEXT NOT NULL,
      bio_p1_ar TEXT NOT NULL,
      bio_p1_en TEXT NOT NULL,
      bio_p2_ar TEXT NOT NULL,
      bio_p2_en TEXT NOT NULL,
      avatar_url TEXT NOT NULL,
      projects_count INTEGER NOT NULL DEFAULT 14,
      years_experience INTEGER NOT NULL DEFAULT 4,
      clients_count INTEGER NOT NULL DEFAULT 9,
      commits_count INTEGER NOT NULL DEFAULT 1850,
      location_ar TEXT NOT NULL,
      location_en TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      github_url TEXT NOT NULL,
      linkedin_url TEXT NOT NULL,
      whatsapp_url TEXT NOT NULL,
      telegram_url TEXT NOT NULL,
      instagram_url TEXT NOT NULL,
      facebook_url TEXT NOT NULL,
      custom_socials TEXT NOT NULL DEFAULT '[]',
      cv_url TEXT NOT NULL,
      available_for_work INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS skills (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      name TEXT NOT NULL,
      level INTEGER NOT NULL DEFAULT 90,
      description_ar TEXT NOT NULL,
      description_en TEXT NOT NULL,
      featured INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title_ar TEXT NOT NULL,
      title_en TEXT NOT NULL,
      summary_ar TEXT NOT NULL,
      summary_en TEXT NOT NULL,
      category TEXT NOT NULL,
      tags TEXT NOT NULL,
      image_url TEXT NOT NULL,
      live_url TEXT NOT NULL,
      github_url TEXT NOT NULL,
      metrics_ar TEXT NOT NULL,
      metrics_en TEXT NOT NULL,
      featured INTEGER NOT NULL DEFAULT 1,
      year TEXT NOT NULL DEFAULT '2026'
    );

    CREATE TABLE IF NOT EXISTS experiences (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      role_ar TEXT NOT NULL,
      role_en TEXT NOT NULL,
      company_ar TEXT NOT NULL,
      company_en TEXT NOT NULL,
      period_ar TEXT NOT NULL,
      period_en TEXT NOT NULL,
      description_ar TEXT NOT NULL,
      description_en TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sender_name TEXT NOT NULL,
      sender_email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL,
      is_read INTEGER NOT NULL DEFAULT 0
    );
  `);

  // Ensure custom_socials column exists for previously created local DBs
  try {
    db.exec("ALTER TABLE profile ADD COLUMN custom_socials TEXT NOT NULL DEFAULT '[]'");
  } catch {
    // Column already exists
  }

  // Seed default data if empty
  const existingProfile = db.prepare("SELECT id FROM profile WHERE id = 1").get();
  if (!existingProfile) {
    db.prepare(`
      INSERT INTO profile (
        id, name_ar, name_en, title_ar, title_en, badge_text,
        headline_ar, headline_en, bio_p1_ar, bio_p1_en, bio_p2_ar, bio_p2_en,
        avatar_url, projects_count, years_experience, clients_count, commits_count,
        location_ar, location_en, email, phone,
        github_url, linkedin_url, whatsapp_url, telegram_url, instagram_url, facebook_url, cv_url, available_for_work
      ) VALUES (
        1,
        'علي المنصور',
        'Ali Al-Mansour',
        'معماري أنظمة ومطور Full-Stack',
        'Full-Stack Systems Architect',
        'Full-Stack Architect',
        'أُصمّم وأبني منصات ويب متكاملة تجمع بين دقة المعمارية الخلفية وفخامة التجربة البصرية.',
        'Architecting full-stack web platforms where backend precision meets refined visual craft.',
        'كمطور برمجيات متكامل (Full-Stack)، أعمل على الجسر الرابط بين تجربة المستخدم المرئية والعمليات المعقدة في الخلفية — من هندسة قواعد البيانات وبناء الـ APIs الآمنة إلى تصميم واجهات سريعة تعمل بسلاسة على كل جهاز.',
        'As a Full-Stack Engineer, I bridge fluid user interfaces with resilient backend infrastructure—from relational database modeling and secure APIs to responsive multi-device web experiences.',
        'أركز دائماً على تقليل الديون التقنية عبر كتابة كود واضح، مقروء، ومقسم إلى وحدات مستقلة يسهل على أي فريق تطويرها وتوسيعها بثقة.',
        'I prioritize eliminating technical debt early through modular boundaries, clean type-safe code, and sub-second system performance.',
        '/images/hero-portrait.png?v=2',
        16,
        4,
        11,
        2400,
        'الرياض / العمل عن بُعد',
        'Riyadh / Remote',
        'ali.mansour.dev@gmail.com',
        '+966 50 123 4567',
        'https://github.com',
        'https://linkedin.com',
        'https://wa.me/966501234567',
        'https://t.me/alimansour_dev',
        'https://instagram.com',
        'https://facebook.com',
        '#cv-download',
        1
      )
    `).run();

    const insertSkill = db.prepare(`
      INSERT INTO skills (category, name, level, description_ar, description_en, featured)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const initialSkills: Array<[string, string, number, string, string, number]> = [
      ["frontend", "Next.js 15", 95, "بناء تطبيقات ويب حديثة فائقة السرعة مع SSR و App Router وتحسين محركات البحث", "High-performance SSR/ISR web applications with App Router and clean architecture", 1],
      ["frontend", "React 19", 95, "تطوير واجهات مستخدم تفاعلية ومكونات قابلة لإعادة الاستخدام مع إدارة حالة متقدمة", "Composable, reactive user interfaces with modern hooks and concurrent rendering", 1],
      ["frontend", "TypeScript", 92, "كتابة كود آمن الأنواع البرمجية وقابل للصيانة للمشاريع والأنظمة الكبيرة", "End-to-end type safety across client, API, and database boundaries", 1],
      ["frontend", "Tailwind CSS", 95, "تصميم أنظمة واجهات متجاوبة تدعم الوضع الليلي والنهاري والعربية والإنجليزية", "Responsive design systems with dual dark/light themes and RTL/LTR support", 1],
      ["backend", "Node.js", 92, "بناء خوادم وخدمات خلفية غير متزامنة عالية الأداء والاعتمادية", "Scalable event-driven backend services and high-concurrency network APIs", 1],
      ["backend", "NestJS & Express", 90, "تطوير واجهات برمجية RESTful معيارية مع حقن الاعتماديات وتوثيق كامل", "Modular enterprise REST & GraphQL APIs with guards, pipes, and clean layers", 1],
      ["backend", "JWT & OAuth2", 90, "تأمين الأنظمة، تشفير الجلسات، وإدارة الصلاحيات متعددة المستويات (RBAC)", "Secure authentication flows, token rotation, and role-based access control", 1],
      ["database", "PostgreSQL", 92, "تصميم قواعد البيانات العلائقية، الفهرسة المركبة، وتحسين سرعة الاستعلامات", "Normalized relational schema design, composite indexing, and ACID transactions", 1],
      ["database", "Prisma ORM", 94, "إدارة مخططات وترحيلات قواعد البيانات مع استعلامات آمنة الأنواع", "Type-safe database queries, declarative schemas, and automated migrations", 1],
      ["database", "Redis Cache", 88, "تسريع استجابة الـ APIs عبر التخزين المؤقت في الذاكرة وإدارة الجلسات", "Sub-millisecond in-memory caching, pub/sub messaging, and rate limiting", 1],
      ["devops", "Git & CI/CD", 92, "إدارة إصدارات الكود وأتمتة الفحص والنشر المستمر عبر GitHub Actions", "Version control workflows and automated build, test, and deployment pipelines", 1],
      ["devops", "Docker & Cloud", 88, "تشغيل الأنظمة داخل حاويات معزولة ونشرها على خوادم Linux و Vercel و AWS", "Containerized workloads, Linux server deployment, and cloud hosting", 1]
    ];

    for (const s of initialSkills) {
      insertSkill.run(...s);
    }

    const insertProject = db.prepare(`
      INSERT INTO projects (title_ar, title_en, summary_ar, summary_en, category, tags, image_url, live_url, github_url, metrics_ar, metrics_en, featured, year)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const initialProjects: Array<[string, string, string, string, string, string, string, string, string, string, string, number, string]> = [
      [
        "منصة مدار — نظام إدارة الموارد والمشاريع السحابي",
        "Madar — Cloud ERP & Project Operations Platform",
        "نظام Full-Stack متكامل لإدارة الفرق الهندسية، تتبع المهام، الفوترة الآلية، ولوحات تحكم تحليلية لحظية مع نظام صلاحيات متعدد المستويات (RBAC).",
        "End-to-end enterprise workspace for engineering teams featuring real-time task boards, automated invoicing, analytics dashboards, and granular RBAC permissions.",
        "Full-Stack",
        JSON.stringify(["Next.js 15", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Redis"]),
        "project-erp",
        "https://madar-demo.vercel.app",
        "https://github.com",
        "تقليص وقت استجابة التقارير بنسبة 65% ودعم +5,000 مستخدم نشط",
        "Cut reporting latency by 65% while supporting 5,000+ active users",
        1,
        "2026"
      ],
      [
        "بوابة الدفع والتجارة الإلكترونية الموحدة (Qafilah Pay)",
        "Qafilah Pay — Multi-Vendor Commerce & Checkout Engine",
        "بنية تحتية للتجارة الإلكترونية عالية الأداء تدعم تعدد المتاجر، إدارة المخزون المتزامن، ربط بوابات الدفع، وتتبع الطلبات عبر WebSockets.",
        "High-throughput commerce engine supporting multi-tenant storefronts, atomic inventory locking, webhook payment reconciliation, and live order tracking.",
        "Backend & API",
        JSON.stringify(["Node.js", "NestJS", "PostgreSQL", "Docker", "Stripe API", "React"]),
        "project-fintech",
        "https://qafilah-pay.vercel.app",
        "https://github.com",
        "معالجة +120 ألف عملية شهرياً بنسبة توافر 99.95%",
        "Processes 120k+ monthly transactions with 99.95% uptime",
        1,
        "2025"
      ],
      [
        "مِسبار — أداة مراقبة وتحليل أداء السيرفرات والـ APIs",
        "Misbar — Real-Time API Telemetry & Health Monitor",
        "منصة للمطورين لمراقبة زمن استجابة نقاط النهاية (Endpoints)، اكتشاف الأعطال فوراً، وإرسال تنبيهات فورية عبر Telegram و Slack مع رسوم بيانية تفاعلية.",
        "Developer observability dashboard tracking endpoint latency percentiles (p95/p99), uptime checks, and instant incident alerts via Telegram and Slack.",
        "DevTools",
        JSON.stringify(["Next.js", "TypeScript", "SQLite / Turso", "WebSockets", "Tailwind CSS"]),
        "project-devtools",
        "https://misbar-monitor.vercel.app",
        "https://github.com",
        "مراقبة أكثر من 80 خدمة سحابية بزمن فحص أقل من 40ms",
        "Monitors 80+ cloud endpoints with sub-40ms check overhead",
        1,
        "2025"
      ],
      [
        "نظام الحجوزات والعيادات الذكي (MedFlow Suite)",
        "MedFlow Suite — Clinic Scheduling & Patient Portal",
        "تطبيق ويب متكامل لإدارة المواعيد الطبية، السجلات الصحية الرقمية، والتذكير التلقائي عبر الواتساب مع واجهة عربية وإنجليزية فائقة السلاسة.",
        "Bilingual healthcare management platform featuring conflict-free appointment scheduling, digital patient records, and automated WhatsApp reminders.",
        "Full-Stack",
        JSON.stringify(["React", "Node.js", "PostgreSQL", "Tailwind CSS", "REST API"]),
        "project-health",
        "https://medflow-suite.vercel.app",
        "https://github.com",
        "خفض نسبة تغيب المراجعين عن المواعيد بنسبة 42%",
        "Reduced appointment no-show rates across clinics by 42%",
        1,
        "2024"
      ]
    ];

    for (const p of initialProjects) {
      insertProject.run(...p);
    }

    const insertExp = db.prepare(`
      INSERT INTO experiences (role_ar, role_en, company_ar, company_en, period_ar, period_en, description_ar, description_en)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const initialExperiences: Array<[string, string, string, string, string, string, string, string]> = [
      [
        "مهندس برمجيات Full-Stack أول",
        "Senior Full-Stack Software Engineer",
        "نواة للتقنية والحلول السحابية",
        "Nawah Cloud Solutions",
        "2024 — حتى الآن",
        "2024 — Present",
        "قيادة تطوير الأنظمة السحابية وبناء واجهات برمجة التطبيقات (APIs) وتصميم قواعد البيانات، مع تحسين سرعة التحميل وتجربة المستخدم في الأنظمة المؤسسية.",
        "Leading end-to-end architecture of web applications, designing relational schemas, and building scalable Next.js & Node.js microservices."
      ],
      [
        "مطور برمجيات Full-Stack",
        "Full-Stack Developer",
        "أفق الرقمية لتطوير البرمجيات",
        "Ufuq Digital Labs",
        "2022 — 2024",
        "2022 — 2024",
        "تطوير أكثر من 10 تطبيقات ويب متكاملة للعملاء، وربط بوابات الدفع، وبناء لوحات تحكم تفاعلية تدعم اللغتين العربية والإنجليزية.",
        "Delivered 10+ production web platforms, integrating payment gateways, authentication systems, and bilingual RTL/LTR administrative dashboards."
      ]
    ];

    for (const e of initialExperiences) {
      insertExp.run(...e);
    }

    db.prepare(`
      INSERT INTO messages (sender_name, sender_email, subject, message, created_at, is_read)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      "خالد السبيعي - مدير مشاريع تقنية",
      "khalid@techventures.sa",
      "استفسار عن تطوير منصة SaaS متكاملة",
      "مرحباً مهندس علي، أعجبني جداً تنظيم أعمالك وجودة المشاريع في البورتفوليو. نود التواصل معك لمناقشة بناء منصة ويب لشركتنا.",
      new Date().toISOString(),
      0
    );
  }

  dbInstance = db;
  return db;
}
