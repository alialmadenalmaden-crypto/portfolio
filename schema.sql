-- Production PostgreSQL / Supabase Schema for Full-Stack Engineer Portfolio
-- Note: Local development uses built-in SQLite (data/portfolio.sqlite) automatically.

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
  github_url TEXT NOT NULL,
  linkedin_url TEXT NOT NULL,
  whatsapp_url TEXT NOT NULL,
  telegram_url TEXT NOT NULL,
  instagram_url TEXT NOT NULL,
  facebook_url TEXT NOT NULL,
  cv_url TEXT NOT NULL,
  available_for_work SMALLINT NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS skills (
  id SERIAL PRIMARY KEY,
  category TEXT NOT NULL,
  name TEXT NOT NULL,
  level INTEGER NOT NULL DEFAULT 90,
  description_ar TEXT NOT NULL,
  description_en TEXT NOT NULL,
  featured SMALLINT NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL,
  summary_ar TEXT NOT NULL,
  summary_en TEXT NOT NULL,
  category TEXT NOT NULL,
  tags JSONB NOT NULL,
  image_url TEXT NOT NULL,
  live_url TEXT NOT NULL,
  github_url TEXT NOT NULL,
  metrics_ar TEXT NOT NULL,
  metrics_en TEXT NOT NULL,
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
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  is_read SMALLINT NOT NULL DEFAULT 0
);
