import type { ProfileData, SkillItem, ProjectItem, ExperienceItem } from "@/lib/types";

export const FALLBACK_PORTFOLIO_DATA: {
  profile: ProfileData;
  skills: SkillItem[];
  projects: ProjectItem[];
  experiences: ExperienceItem[];
} = {
  profile: {
    id: 1,
    name_ar: "",
    name_en: "",
    title_ar: "",
    title_en: "",
    badge_text: "",
    headline_ar: "",
    headline_en: "",
    bio_p1_ar: "",
    bio_p1_en: "",
    bio_p2_ar: "",
    bio_p2_en: "",
    avatar_url: "/images/ali-logo.jpg",
    projects_count: 0,
    years_experience: 0,
    clients_count: 0,
    commits_count: 0,
    location_ar: "",
    location_en: "",
    email: "",
    phone: "",
    github_url: "",
    linkedin_url: "",
    whatsapp_url: "",
    telegram_url: "",
    instagram_url: "",
    facebook_url: "",
    custom_socials: "[]",
    cv_url: "",
    available_for_work: 1,
  },
  skills: [],
  projects: [],
  experiences: [],
};
