"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import type { ContactMessage, ProfileData } from "@/lib/db";
import {
  User,
  FolderGit2,
  Cpu,
  Inbox,
  Plus,
  Trash2,
  Save,
  CheckCircle2,
  Share2,
  Phone,
  Globe,
} from "lucide-react";

export default function AdminDashboardPage() {
  const { lang, data, refreshData } = useApp();
  const [activeSection, setActiveSection] = useState<
    "profile" | "socials" | "projects" | "skills" | "messages"
  >("profile");

  const [profileForm, setProfileForm] = useState<ProfileData | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  const [newProj, setNewProj] = useState({
    title_ar: "",
    title_en: "",
    summary_ar: "",
    summary_en: "",
    category: "Full-Stack",
    tags: "Next.js 15, TypeScript, PostgreSQL, Tailwind CSS",
    image_url: "project-erp",
    live_url: "https://example.com",
    github_url: "https://github.com",
    metrics_ar: "تحسين الأداء وسرعة الاستجابة بنسبة 60%",
    metrics_en: "Improved response times and throughput by 60%",
    year: "2026",
  });

  const [newSkill, setNewSkill] = useState({
    category: "frontend",
    name: "",
    level: 90,
    description_ar: "",
    description_en: "",
  });

  useEffect(() => {
    if (data?.profile) {
      setProfileForm({ ...data.profile });
    }
  }, [data]);

  const loadMessages = async () => {
    try {
      const res = await fetch("/api/messages", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        setMessages(json.messages || []);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileForm) return;
    setSaving(true);
    try {
      const res = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "update_profile",
          profile: profileForm,
        }),
      });
      if (res.ok) {
        await refreshData();
        showNotice(
          lang === "ar"
            ? "تم حفظ جميع البيانات وأرقام التواصل والحسابات بنجاح!"
            : "Profile, contact numbers, and social links saved!"
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProj.title_ar || !newProj.title_en) return;
    setSaving(true);
    try {
      const res = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "add_project",
          project: newProj,
        }),
      });
      if (res.ok) {
        await refreshData();
        setNewProj({
          title_ar: "",
          title_en: "",
          summary_ar: "",
          summary_en: "",
          category: "Full-Stack",
          tags: "Next.js 15, TypeScript, PostgreSQL",
          image_url: "project-erp",
          live_url: "https://example.com",
          github_url: "https://github.com",
          metrics_ar: "",
          metrics_en: "",
          year: "2026",
        });
        showNotice(
          lang === "ar" ? "تمت إضافة المشروع الجديد بنجاح!" : "Project added!"
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProject = async (id: number) => {
    await fetch("/api/portfolio", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "delete_project", id }),
    });
    await refreshData();
    showNotice(lang === "ar" ? "تم حذف المشروع." : "Project deleted.");
  };

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkill.name) return;
    setSaving(true);
    try {
      const res = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "add_skill",
          skill: newSkill,
        }),
      });
      if (res.ok) {
        await refreshData();
        setNewSkill({
          category: "frontend",
          name: "",
          level: 90,
          description_ar: "",
          description_en: "",
        });
        showNotice(
          lang === "ar" ? "تمت إضافة المهارة الجديدة بنجاح!" : "Skill added!"
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteSkill = async (id: number) => {
    await fetch("/api/portfolio", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "delete_skill", id }),
    });
    await refreshData();
    showNotice(lang === "ar" ? "تم حذف المهارة." : "Skill deleted.");
  };

  const handleDeleteMessage = async (id: number) => {
    await fetch(`/api/messages?id=${id}`, { method: "DELETE" });
    await loadMessages();
    showNotice(lang === "ar" ? "تم حذف الرسالة." : "Message deleted.");
  };

  const tabs = [
    {
      id: "profile",
      labelAr: "البيانات الشخصية والإحصائيات",
      labelEn: "Profile & Stats",
      icon: User,
    },
    {
      id: "socials",
      labelAr: "أرقام التواصل وحسابات المنصات",
      labelEn: "Contact & Social Links",
      icon: Share2,
    },
    {
      id: "projects",
      labelAr: `الأعمال والمشاريع (${data?.projects.length || 0})`,
      labelEn: `Projects (${data?.projects.length || 0})`,
      icon: FolderGit2,
    },
    {
      id: "skills",
      labelAr: `المهارات والتقنيات (${data?.skills.length || 0})`,
      labelEn: `Skills (${data?.skills.length || 0})`,
      icon: Cpu,
    },
    {
      id: "messages",
      labelAr: `الرسائل الواردة (${messages.length})`,
      labelEn: `Inbox (${messages.length})`,
      icon: Inbox,
    },
  ] as const;

  const inputClass =
    "w-full rounded-2xl border border-slate-200/90 bg-white/85 px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-indigo-500 focus:outline-none dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white";

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-20">
      <div className="cinema-card p-6 sm:p-9 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {lang === "ar"
              ? "لوحة التحكم الشاملة وإدارة الموقع"
              : "Full-Stack Portfolio Control Center"}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {lang === "ar"
              ? "تحكّم كامل في اسمك، أرقام التواصل، روابط المنصات، المشاريع، المهارات، والرسائل."
              : "Manage your identity, phone numbers, social accounts, projects, skills, and messages."}
          </p>
        </div>

        {toast && (
          <div className="inline-flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{toast}</span>
          </div>
        )}
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = activeSection === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveSection(t.id)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold transition-all ${
                active
                  ? "bg-slate-900 text-white shadow-lg dark:bg-white dark:text-slate-950"
                  : "border border-slate-200/80 bg-white/80 text-slate-600 hover:text-slate-950 dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-slate-300"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{lang === "ar" ? t.labelAr : t.labelEn}</span>
            </button>
          );
        })}
      </div>

      {/* Section 1: Profile & Stats */}
      {activeSection === "profile" && profileForm && (
        <form
          onSubmit={handleSaveProfile}
          className="cinema-card p-6 sm:p-9 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                {lang === "ar" ? "الاسم الكامل (عربي)" : "Full Name (Arabic)"}
              </label>
              <input
                type="text"
                value={profileForm.name_ar}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, name_ar: e.target.value })
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                {lang === "ar" ? "الاسم الكامل (إنجليزي)" : "Full Name (English)"}
              </label>
              <input
                type="text"
                dir="ltr"
                value={profileForm.name_en}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, name_en: e.target.value })
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                {lang === "ar" ? "المسمى الوظيفي (عربي)" : "Role Title (Arabic)"}
              </label>
              <input
                type="text"
                value={profileForm.title_ar}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, title_ar: e.target.value })
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                {lang === "ar" ? "المسمى الوظيفي (إنجليزي)" : "Role Title (English)"}
              </label>
              <input
                type="text"
                dir="ltr"
                value={profileForm.title_en}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, title_en: e.target.value })
                }
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                {lang === "ar" ? "عدد المشاريع المنفذة (+)" : "Completed Projects (+)"}
              </label>
              <input
                type="number"
                value={profileForm.projects_count}
                onChange={(e) =>
                  setProfileForm({
                    ...profileForm,
                    projects_count: Number(e.target.value),
                  })
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                {lang === "ar" ? "سنوات الخبرة (+)" : "Years of Experience (+)"}
              </label>
              <input
                type="number"
                value={profileForm.years_experience}
                onChange={(e) =>
                  setProfileForm({
                    ...profileForm,
                    years_experience: Number(e.target.value),
                  })
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                {lang === "ar" ? "عدد العملاء والشركاء (+)" : "Clients Count (+)"}
              </label>
              <input
                type="number"
                value={profileForm.clients_count}
                onChange={(e) =>
                  setProfileForm({
                    ...profileForm,
                    clients_count: Number(e.target.value),
                  })
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                {lang === "ar" ? "الشارة تحت الصورة" : "Portrait Badge"}
              </label>
              <input
                type="text"
                dir="ltr"
                value={profileForm.badge_text}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, badge_text: e.target.value })
                }
                className={inputClass}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="btn-cinema-primary inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-bold"
          >
            <Save className="h-4 w-4" />
            <span>
              {saving
                ? lang === "ar"
                  ? "جاري الحفظ..."
                  : "Saving..."
                : lang === "ar"
                ? "حفظ التغييرات"
                : "Save Changes"}
            </span>
          </button>
        </form>
      )}

      {/* Section 2: Phone Numbers, Email, Location & All Social Platforms */}
      {activeSection === "socials" && profileForm && (
        <form
          onSubmit={handleSaveProfile}
          className="cinema-card p-6 sm:p-9 space-y-6"
        >
          <div className="flex items-center gap-2.5 border-b border-slate-200/70 dark:border-white/[0.08] pb-4">
            <Phone className="h-5 w-5 text-theme-accent" />
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {lang === "ar"
                ? "بيانات الاتصال المباشر وحسابات منصات التواصل"
                : "Direct Contact Numbers & Social Platform Links"}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                {lang === "ar" ? "رقم الهاتف / الجوال" : "Phone Number"}
              </label>
              <input
                type="text"
                dir="ltr"
                value={profileForm.phone}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, phone: e.target.value })
                }
                placeholder="+966 50 123 4567"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                {lang === "ar" ? "البريد الإلكتروني الرسمي" : "Official Email"}
              </label>
              <input
                type="email"
                dir="ltr"
                value={profileForm.email}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, email: e.target.value })
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                {lang === "ar" ? "الموقع / المدينة (عربي)" : "Location (Arabic)"}
              </label>
              <input
                type="text"
                value={profileForm.location_ar}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, location_ar: e.target.value })
                }
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                {lang === "ar" ? "الموقع / المدينة (إنجليزي)" : "Location (English)"}
              </label>
              <input
                type="text"
                dir="ltr"
                value={profileForm.location_en}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, location_en: e.target.value })
                }
                className={inputClass}
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/70 dark:border-white/[0.08]">
            <div className="flex items-center gap-2 mb-4">
              <Globe className="h-4 w-4 text-theme-accent" />
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                {lang === "ar"
                  ? "روابط حساباتك على المنصات (تتحدث فوراً في الشريط العلوي، الرئيسي، والفوتر):"
                  : "Social Platform URLs (Updated across Navbar, Hero, and Footer):"}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  GitHub URL
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={profileForm.github_url}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, github_url: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  LinkedIn URL
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={profileForm.linkedin_url}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, linkedin_url: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  WhatsApp Direct Link (wa.me/...)
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={profileForm.whatsapp_url}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, whatsapp_url: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  Telegram URL (t.me/...)
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={profileForm.telegram_url}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, telegram_url: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  Instagram URL
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={profileForm.instagram_url}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, instagram_url: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  Facebook URL
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={profileForm.facebook_url}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, facebook_url: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="btn-cinema-primary inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-bold"
          >
            <Save className="h-4 w-4" />
            <span>
              {saving
                ? lang === "ar"
                  ? "جاري الحفظ..."
                  : "Saving..."
                : lang === "ar"
                ? "حفظ أرقام التواصل وحسابات المنصات"
                : "Save Contact & Social Links"}
            </span>
          </button>
        </form>
      )}

      {/* Section 3: Projects */}
      {activeSection === "projects" && (
        <div className="space-y-8">
          <form
            onSubmit={handleAddProject}
            className="cinema-card p-6 sm:p-8 space-y-4"
          >
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {lang === "ar" ? "إضافة مشروع جديد" : "Add New Project"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder={lang === "ar" ? "اسم المشروع (عربي)" : "Title (Arabic)"}
                value={newProj.title_ar}
                onChange={(e) => setNewProj({ ...newProj, title_ar: e.target.value })}
                className={inputClass}
              />
              <input
                type="text"
                required
                dir="ltr"
                placeholder="Project Title (English)"
                value={newProj.title_en}
                onChange={(e) => setNewProj({ ...newProj, title_en: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <textarea
                rows={2}
                required
                placeholder={lang === "ar" ? "وصف المشروع (عربي)" : "Summary (Arabic)"}
                value={newProj.summary_ar}
                onChange={(e) => setNewProj({ ...newProj, summary_ar: e.target.value })}
                className={inputClass}
              />
              <textarea
                rows={2}
                required
                dir="ltr"
                placeholder="Project Summary (English)"
                value={newProj.summary_en}
                onChange={(e) => setNewProj({ ...newProj, summary_en: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder={lang === "ar" ? "الأثر الهندسي والنتيجة (عربي)" : "Impact Metric (Arabic)"}
                value={newProj.metrics_ar}
                onChange={(e) => setNewProj({ ...newProj, metrics_ar: e.target.value })}
                className={inputClass}
              />
              <input
                type="text"
                dir="ltr"
                placeholder="Measured Impact (English)"
                value={newProj.metrics_en}
                onChange={(e) => setNewProj({ ...newProj, metrics_en: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <select
                value={newProj.image_url}
                onChange={(e) => setNewProj({ ...newProj, image_url: e.target.value })}
                className={inputClass}
              >
                <option value="project-erp">واجهة نظام ERP سحابي</option>
                <option value="project-fintech">واجهة بوابة دفع FinTech</option>
                <option value="project-devtools">واجهة مراقبة سيرفرات DevTools</option>
                <option value="project-health">واجهة منصة طبية وحجوزات</option>
              </select>

              <input
                type="text"
                dir="ltr"
                placeholder="Tags (comma-separated)"
                value={newProj.tags}
                onChange={(e) => setNewProj({ ...newProj, tags: e.target.value })}
                className={inputClass}
              />
              <input
                type="text"
                dir="ltr"
                placeholder="Live Demo URL"
                value={newProj.live_url}
                onChange={(e) => setNewProj({ ...newProj, live_url: e.target.value })}
                className={inputClass}
              />
              <input
                type="text"
                dir="ltr"
                placeholder="GitHub Repo URL"
                value={newProj.github_url}
                onChange={(e) => setNewProj({ ...newProj, github_url: e.target.value })}
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="btn-cinema-primary inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-xs sm:text-sm font-bold"
            >
              <Plus className="h-4 w-4" />
              <span>{lang === "ar" ? "إضافة المشروع الآن" : "Add Project"}</span>
            </button>
          </form>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(data?.projects || []).map((pr) => (
              <div
                key={pr.id}
                className="cinema-card p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <span className="font-mono text-xs text-slate-400">
                    {pr.category} • {pr.year}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                    {lang === "ar" ? pr.title_ar : pr.title_en}
                  </h3>
                </div>
                <button
                  onClick={() => handleDeleteProject(pr.id)}
                  className="rounded-xl border border-red-500/20 bg-red-500/10 p-2.5 text-red-500 hover:bg-red-500/20"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Section 4: Skills */}
      {activeSection === "skills" && (
        <div className="space-y-8">
          <form
            onSubmit={handleAddSkill}
            className="cinema-card p-6 sm:p-8 space-y-4"
          >
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {lang === "ar" ? "إضافة مهارة أو تقنية جديدة" : "Add New Skill"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <select
                value={newSkill.category}
                onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
                className={inputClass}
              >
                <option value="frontend">Frontend (واجهات أمامية)</option>
                <option value="backend">Backend (أنظمة خلفية)</option>
                <option value="database">Database (قواعد بيانات)</option>
                <option value="devops">DevOps (سحابة وأتمتة)</option>
              </select>

              <input
                type="text"
                required
                dir="ltr"
                placeholder="Skill Name (e.g. GraphQL / Docker)"
                value={newSkill.name}
                onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                className={inputClass}
              />

              <input
                type="number"
                min={40}
                max={100}
                placeholder="Level %"
                value={newSkill.level}
                onChange={(e) =>
                  setNewSkill({ ...newSkill, level: Number(e.target.value) })
                }
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder={lang === "ar" ? "وصف المهارة (عربي)" : "Description (Arabic)"}
                value={newSkill.description_ar}
                onChange={(e) =>
                  setNewSkill({ ...newSkill, description_ar: e.target.value })
                }
                className={inputClass}
              />
              <input
                type="text"
                dir="ltr"
                placeholder="Description (English)"
                value={newSkill.description_en}
                onChange={(e) =>
                  setNewSkill({ ...newSkill, description_en: e.target.value })
                }
                className={inputClass}
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="btn-cinema-primary inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-xs sm:text-sm font-bold"
            >
              <Plus className="h-4 w-4" />
              <span>{lang === "ar" ? "إضافة المهارة الآن" : "Add Skill"}</span>
            </button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {(data?.skills || []).map((sk) => (
              <div
                key={sk.id}
                className="cinema-card p-5 flex items-center justify-between gap-4"
              >
                <div>
                  <span className="font-mono text-xs text-slate-400">
                    {sk.category} • {sk.level}%
                  </span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {sk.name}
                  </h4>
                </div>
                <button
                  onClick={() => handleDeleteSkill(sk.id)}
                  className="rounded-xl border border-red-500/20 bg-red-500/10 p-2.5 text-red-500 hover:bg-red-500/20"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Section 5: Messages */}
      {activeSection === "messages" && (
        <div className="space-y-4">
          {messages.length === 0 ? (
            <div className="cinema-card p-10 text-center text-sm text-slate-500">
              {lang === "ar" ? "لا توجد رسائل واردة حالياً." : "No messages yet."}
            </div>
          ) : (
            messages.map((m) => (
              <div
                key={m.id}
                className="cinema-card p-6 flex items-start justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5 text-sm">
                    <span className="font-bold text-slate-900 dark:text-white">
                      {m.sender_name}
                    </span>
                    <span className="font-mono text-xs text-theme-accent">
                      ({m.sender_email})
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {m.subject}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 pt-1">
                    {m.message}
                  </p>
                </div>

                <button
                  onClick={() => handleDeleteMessage(m.id)}
                  className="rounded-xl border border-red-500/20 bg-red-500/10 p-2.5 text-red-500 hover:bg-red-500/20"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
