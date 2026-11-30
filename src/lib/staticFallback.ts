import type { ProfileData, SkillItem, ProjectItem, ExperienceItem } from "@/lib/db";

export const FALLBACK_PORTFOLIO_DATA: {
  profile: ProfileData;
  skills: SkillItem[];
  projects: ProjectItem[];
  experiences: ExperienceItem[];
} = {
  "profile": {
    "id": 1,
    "name_ar": "علي المنصور",
    "name_en": "Ali Al-Mansour",
    "title_ar": "معماري أنظمة ومطور Full-Stack",
    "title_en": "Full-Stack Systems Architect",
    "badge_text": "Full-Stack Architect",
    "headline_ar": "أُصمّم وأبني منصات ويب متكاملة تجمع بين دقة المعمارية الخلفية وفخامة التجربة البصرية.",
    "headline_en": "Architecting full-stack web platforms where backend precision meets refined visual craft.",
    "bio_p1_ar": "كمطور برمجيات متكامل (Full-Stack)، أعمل على الجسر الرابط بين تجربة المستخدم المرئية والعمليات المعقدة في الخلفية — من هندسة قواعد البيانات وبناء الـ APIs الآمنة إلى تصميم واجهات سريعة تعمل بسلاسة على كل جهاز.",
    "bio_p1_en": "As a Full-Stack Engineer, I bridge fluid user interfaces with resilient backend infrastructure—from relational database modeling and secure APIs to responsive multi-device web experiences.",
    "bio_p2_ar": "أركز دائماً على تقليل الديون التقنية عبر كتابة كود واضح، مقروء، ومقسم إلى وحدات مستقلة يسهل على أي فريق تطويرها وتوسيعها بثقة.",
    "bio_p2_en": "I prioritize eliminating technical debt early through modular boundaries, clean type-safe code, and sub-second system performance.",
    "avatar_url": "/images/hero-portrait.png?v=2",
    "projects_count": 16,
    "years_experience": 4,
    "clients_count": 11,
    "commits_count": 2400,
    "location_ar": "الرياض / العمل عن بُعد",
    "location_en": "Riyadh / Remote",
    "email": "ali.mansour.dev@gmail.com",
    "phone": "+966 50 123 4567",
    "github_url": "https://github.com",
    "linkedin_url": "https://linkedin.com",
    "whatsapp_url": "https://wa.me/966501234567",
    "telegram_url": "https://t.me/alimansour_dev",
    "instagram_url": "https://instagram.com",
    "facebook_url": "https://facebook.com",
    "custom_socials": "[]",
    "cv_url": "#cv-download",
    "available_for_work": 1
  },
  "skills": [
    {
      "id": 13,
      "category": "frontend",
      "name": "Next.js 15",
      "level": 95,
      "description_ar": "بناء تطبيقات ويب حديثة فائقة السرعة مع SSR و App Router وتحسين محركات البحث",
      "description_en": "High-performance SSR/ISR web applications with App Router and clean architecture",
      "featured": 1
    },
    {
      "id": 14,
      "category": "frontend",
      "name": "React 19",
      "level": 95,
      "description_ar": "تطوير واجهات مستخدم تفاعلية ومكونات قابلة لإعادة الاستخدام مع إدارة حالة متقدمة",
      "description_en": "Composable, reactive user interfaces with modern hooks and concurrent rendering",
      "featured": 1
    },
    {
      "id": 15,
      "category": "frontend",
      "name": "TypeScript",
      "level": 92,
      "description_ar": "كتابة كود آمن الأنواع البرمجية وقابل للصيانة للمشاريع والأنظمة الكبيرة",
      "description_en": "End-to-end type safety across client, API, and database boundaries",
      "featured": 1
    },
    {
      "id": 16,
      "category": "frontend",
      "name": "Tailwind CSS",
      "level": 95,
      "description_ar": "تصميم أنظمة واجهات متجاوبة تدعم الوضع الليلي والنهاري والعربية والإنجليزية",
      "description_en": "Responsive design systems with dual dark/light themes and RTL/LTR support",
      "featured": 1
    },
    {
      "id": 17,
      "category": "backend",
      "name": "Node.js",
      "level": 92,
      "description_ar": "بناء خوادم وخدمات خلفية غير متزامنة عالية الأداء والاعتمادية",
      "description_en": "Scalable event-driven backend services and high-concurrency network APIs",
      "featured": 1
    },
    {
      "id": 18,
      "category": "backend",
      "name": "NestJS & Express",
      "level": 90,
      "description_ar": "تطوير واجهات برمجية RESTful معيارية مع حقن الاعتماديات وتوثيق كامل",
      "description_en": "Modular enterprise REST & GraphQL APIs with guards, pipes, and clean layers",
      "featured": 1
    },
    {
      "id": 19,
      "category": "backend",
      "name": "JWT & OAuth2",
      "level": 90,
      "description_ar": "تأمين الأنظمة، تشفير الجلسات، وإدارة الصلاحيات متعددة المستويات (RBAC)",
      "description_en": "Secure authentication flows, token rotation, and role-based access control",
      "featured": 1
    },
    {
      "id": 20,
      "category": "database",
      "name": "PostgreSQL",
      "level": 92,
      "description_ar": "تصميم قواعد البيانات العلائقية، الفهرسة المركبة، وتحسين سرعة الاستعلامات",
      "description_en": "Normalized relational schema design, composite indexing, and ACID transactions",
      "featured": 1
    },
    {
      "id": 21,
      "category": "database",
      "name": "Prisma ORM",
      "level": 94,
      "description_ar": "إدارة مخططات وترحيلات قواعد البيانات مع استعلامات آمنة الأنواع",
      "description_en": "Type-safe database queries, declarative schemas, and automated migrations",
      "featured": 1
    },
    {
      "id": 22,
      "category": "database",
      "name": "Redis Cache",
      "level": 88,
      "description_ar": "تسريع استجابة الـ APIs عبر التخزين المؤقت في الذاكرة وإدارة الجلسات",
      "description_en": "Sub-millisecond in-memory caching, pub/sub messaging, and rate limiting",
      "featured": 1
    },
    {
      "id": 23,
      "category": "devops",
      "name": "Git & CI/CD",
      "level": 92,
      "description_ar": "إدارة إصدارات الكود وأتمتة الفحص والنشر المستمر عبر GitHub Actions",
      "description_en": "Version control workflows and automated build, test, and deployment pipelines",
      "featured": 1
    },
    {
      "id": 24,
      "category": "devops",
      "name": "Docker & Cloud",
      "level": 88,
      "description_ar": "تشغيل الأنظمة داخل حاويات معزولة ونشرها على خوادم Linux و Vercel و AWS",
      "description_en": "Containerized workloads, Linux server deployment, and cloud hosting",
      "featured": 1
    },
    {
      "id": 25,
      "category": "frontend",
      "name": "vv",
      "level": 90,
      "description_ar": "فلاتر ",
      "description_en": "Flutter",
      "featured": 1
    }
  ],
  "projects": [
    {
      "id": 1,
      "title_ar": "منصة مدار — نظام إدارة الموارد والمشاريع السحابي",
      "title_en": "Madar — Cloud ERP & Project Operations Platform",
      "summary_ar": "نظام Full-Stack متكامل لإدارة الفرق الهندسية، تتبع المهام، الفوترة الآلية، ولوحات تحكم تحليلية لحظية مع نظام صلاحيات متعدد المستويات (RBAC).",
      "summary_en": "End-to-end enterprise workspace for engineering teams featuring real-time task boards, automated invoicing, analytics dashboards, and granular RBAC permissions.",
      "category": "Full-Stack",
      "tags": "[\"Next.js 15\",\"TypeScript\",\"PostgreSQL\",\"Prisma\",\"Tailwind CSS\",\"Redis\"]",
      "image_url": "project-erp",
      "live_url": "https://madar-demo.vercel.app",
      "github_url": "https://github.com",
      "metrics_ar": "تقليص وقت استجابة التقارير بنسبة 65% ودعم +5,000 مستخدم نشط",
      "metrics_en": "Cut reporting latency by 65% while supporting 5,000+ active users",
      "featured": 1,
      "year": "2026"
    },
    {
      "id": 2,
      "title_ar": "بوابة الدفع والتجارة الإلكترونية الموحدة (Qafilah Pay)",
      "title_en": "Qafilah Pay — Multi-Vendor Commerce & Checkout Engine",
      "summary_ar": "بنية تحتية للتجارة الإلكترونية عالية الأداء تدعم تعدد المتاجر، إدارة المخزون المتزامن، ربط بوابات الدفع، وتتبع الطلبات عبر WebSockets.",
      "summary_en": "High-throughput commerce engine supporting multi-tenant storefronts, atomic inventory locking, webhook payment reconciliation, and live order tracking.",
      "category": "Backend & API",
      "tags": "[\"Node.js\",\"NestJS\",\"PostgreSQL\",\"Docker\",\"Stripe API\",\"React\"]",
      "image_url": "project-fintech",
      "live_url": "https://qafilah-pay.vercel.app",
      "github_url": "https://github.com",
      "metrics_ar": "معالجة +120 ألف عملية شهرياً بنسبة توافر 99.95%",
      "metrics_en": "Processes 120k+ monthly transactions with 99.95% uptime",
      "featured": 1,
      "year": "2025"
    },
    {
      "id": 3,
      "title_ar": "مِسبار — أداة مراقبة وتحليل أداء السيرفرات والـ APIs",
      "title_en": "Misbar — Real-Time API Telemetry & Health Monitor",
      "summary_ar": "منصة للمطورين لمراقبة زمن استجابة نقاط النهاية (Endpoints)، اكتشاف الأعطال فوراً، وإرسال تنبيهات فورية عبر Telegram و Slack مع رسوم بيانية تفاعلية.",
      "summary_en": "Developer observability dashboard tracking endpoint latency percentiles (p95/p99), uptime checks, and instant incident alerts via Telegram and Slack.",
      "category": "DevTools",
      "tags": "[\"Next.js\",\"TypeScript\",\"SQLite / Turso\",\"WebSockets\",\"Tailwind CSS\"]",
      "image_url": "project-devtools",
      "live_url": "https://misbar-monitor.vercel.app",
      "github_url": "https://github.com",
      "metrics_ar": "مراقبة أكثر من 80 خدمة سحابية بزمن فحص أقل من 40ms",
      "metrics_en": "Monitors 80+ cloud endpoints with sub-40ms check overhead",
      "featured": 1,
      "year": "2025"
    },
    {
      "id": 4,
      "title_ar": "نظام الحجوزات والعيادات الذكي (MedFlow Suite)",
      "title_en": "MedFlow Suite — Clinic Scheduling & Patient Portal",
      "summary_ar": "تطبيق ويب متكامل لإدارة المواعيد الطبية، السجلات الصحية الرقمية، والتذكير التلقائي عبر الواتساب مع واجهة عربية وإنجليزية فائقة السلاسة.",
      "summary_en": "Bilingual healthcare management platform featuring conflict-free appointment scheduling, digital patient records, and automated WhatsApp reminders.",
      "category": "Full-Stack",
      "tags": "[\"React\",\"Node.js\",\"PostgreSQL\",\"Tailwind CSS\",\"REST API\"]",
      "image_url": "project-health",
      "live_url": "https://medflow-suite.vercel.app",
      "github_url": "https://github.com",
      "metrics_ar": "خفض نسبة تغيب المراجعين عن المواعيد بنسبة 42%",
      "metrics_en": "Reduced appointment no-show rates across clinics by 42%",
      "featured": 1,
      "year": "2024"
    }
  ],
  "experiences": [
    {
      "id": 1,
      "role_ar": "مهندس برمجيات Full-Stack أول",
      "role_en": "Senior Full-Stack Software Engineer",
      "company_ar": "نواة للتقنية والحلول السحابية",
      "company_en": "Nawah Cloud Solutions",
      "period_ar": "2024 — حتى الآن",
      "period_en": "2024 — Present",
      "description_ar": "قيادة تطوير الأنظمة السحابية وبناء واجهات برمجة التطبيقات (APIs) وتصميم قواعد البيانات، مع تحسين سرعة التحميل وتجربة المستخدم في الأنظمة المؤسسية.",
      "description_en": "Leading end-to-end architecture of web applications, designing relational schemas, and building scalable Next.js & Node.js microservices."
    },
    {
      "id": 2,
      "role_ar": "مطور برمجيات Full-Stack",
      "role_en": "Full-Stack Developer",
      "company_ar": "أفق الرقمية لتطوير البرمجيات",
      "company_en": "Ufuq Digital Labs",
      "period_ar": "2022 — 2024",
      "period_en": "2022 — 2024",
      "description_ar": "تطوير أكثر من 10 تطبيقات ويب متكاملة للعملاء، وربط بوابات الدفع، وبناء لوحات تحكم تفاعلية تدعم اللغتين العربية والإنجليزية.",
      "description_en": "Delivered 10+ production web platforms, integrating payment gateways, authentication systems, and bilingual RTL/LTR administrative dashboards."
    }
  ]
};
