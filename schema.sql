-- Complete Supabase / PostgreSQL Setup Script for Full-Stack Portfolio
-- Paste and Run this entire script ONCE inside Supabase -> SQL Editor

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
  projects_count INTEGER NOT NULL DEFAULT 16,
  years_experience INTEGER NOT NULL DEFAULT 4,
  clients_count INTEGER NOT NULL DEFAULT 11,
  commits_count INTEGER NOT NULL DEFAULT 2400,
  location_ar TEXT NOT NULL,
  location_en TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  github_url TEXT NOT NULL DEFAULT '',
  linkedin_url TEXT NOT NULL DEFAULT '',
  whatsapp_url TEXT NOT NULL DEFAULT '',
  telegram_url TEXT NOT NULL DEFAULT '',
  instagram_url TEXT NOT NULL DEFAULT '',
  facebook_url TEXT NOT NULL DEFAULT '',
  custom_socials TEXT NOT NULL DEFAULT '[]',
  cv_url TEXT NOT NULL DEFAULT '#cv-download',
  available_for_work SMALLINT NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS skills (
  id SERIAL PRIMARY KEY,
  category TEXT NOT NULL,
  name TEXT NOT NULL,
  level INTEGER NOT NULL DEFAULT 90,
  description_ar TEXT NOT NULL DEFAULT '',
  description_en TEXT NOT NULL DEFAULT '',
  featured SMALLINT NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  summary_ar TEXT NOT NULL,
  summary_en TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'Full-Stack',
  tags JSONB NOT NULL DEFAULT '[]'::jsonb,
  image_url TEXT NOT NULL DEFAULT 'project-erp',
  live_url TEXT NOT NULL DEFAULT '',
  github_url TEXT NOT NULL DEFAULT '',
  metrics_ar TEXT NOT NULL DEFAULT '',
  metrics_en TEXT NOT NULL DEFAULT '',
  featured SMALLINT NOT NULL DEFAULT 1,
  year TEXT NOT NULL DEFAULT '2026'
);

CREATE TABLE IF NOT EXISTS experiences (
  id SERIAL PRIMARY KEY,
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
  id SERIAL PRIMARY KEY,
  sender_name TEXT NOT NULL,
  sender_email TEXT NOT NULL,
  subject TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  is_read SMALLINT NOT NULL DEFAULT 0
);

-- Seed initial profile (runs only if empty)
INSERT INTO profile (
  id, name_ar, name_en, title_ar, title_en, badge_text,
  headline_ar, headline_en, bio_p1_ar, bio_p1_en, bio_p2_ar, bio_p2_en,
  avatar_url, projects_count, years_experience, clients_count, commits_count,
  location_ar, location_en, email, phone,
  github_url, linkedin_url, whatsapp_url, telegram_url, instagram_url, facebook_url, custom_socials, cv_url, available_for_work
) VALUES (
  1,
  'علي المنصور',
  'Ali Al-Mansour',
  'معماري أنظمة ومطور Full-Stack',
  'Full-Stack Systems Architect',
  'Full-Stack Architect',
  'أُصمّم وأبني منصات ويب متكاملة تجمع بين قوة المعمارية البرمجية وفخامة التجربة البصرية.',
  'Architecting full-stack digital platforms where resilient engineering meets cinematic craft.',
  'أعمل على تطوير الأنظمة وتطبيقات الويب من الفكرة إلى الإطلاق — من تصميم قواعد البيانات والـ APIs الآمنة إلى بناء واجهات عصرية سريعة الاستجابة على كافة الأجهزة.',
  'From relational database architecture and secure APIs to responsive, fluid interfaces across mobile, tablet, and desktop.',
  'مع التركيز على بناء منصات ويب قوية وقابلة للصيانة، أتبع نهجاً منهجياً في حل التحديات التقنية عبر دورة التطوير الكاملة — من تصميم قواعد البيانات والـ APIs إلى بناء الواجهات والنشر السحابي.',
  'Focused on building resilient, maintainable web platforms across the full development lifecycle—from database modeling and APIs to interfaces and cloud deployment.',
  '/images/hero-portrait.png?v=2',
  16, 4, 11, 2400,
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
  '[]',
  '#cv-download',
  1
) ON CONFLICT (id) DO NOTHING;

-- Seed initial skills only if empty
INSERT INTO skills (category, name, level, description_ar, description_en, featured)
SELECT * FROM (VALUES
  ('frontend', 'Next.js 15', 95, 'بناء تطبيقات ويب حديثة فائقة السرعة مع SSR و App Router وتحسين محركات البحث', 'High-performance SSR/ISR web applications with App Router and clean architecture', 1),
  ('frontend', 'React 19', 95, 'تطوير واجهات مستخدم تفاعلية ومكونات قابلة لإعادة الاستخدام مع إدارة حالة متقدمة', 'Composable, reactive user interfaces with modern hooks and concurrent rendering', 1),
  ('frontend', 'TypeScript', 92, 'كتابة كود آمن الأنواع البرمجية وقابل للصيانة للمشاريع والأنظمة الكبيرة', 'End-to-end type safety across client, API, and database boundaries', 1),
  ('frontend', 'Tailwind CSS', 95, 'تصميم أنظمة واجهات متجاوبة تدعم الوضع الليلي والنهاري والعربية والإنجليزية', 'Responsive design systems with dual dark/light themes and RTL/LTR support', 1),
  ('backend', 'Node.js', 92, 'بناء خوادم وخدمات خلفية غير متزامنة عالية الأداء والاعتمادية', 'Scalable event-driven backend services and high-concurrency network APIs', 1),
  ('backend', 'NestJS & Express', 90, 'تطوير واجهات برمجية RESTful معيارية مع حقن الاعتماديات وتوثيق كامل', 'Modular enterprise REST & GraphQL APIs with guards, pipes, and clean layers', 1),
  ('backend', 'JWT & OAuth2', 90, 'تأمين الأنظمة، تشفير الجلسات، وإدارة الصلاحيات متعددة المستويات (RBAC)', 'Secure authentication flows, token rotation, and role-based access control', 1),
  ('database', 'PostgreSQL', 92, 'تصميم قواعد البيانات العلائقية، الفهرسة المركبة، وتحسين سرعة الاستعلامات', 'Normalized relational schema design, composite indexing, and ACID transactions', 1),
  ('database', 'Prisma ORM', 94, 'إدارة مخططات وترحيلات قواعد البيانات مع استعلامات آمنة الأنواع', 'Type-safe database queries, declarative schemas, and automated migrations', 1),
  ('database', 'Redis Cache', 88, 'تسريع استجابة الـ APIs عبر التخزين المؤقت في الذاكرة وإدارة الجلسات', 'Sub-millisecond in-memory caching, pub/sub messaging, and rate limiting', 1),
  ('devops', 'Git & CI/CD', 92, 'إدارة إصدارات الكود وأتمتة الفحص والنشر المستمر عبر GitHub Actions', 'Version control workflows and automated build, test, and deployment pipelines', 1),
  ('devops', 'Docker & Cloud', 88, 'تشغيل الأنظمة داخل حاويات معزولة ونشرها على خوادم Linux و Vercel و AWS', 'Containerized workloads, Linux server deployment, and cloud hosting', 1)
) AS v(category, name, level, description_ar, description_en, featured)
WHERE NOT EXISTS (SELECT 1 FROM skills);

-- Seed initial projects only if empty
INSERT INTO projects (title_ar, title_en, summary_ar, summary_en, category, tags, image_url, live_url, github_url, metrics_ar, metrics_en, featured, year)
SELECT * FROM (VALUES
  ('منصة مدار — نظام إدارة الموارد والمشاريع السحابي', 'Madar — Cloud ERP & Project Operations Platform', 'نظام Full-Stack متكامل لإدارة الفرق الهندسية، تتبع المهام، الفوترة الآلية، ولوحات تحكم تحليلية لحظية مع نظام صلاحيات متعدد المستويات (RBAC).', 'End-to-end enterprise workspace for engineering teams featuring real-time task boards, automated invoicing, analytics dashboards, and granular RBAC permissions.', 'Full-Stack', '["Next.js 15","TypeScript","PostgreSQL","Prisma","Tailwind CSS","Redis"]'::jsonb, 'project-erp', 'https://madar-demo.vercel.app', 'https://github.com', 'تقليص وقت استجابة التقارير بنسبة 65% ودعم +5,000 مستخدم نشط', 'Cut reporting latency by 65% while supporting 5,000+ active users', 1, '2026'),
  ('بوابة الدفع والتجارة الإلكترونية الموحدة (Qafilah Pay)', 'Qafilah Pay — Multi-Vendor Commerce & Checkout Engine', 'بنية تحتية للتجارة الإلكترونية عالية الأداء تدعم تعدد المتاجر، إدارة المخزون المتزامن، ربط بوابات الدفع، وتتبع الطلبات عبر WebSockets.', 'High-throughput commerce engine supporting multi-tenant storefronts, atomic inventory locking, webhook payment reconciliation, and live order tracking.', 'Backend & API', '["Node.js","NestJS","PostgreSQL","Docker","Stripe API","React"]'::jsonb, 'project-fintech', 'https://qafilah-pay.vercel.app', 'https://github.com', 'معالجة +120 ألف عملية شهرياً بنسبة توافر 99.95%', 'Processes 120k+ monthly transactions with 99.95% uptime', 1, '2025'),
  ('مِسبار — أداة مراقبة وتحليل أداء السيرفرات والـ APIs', 'Misbar — Real-Time API Telemetry & Health Monitor', 'منصة للمطورين لمراقبة زمن استجابة نقاط النهاية (Endpoints)، اكتشاف الأعطال فوراً، وإرسال تنبيهات فورية عبر Telegram و Slack مع رسوم بيانية تفاعلية.', 'Developer observability dashboard tracking endpoint latency percentiles (p95/p99), uptime checks, and instant incident alerts via Telegram and Slack.', 'DevTools', '["Next.js","TypeScript","SQLite / Turso","WebSockets","Tailwind CSS"]'::jsonb, 'project-devtools', 'https://misbar-monitor.vercel.app', 'https://github.com', 'مراقبة أكثر من 80 خدمة سحابية بزمن فحص أقل من 40ms', 'Monitors 80+ cloud endpoints with sub-40ms check overhead', 1, '2025'),
  ('نظام الحجوزات والعيادات الذكي (MedFlow Suite)', 'MedFlow Suite — Clinic Scheduling & Patient Portal', 'تطبيق ويب متكامل لإدارة المواعيد الطبية، السجلات الصحية الرقمية، والتذكير التلقائي عبر الواتساب مع واجهة عربية وإنجليزية فائقة السلاسة.', 'Bilingual healthcare management platform featuring conflict-free appointment scheduling, digital patient records, and automated WhatsApp reminders.', 'Full-Stack', '["React","Node.js","PostgreSQL","Tailwind CSS","REST API"]'::jsonb, 'project-health', 'https://medflow-suite.vercel.app', 'https://github.com', 'خفض نسبة تغيب المراجعين عن المواعيد بنسبة 42%', 'Reduced appointment no-show rates across clinics by 42%', 1, '2024')
) AS v(title_ar, title_en, summary_ar, summary_en, category, tags, image_url, live_url, github_url, metrics_ar, metrics_en, featured, year)
WHERE NOT EXISTS (SELECT 1 FROM projects);

-- Seed initial experiences only if empty
INSERT INTO experiences (role_ar, role_en, company_ar, company_en, period_ar, period_en, description_ar, description_en)
SELECT * FROM (VALUES
  ('مهندس برمجيات Full-Stack أول', 'Senior Full-Stack Software Engineer', 'نواة للتقنية والحلول السحابية', 'Nawah Cloud Solutions', '2024 — حتى الآن', '2024 — Present', 'قيادة تطوير الأنظمة السحابية وبناء واجهات برمجة التطبيقات (APIs) وتصميم قواعد البيانات، مع تحسين سرعة التحميل وتجربة المستخدم في الأنظمة المؤسسية.', 'Leading end-to-end architecture of web applications, designing relational schemas, and building scalable Next.js & Node.js microservices.'),
  ('مطور برمجيات Full-Stack', 'Full-Stack Developer', 'أفق الرقمية لتطوير البرمجيات', 'Ufuq Digital Labs', '2022 — 2024', '2022 — 2024', 'تطوير أكثر من 10 تطبيقات ويب متكاملة للعملاء، وربط بوابات الدفع، وبناء لوحات تحكم تفاعلية تدعم اللغتين العربية والإنجليزية.', 'Delivered 10+ production web platforms, integrating payment gateways, authentication systems, and bilingual RTL/LTR administrative dashboards.')
) AS v(role_ar, role_en, company_ar, company_en, period_ar, period_en, description_ar, description_en)
WHERE NOT EXISTS (SELECT 1 FROM experiences);
