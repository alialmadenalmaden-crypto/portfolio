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
