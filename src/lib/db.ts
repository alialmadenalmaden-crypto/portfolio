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

  // Ensure a clean empty profile row exists if database is brand new
  const existingProfile = db.prepare("SELECT id FROM profile WHERE id = 1").get();
  if (!existingProfile) {
    db.prepare(`
      INSERT INTO profile (
        id, name_ar, name_en, title_ar, title_en, badge_text,
        headline_ar, headline_en, bio_p1_ar, bio_p1_en, bio_p2_ar, bio_p2_en,
        avatar_url, projects_count, years_experience, clients_count, commits_count,
        location_ar, location_en, email, phone,
        github_url, linkedin_url, whatsapp_url, telegram_url, instagram_url, facebook_url, custom_socials, cv_url, available_for_work
      ) VALUES (
        1, '', '', '', '', '',
        '', '', '', '', '', '',
        '', 0, 0, 0, 0,
        '', '', '', '',
        '', '', '', '', '', '', '[]', '', 1
      )
    `).run();
  }

  dbInstance = db;
  return db;
}
