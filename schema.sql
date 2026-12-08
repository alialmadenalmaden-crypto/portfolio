-- Clean Supabase / PostgreSQL Schema (Zero dummy records)

CREATE TABLE IF NOT EXISTS profile (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  name_ar TEXT NOT NULL DEFAULT '',
  name_en TEXT NOT NULL DEFAULT '',
  title_ar TEXT NOT NULL DEFAULT '',
  title_en TEXT NOT NULL DEFAULT '',
  badge_text TEXT NOT NULL DEFAULT '',
  headline_ar TEXT NOT NULL DEFAULT '',
  headline_en TEXT NOT NULL DEFAULT '',
  bio_p1_ar TEXT NOT NULL DEFAULT '',
  bio_p1_en TEXT NOT NULL DEFAULT '',
  bio_p2_ar TEXT NOT NULL DEFAULT '',
  bio_p2_en TEXT NOT NULL DEFAULT '',
  avatar_url TEXT NOT NULL DEFAULT '',
  projects_count INTEGER NOT NULL DEFAULT 0,
  years_experience INTEGER NOT NULL DEFAULT 0,
  clients_count INTEGER NOT NULL DEFAULT 0,
  commits_count INTEGER NOT NULL DEFAULT 0,
  location_ar TEXT NOT NULL DEFAULT '',
  location_en TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  github_url TEXT NOT NULL DEFAULT '',
  linkedin_url TEXT NOT NULL DEFAULT '',
  whatsapp_url TEXT NOT NULL DEFAULT '',
  telegram_url TEXT NOT NULL DEFAULT '',
  instagram_url TEXT NOT NULL DEFAULT '',
  facebook_url TEXT NOT NULL DEFAULT '',
  custom_socials TEXT NOT NULL DEFAULT '[]',
  cv_url TEXT NOT NULL DEFAULT '',
  available_for_work SMALLINT NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS skills (
  id SERIAL PRIMARY KEY,
  category TEXT NOT NULL DEFAULT 'frontend',
  name TEXT NOT NULL,
  level INTEGER NOT NULL DEFAULT 90,
  description_ar TEXT NOT NULL DEFAULT '',
  description_en TEXT NOT NULL DEFAULT '',
  featured SMALLINT NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  title_ar TEXT NOT NULL,
  title_en TEXT NOT NULL DEFAULT '',
  summary_ar TEXT NOT NULL DEFAULT '',
  summary_en TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Full-Stack',
  tags JSONB NOT NULL DEFAULT '[]'::jsonb,
  image_url TEXT NOT NULL DEFAULT '',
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
  role_en TEXT NOT NULL DEFAULT '',
  company_ar TEXT NOT NULL DEFAULT '',
  company_en TEXT NOT NULL DEFAULT '',
  period_ar TEXT NOT NULL DEFAULT '',
  period_en TEXT NOT NULL DEFAULT '',
  description_ar TEXT NOT NULL DEFAULT '',
  description_en TEXT NOT NULL DEFAULT ''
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

INSERT INTO profile (id) VALUES (1) ON CONFLICT (id) DO NOTHING;
