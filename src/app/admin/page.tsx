"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import type { ContactMessage, ProfileData } from "@/lib/db";
import {
  resolveAvatarUrl,
  parseCustomSocials,
  isLegacyDummySocialUrl,
  normalizeSocialUrl,
  type CustomSocialItem,
} from "@/lib/media";
import {
  PROJECT_FILTER_CATEGORIES,
  CATEGORY_LABELS,
  parseProjectGallery,
  encodeProjectLinksBundle,
} from "@/lib/projectsPortfolio";
import { SocialPlatformIcon } from "@/components/SocialPlatformIcon";
import { encodeSkillMeta, getSkillDisplayName } from "@/lib/skillMeta";
import { getTechBrandProfile } from "@/components/TechBrandIcon";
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
  Camera,
  Lock,
  LogOut,
  Database,
} from "lucide-react";

export default function AdminDashboardPage() {
  const { lang, data, refreshData } = useApp();
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [storageMode, setStorageMode] = useState<"supabase" | "local">("local");
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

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
    category: "Web Development",
    tags: "",
    image_url: "",
    live_url: "",
    github_url: "",
    linkedin_url: "",
    figma_url: "",
    docs_url: "",
    metrics_ar: "",
    metrics_en: "",
    year: String(new Date().getFullYear()),
  });

  const [selectedProjectCats, setSelectedProjectCats] = useState<string[]>([
    "Web Development",
  ]);
  const [newProjGallery, setNewProjGallery] = useState<string[]>([]);
  const [newProjImageInput, setNewProjImageInput] = useState("");

  const toggleProjectCategory = (cat: string) => {
    if (cat === "Company Profiles & Graphic Design") {
      setSelectedProjectCats(["Company Profiles & Graphic Design"]);
      return;
    }

    setSelectedProjectCats((prev) => {
      const withoutProfile = prev.filter(
        (c) => c !== "Company Profiles & Graphic Design"
      );
      if (withoutProfile.includes(cat)) {
        const remaining = withoutProfile.filter((c) => c !== cat);
        return remaining.length > 0 ? remaining : [cat];
      }
      return [...withoutProfile, cat];
    });
  };

  const compressImageFile = (file: File): Promise<string | null> =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const maxWidth = 1400;
          let { width, height } = img;
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = "high";
            ctx.drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL("image/jpeg", 0.88));
          } else {
            resolve(null);
          }
        };
        img.onerror = () => resolve(null);
        img.src = String(reader.result);
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    });

  const handleProjectImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const processed = await Promise.all(files.map(compressImageFile));
    const valid = processed.filter((x): x is string => Boolean(x));
    if (valid.length > 0) {
      setNewProjGallery((prev) => [...prev, ...valid]);
    }
    e.target.value = "";
  };

  const handleAddProjectImageUrl = () => {
    const url = newProjImageInput.trim();
    if (!url) return;
    setNewProjGallery((prev) => [...prev, url]);
    setNewProjImageInput("");
  };

  const handleRemoveProjectImage = (idx: number) => {
    setNewProjGallery((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleMakeMainProjectImage = (idx: number) => {
    setNewProjGallery((prev) => {
      if (idx <= 0 || idx >= prev.length) return prev;
      const chosen = prev[idx];
      return [chosen, ...prev.filter((_, i) => i !== idx)];
    });
  };

  const handleClearAllData = async () => {
    const confirmed = window.confirm(
      lang === "ar"
        ? "هل أنت متأكد؟ سيتم حذف جميع المشاريع والمهارات والخبرات والبيانات السابقة بالكامل لتبدأ إدخال بياناتك من الصفر."
        : "Are you sure? This will delete all existing projects, skills, experiences, and profile fields so you can start fresh."
    );
    if (!confirmed) return;
    setSaving(true);
    try {
      const res = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "clear_all_data" }),
      });
      if (res.ok) {
        await refreshData();
        showNotice(
          lang === "ar"
            ? "تم مسح جميع البيانات السابقة بنجاح! يمكنك الآن إدخال بياناتك."
            : "All previous data cleared! You can now add your own."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const [newSkill, setNewSkill] = useState({
    category: "frontend",
    name_ar: "",
    name_en: "",
    icon: "flutter",
    level: 90,
    description_ar: "",
    description_en: "",
  });

  const handleSkillIconUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const size = 128;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(img, 0, 0, size, size);
          const dataUrl = canvas.toDataURL("image/png");
          setNewSkill((prev) => ({ ...prev, icon: dataUrl }));
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const [newSocial, setNewSocial] = useState({
    platform: "x",
    label: "",
    url: "",
    iconUrl: "",
  });

  const customSocials: CustomSocialItem[] = parseCustomSocials(
    profileForm?.custom_socials
  );

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !profileForm) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxSize = 1400;
        let { width, height } = img;
        if (width >= height && width > maxSize) {
          height = Math.round((height * maxSize) / width);
          width = maxSize;
        } else if (height > maxSize) {
          width = Math.round((width * maxSize) / height);
          height = maxSize;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL("image/jpeg", 0.94);
          setProfileForm((prev) => (prev ? { ...prev, avatar_url: compressed } : prev));
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const persistProfileQuick = async (nextProfile: ProfileData, successMsg: string) => {
    setSaving(true);
    try {
      let savedViaApi = false;
      try {
        const res = await fetch("/api/portfolio", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "update_profile",
            profile: nextProfile,
          }),
        });
        if (res.ok) savedViaApi = true;
      } catch {
        // Ignore network error
      }
      if (savedViaApi) {
        await refreshData();
      }
      showNotice(successMsg);
    } finally {
      setSaving(false);
    }
  };

  const handleAddCustomSocial = async () => {
    if (!profileForm || !newSocial.url.trim()) return;
    const platformLabels: Record<string, string> = {
      x: "X / Twitter",
      youtube: "YouTube",
      tiktok: "TikTok",
      snapchat: "Snapchat",
      instagram: "Instagram",
      facebook: "Facebook",
      github: "GitHub",
      linkedin: "LinkedIn",
      whatsapp: "WhatsApp",
      telegram: "Telegram",
      email: "Email",
      website: "Website",
    };
    const nextItem: CustomSocialItem = {
      id: `custom-${Date.now()}`,
      platform: newSocial.platform,
      label: newSocial.label.trim() || platformLabels[newSocial.platform] || "Social",
      url: normalizeSocialUrl(newSocial.platform, newSocial.url),
      iconUrl: newSocial.iconUrl.trim() || undefined,
    };
    const updated = [...customSocials, nextItem];
    const nextProfile: ProfileData = {
      ...profileForm,
      custom_socials: JSON.stringify(updated),
    };
    setProfileForm(nextProfile);
    setNewSocial({ platform: "x", label: "", url: "", iconUrl: "" });
    await persistProfileQuick(
      nextProfile,
      lang === "ar"
        ? "تمت إضافة الحساب وأيقونته وحفظهما في القائمة الجانبية!"
        : "Social account & icon saved to floating side menu!"
    );
  };

  const handleUpdateCustomSocialIcon = (id: string, iconUrl: string) => {
    if (!profileForm) return;
    const updated = customSocials.map((s) =>
      s.id === id ? { ...s, iconUrl: iconUrl.trim() || undefined } : s
    );
    setProfileForm({
      ...profileForm,
      custom_socials: JSON.stringify(updated),
    });
  };

  const handleRemoveCustomSocial = async (id: string) => {
    if (!profileForm) return;
    const updated = customSocials.filter((s) => s.id !== id);
    const nextProfile: ProfileData = {
      ...profileForm,
      custom_socials: JSON.stringify(updated),
    };
    setProfileForm(nextProfile);
    await persistProfileQuick(
      nextProfile,
      lang === "ar" ? "تم حذف الحساب وحفظ التغيير." : "Social account removed and saved."
    );
  };

  const handleClearStandardSocials = async () => {
    if (!profileForm) return;
    const nextProfile: ProfileData = {
      ...profileForm,
      github_url: "",
      linkedin_url: "",
      whatsapp_url: "",
      telegram_url: "",
      instagram_url: "",
      facebook_url: "",
    };
    setProfileForm(nextProfile);
    await persistProfileQuick(
      nextProfile,
      lang === "ar"
        ? "تم حذف جميع الروابط الوهمية والقديمة بنجاح!"
        : "Cleared all legacy social links!"
    );
  };

  useEffect(() => {
    if (data?.profile) {
      const p = data.profile;
      setProfileForm({
        ...p,
        github_url: isLegacyDummySocialUrl(p.github_url) ? "" : p.github_url,
        linkedin_url: isLegacyDummySocialUrl(p.linkedin_url) ? "" : p.linkedin_url,
        whatsapp_url: isLegacyDummySocialUrl(p.whatsapp_url) ? "" : p.whatsapp_url,
        telegram_url: isLegacyDummySocialUrl(p.telegram_url) ? "" : p.telegram_url,
        instagram_url: isLegacyDummySocialUrl(p.instagram_url) ? "" : p.instagram_url,
        facebook_url: isLegacyDummySocialUrl(p.facebook_url) ? "" : p.facebook_url,
      });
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
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/admin-auth", { cache: "no-store" });
        if (res.ok) {
          const json = await res.json();
          setAuthenticated(Boolean(json.authenticated));
          setStorageMode(json.storage === "supabase" ? "supabase" : "local");
        }
      } catch {
        setAuthenticated(false);
      } finally {
        setAuthChecked(true);
      }
    };
    checkAuth();
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadMessages();
    }
  }, [authenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setAuthError("");
    try {
      const res = await fetch("/api/admin-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: passwordInput }),
      });
      if (res.ok) {
        const json = await res.json();
        setAuthenticated(true);
        setStorageMode(json.storage === "supabase" ? "supabase" : "local");
        setPasswordInput("");
      } else {
        setAuthError(
          lang === "ar"
            ? "كلمة المرور غير صحيحة، حاول مرة أخرى."
            : "Incorrect password. Please try again."
        );
      }
    } catch {
      setAuthError(
        lang === "ar"
          ? "تعذر الاتصال بالخادم."
          : "Could not reach authentication server."
      );
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin-auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileForm) return;
    setSaving(true);
    try {
      let savedViaApi = false;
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
          savedViaApi = true;
        }
      } catch {
        // Static hosting fallback below
      }

      if (!savedViaApi && data) {
        const updatedBundle = { ...data, profile: profileForm };
        localStorage.setItem(
          "luxury_portfolio_local_data",
          JSON.stringify(updatedBundle)
        );
      }

      await refreshData();
      showNotice(
        lang === "ar"
          ? "تم حفظ الاسم والصورة وروابط التواصل بنجاح!"
          : "Profile, photo, and social links saved!"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProj.title_ar.trim() && !newProj.title_en.trim()) return;
    setSaving(true);
    try {
      const pendingUrl = newProjImageInput.trim();
      const finalImages = pendingUrl
        ? [...newProjGallery, pendingUrl]
        : newProjGallery;
      const encodedImageUrl =
        finalImages.length > 1
          ? JSON.stringify(finalImages)
          : finalImages.length === 1
          ? finalImages[0]
          : newProj.image_url.trim();

      const encodedLiveBundle = encodeProjectLinksBundle({
        live: newProj.live_url,
        linkedin: newProj.linkedin_url,
        figma: newProj.figma_url,
        docs: newProj.docs_url,
      });

      const payloadProject = {
        ...newProj,
        live_url: encodedLiveBundle,
        category:
          selectedProjectCats.length > 0
            ? selectedProjectCats.join(" | ")
            : "Web Development",
        image_url: encodedImageUrl,
      };

      const res = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "add_project",
          project: payloadProject,
        }),
      });
      if (res.ok) {
        await refreshData();
        setNewProj({
          title_ar: "",
          title_en: "",
          summary_ar: "",
          summary_en: "",
          category: "Web Development",
          tags: "",
          image_url: "",
          live_url: "",
          github_url: "",
          linkedin_url: "",
          figma_url: "",
          docs_url: "",
          metrics_ar: "",
          metrics_en: "",
          year: String(new Date().getFullYear()),
        });
        setSelectedProjectCats(["Web Development"]);
        setNewProjGallery([]);
        setNewProjImageInput("");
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
    if (!newSkill.name_ar.trim() && !newSkill.name_en.trim()) return;
    setSaving(true);
    try {
      const encodedName = encodeSkillMeta({
        nameAr: newSkill.name_ar,
        nameEn: newSkill.name_en,
        icon: newSkill.icon,
      });
      const res = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "add_skill",
          skill: {
            category: newSkill.category,
            name: encodedName,
            level: newSkill.level,
            description_ar: newSkill.description_ar,
            description_en: newSkill.description_en || newSkill.description_ar,
          },
        }),
      });
      if (res.ok) {
        await refreshData();
        setNewSkill({
          category: "frontend",
          name_ar: "",
          name_en: "",
          icon: "flutter",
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
    "w-full rounded-2xl border border-slate-200/90 bg-white/85 px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-slate-400 focus:outline-none dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white";

  if (!authChecked) {
    return (
      <div className="mx-auto max-w-md px-4 pt-20 pb-24 text-center">
        <div className="cinema-card p-8">
          <div className="mx-auto h-10 w-10 rounded-full border-2 border-slate-300 border-t-slate-900 dark:border-white/20 dark:border-t-white animate-spin" />
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md px-4 pt-16 pb-24">
        <form onSubmit={handleLogin} className="cinema-card p-7 sm:p-9 space-y-6">
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-slate-900 dark:border-white/15 dark:bg-white/10 dark:text-white">
              <Lock className="h-5 w-5" />
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              {lang === "ar" ? "دخول لوحة التحكم" : "Admin Dashboard Login"}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {lang === "ar"
                ? "أدخل كلمة المرور لإدارة محتوى موقعك وصورتك وروابطك."
                : "Enter your password to manage your portfolio content."}
            </p>
          </div>

          {authError && (
            <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-3.5 text-center text-xs font-bold text-red-600 dark:text-red-300">
              {authError}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
              {lang === "ar" ? "كلمة المرور" : "Password"}
            </label>
            <input
              type="password"
              required
              autoFocus
              dir="ltr"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="••••••••"
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={loggingIn}
            className="btn-cinema-primary w-full inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold disabled:opacity-60"
          >
            <Lock className="h-4 w-4" />
            <span>
              {loggingIn
                ? lang === "ar"
                  ? "جاري التحقق..."
                  : "Signing in..."
                : lang === "ar"
                ? "دخول"
                : "Sign In"}
            </span>
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-20">
      <div className="cinema-card p-6 sm:p-9 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
              <Database className="h-3 w-3" />
              {storageMode === "supabase"
                ? lang === "ar"
                  ? "متصل بـ Supabase (حفظ دائم للجميع)"
                  : "Connected to Supabase (Live Sync)"
                : lang === "ar"
                ? "وضع محلي (SQLite)"
                : "Local SQLite Mode"}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {lang === "ar"
              ? "لوحة التحكم الشاملة وإدارة الموقع"
              : "Full-Stack Portfolio Control Center"}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {lang === "ar"
              ? "تحكّم كامل في اسمك، صورتك، نصوصك، أرقام التواصل، روابط المنصات، المشاريع، المهارات، والرسائل."
              : "Manage your identity, photo, bio, phone numbers, social accounts, projects, skills, and messages."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {toast && (
            <div className="inline-flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs sm:text-sm font-bold text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{toast}</span>
            </div>
          )}

          <button
            type="button"
            disabled={saving}
            onClick={handleClearAllData}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-red-500/25 bg-red-500/10 px-4 py-2.5 text-xs font-bold text-red-600 transition hover:bg-red-500/20 dark:text-red-300"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>
              {lang === "ar" ? "مسح كل البيانات السابقة" : "Clear All Data"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{lang === "ar" ? "خروج" : "Logout"}</span>
          </button>
        </div>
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
          {/* Profile Photo Uploader & Preview */}
          <div className="flex flex-col sm:flex-row items-center gap-5 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5 dark:border-white/[0.08] dark:bg-white/[0.03]">
            <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-slate-300 dark:border-white/20 bg-slate-900 shrink-0 shadow-lg">
              <img
                src={resolveAvatarUrl(profileForm.avatar_url)}
                alt={profileForm.name_ar}
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="flex-1 w-full space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {lang === "ar" ? "الصورة الشخصية للموقع" : "Portfolio Profile Photo"}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {lang === "ar"
                      ? "تتحدث فوراً في الشريط العلوي، الصفحة الرئيسية، وصفحة من أنا."
                      : "Updates instantly in Navbar, Hero, and About Me."}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setProfileForm({
                        ...profileForm,
                        avatar_url: "/images/S22225.jpg",
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
                  >
                    <span>{lang === "ar" ? "الصورة الأصلية (HD)" : "Use Original HD"}</span>
                  </button>

                  <label className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 shadow-sm transition hover:bg-slate-100 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15">
                    <Camera className="h-3.5 w-3.5" />
                    <span>{lang === "ar" ? "رفع صورة من جهازك" : "Upload Photo"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <input
                type="text"
                dir="ltr"
                value={profileForm.avatar_url || ""}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, avatar_url: e.target.value })
                }
                placeholder="/images/S22225.jpg"
                className={inputClass}
              />
            </div>
          </div>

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

          {/* Editable Bilingual Texts: Homepage Intro vs About Me Page */}
          <div className="space-y-6 pt-4 border-t border-slate-200/70 dark:border-white/[0.08]">
            {/* Homepage Texts */}
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5 space-y-4 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {lang === "ar"
                    ? "النص التعريفي في الصفحة الرئيسية (بالعربي والإنجليزي)"
                    : "Homepage Intro Texts (Arabic & English)"}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {lang === "ar"
                    ? "يظهر في الواجهة الرئيسية للموقع حسب اللغة المختارة."
                    : "Displayed in the hero section of the homepage."}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    {lang === "ar" ? "العنوان الرئيسي في الصفحة الرئيسية (عربي)" : "Homepage Headline (Arabic)"}
                  </label>
                  <textarea
                    rows={2}
                    value={profileForm.headline_ar || ""}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, headline_ar: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    {lang === "ar" ? "العنوان الرئيسي في الصفحة الرئيسية (إنجليزي)" : "Homepage Headline (English)"}
                  </label>
                  <textarea
                    rows={2}
                    dir="ltr"
                    value={profileForm.headline_en || ""}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, headline_en: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    {lang === "ar" ? "النص التعريفي في الصفحة الرئيسية (عربي)" : "Homepage Intro Text (Arabic)"}
                  </label>
                  <textarea
                    rows={4}
                    value={profileForm.bio_p1_ar || ""}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, bio_p1_ar: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    {lang === "ar" ? "النص التعريفي في الصفحة الرئيسية (إنجليزي)" : "Homepage Intro Text (English)"}
                  </label>
                  <textarea
                    rows={4}
                    dir="ltr"
                    value={profileForm.bio_p1_en || ""}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, bio_p1_en: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* About Me (Who Am I) Page Texts */}
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5 space-y-4 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {lang === "ar"
                    ? "النص التعريفي في صفحة «من أنا» (بالعربي والإنجليزي)"
                    : "About Me Page Text (Arabic & English)"}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {lang === "ar"
                    ? "يظهر داخل صفحة من أنا بشكل مستقل (يدعم تعدد الأسطر والفقرات)."
                    : "Displayed independently on the Who Am I page (supports multiple lines)."}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    {lang === "ar" ? "النص في صفحة من أنا (عربي)" : "Who Am I Text (Arabic)"}
                  </label>
                  <textarea
                    rows={5}
                    value={profileForm.bio_p2_ar || ""}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, bio_p2_ar: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    {lang === "ar" ? "النص في صفحة من أنا (إنجليزي)" : "Who Am I Text (English)"}
                  </label>
                  <textarea
                    rows={5}
                    dir="ltr"
                    value={profileForm.bio_p2_en || ""}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, bio_p2_en: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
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
                placeholder="+..."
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
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-theme-accent" />
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {lang === "ar"
                    ? "روابط حساباتك الأساسية (اختياري):"
                    : "Primary Social URLs (Optional):"}
                </span>
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={handleClearStandardSocials}
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/25 bg-red-500/10 px-3 py-1.5 text-[11px] font-bold text-red-600 hover:bg-red-500/20 dark:text-red-300"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>
                  {lang === "ar" ? "حذف الروابط القديمة/الوهمية" : "Clear Legacy Links"}
                </span>
              </button>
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

            {/* Add Side Dock & Custom Social Platforms with Google Icon URL */}
            <div className="mt-6 pt-5 border-t border-slate-200/70 dark:border-white/[0.08] space-y-4">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {lang === "ar"
                    ? "إدارة حسابات التواصل في القائمة الجانبية وأيقوناتها (من رابط صورة قوقل أو أيقونة جاهزة)"
                    : "Floating Side Social Accounts & Custom Platform Icons (Google Image URL or Preset)"}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {lang === "ar"
                    ? "أضف اسم الحساب ورابطه، ويمكنك لصق رابط صورة الأيقونة من قوقل مباشرة (اختياري) وسيتم حفظها وظهورها في القائمة الجانبية العائمة والصفحة الرئيسية والفوتر."
                    : "Add an account URL and optionally paste any image URL from Google/web for its icon; appears immediately in the side radial dock, Hero, and Footer."}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
                <select
                  value={newSocial.platform}
                  onChange={(e) =>
                    setNewSocial({ ...newSocial, platform: e.target.value })
                  }
                  className={`${inputClass} sm:col-span-3`}
                >
                  <option value="x">X / Twitter</option>
                  <option value="youtube">YouTube</option>
                  <option value="tiktok">TikTok</option>
                  <option value="snapchat">Snapchat</option>
                  <option value="instagram">Instagram</option>
                  <option value="facebook">Facebook</option>
                  <option value="whatsapp">WhatsApp</option>
                  <option value="telegram">Telegram</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="github">GitHub</option>
                  <option value="email">Email</option>
                  <option value="website">موقع إلكتروني / Website</option>
                </select>

                <input
                  type="text"
                  placeholder={lang === "ar" ? "اسم المنصة / الحساب" : "Platform Label"}
                  value={newSocial.label}
                  onChange={(e) =>
                    setNewSocial({ ...newSocial, label: e.target.value })
                  }
                  className={`${inputClass} sm:col-span-3`}
                />

                <input
                  type="text"
                  dir="ltr"
                  placeholder={lang === "ar" ? "رابط الحساب أو اسم المستخدم (مثال: eng_ali1 أو https://...)" : "URL or username (e.g. eng_ali1 or https://...)"}
                  value={newSocial.url}
                  onChange={(e) =>
                    setNewSocial({ ...newSocial, url: e.target.value })
                  }
                  className={`${inputClass} sm:col-span-4`}
                />

                <button
                  type="button"
                  disabled={saving}
                  onClick={handleAddCustomSocial}
                  className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 rounded-2xl bg-slate-900 px-4 py-3 text-xs font-bold text-white transition hover:bg-slate-800 disabled:opacity-50 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                >
                  <Plus className="h-4 w-4" />
                  <span>{lang === "ar" ? "إضافة وحفظ" : "Add & Save"}</span>
                </button>

                <div className="sm:col-span-12 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 dark:border-white/15 dark:bg-white/10 dark:text-white shrink-0">
                    <SocialPlatformIcon
                      platform={newSocial.platform}
                      iconUrl={newSocial.iconUrl}
                      alt={newSocial.label || newSocial.platform}
                      className={newSocial.iconUrl.trim() ? "h-5 w-5" : "h-4 w-4"}
                    />
                  </div>
                  <input
                    type="text"
                    dir="ltr"
                    placeholder={
                      lang === "ar"
                        ? "رابط صورة أيقونة المنصة من قوقل أو الإنترنت (اختياري): https://..."
                        : "Optional Platform Icon Image URL from Google/Web: https://..."
                    }
                    value={newSocial.iconUrl}
                    onChange={(e) =>
                      setNewSocial({ ...newSocial, iconUrl: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              {customSocials.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {customSocials.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 dark:border-white/[0.08] dark:bg-white/[0.03]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-white shrink-0">
                            <SocialPlatformIcon
                              platform={item.platform}
                              iconUrl={item.iconUrl}
                              alt={item.label}
                              className={item.iconUrl ? "h-5 w-5" : "h-4 w-4"}
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                              {item.label}
                            </p>
                            <p dir="ltr" className="text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                              {item.url}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => handleRemoveCustomSocial(item.id)}
                          className="rounded-xl border border-red-500/20 bg-red-500/10 p-2 text-red-500 hover:bg-red-500/20 shrink-0"
                          title={lang === "ar" ? "حذف" : "Remove"}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <input
                        type="text"
                        dir="ltr"
                        placeholder={
                          lang === "ar"
                            ? "رابط صورة الأيقونة من قوقل (اضغط حفظ بالأسفل بعد التعديل)"
                            : "Icon image URL from Google (click Save below after editing)"
                        }
                        value={item.iconUrl || ""}
                        onChange={(e) =>
                          handleUpdateCustomSocialIcon(item.id, e.target.value)
                        }
                        className="w-full rounded-xl border border-slate-200/80 bg-white/80 px-3 py-1.5 text-[11px] font-mono text-slate-700 outline-none focus:border-slate-400 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-200"
                      />
                    </div>
                  ))}
                </div>
              )}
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

            {/* Multi-Category Selection (Link project to one or multiple filter tabs) */}
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-3 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-extrabold text-slate-800 dark:text-white">
                  {lang === "ar"
                    ? "ربط المشروع بالتصنيفات (يمكنك اختيار أكثر من مكان في الفلترة):"
                    : "Project Categories (Select one or multiple filters):"}
                </label>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {selectedProjectCats.join(" • ")}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {PROJECT_FILTER_CATEGORIES.filter((c) => c !== "ALL").map((cat) => {
                  const active = selectedProjectCats.includes(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => toggleProjectCategory(cat)}
                      className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                        active
                          ? "bg-slate-900 text-white shadow-sm dark:bg-white dark:text-slate-950"
                          : "border border-slate-200/90 bg-white/80 text-slate-700 hover:bg-slate-100 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-300"
                      }`}
                    >
                      {CATEGORY_LABELS[cat][lang]}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() =>
                    toggleProjectCategory("Company Profiles & Graphic Design")
                  }
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                    selectedProjectCats.includes("Company Profiles & Graphic Design")
                      ? "bg-amber-600 text-white shadow-sm"
                      : "border border-amber-500/30 bg-amber-500/10 text-amber-700 hover:bg-amber-500/20 dark:text-amber-300"
                  }`}
                >
                  Company Profiles &amp; Graphic Design
                </button>
              </div>
            </div>

            {/* Multi-Image Project Gallery Uploader & URL Adder */}
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 space-y-3 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <div>
                <h3 className="text-xs font-extrabold text-slate-800 dark:text-white">
                  {lang === "ar"
                    ? "صور المشروع (أضف أكثر من صورة لتتقلب تلقائياً أمام العميل):"
                    : "Project Gallery Images (Multiple photos auto-rotate in showcase):"}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {lang === "ar"
                    ? "يمكنك تحديد عدة صور معاً من جهازك أو إضافة روابط صور متعددة واحدة تلو الأخرى."
                    : "Select multiple files from your device or add multiple image URLs."}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <label className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-xs font-bold text-slate-800 shadow-sm transition hover:bg-slate-100 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15 shrink-0">
                  <Camera className="h-4 w-4" />
                  <span>
                    {lang === "ar" ? "رفع صورة أو عدة صور" : "Upload 1+ Photos"}
                  </span>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleProjectImageUpload}
                    className="hidden"
                  />
                </label>

                <input
                  type="text"
                  dir="ltr"
                  placeholder={
                    lang === "ar"
                      ? "أو الصق رابط صورة (https://...) ثم اضغط إضافة صورة"
                      : "Or paste image URL (https://...) and click Add Image"
                  }
                  value={newProjImageInput}
                  onChange={(e) => setNewProjImageInput(e.target.value)}
                  className={inputClass}
                />

                <button
                  type="button"
                  onClick={handleAddProjectImageUrl}
                  className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-slate-900 px-4 py-3 text-xs font-bold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200 shrink-0"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{lang === "ar" ? "إضافة صورة" : "Add Image"}</span>
                </button>
              </div>

              {newProjGallery.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {newProjGallery.map((src, idx) => (
                    <div
                      key={`${idx}-${src.slice(0, 24)}`}
                      className="relative group overflow-hidden rounded-xl border border-slate-200 bg-slate-900 dark:border-white/15"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={src}
                          alt={`Project preview ${idx + 1}`}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-1 bg-black/75 px-2 py-1.5 text-[10px] text-white">
                        {idx === 0 ? (
                          <span className="font-bold text-emerald-300">
                            {lang === "ar" ? "رئيسية" : "Main"}
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleMakeMainProjectImage(idx)}
                            className="underline text-slate-200 hover:text-white"
                          >
                            {lang === "ar" ? "تعيين رئيسية" : "Set Main"}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleRemoveProjectImage(idx)}
                          className="text-red-300 hover:text-red-200 font-bold"
                        >
                          {lang === "ar" ? "حذف" : "Remove"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                dir="ltr"
                placeholder="Tags (comma-separated, e.g. Next.js, Node.js)"
                value={newProj.tags}
                onChange={(e) => setNewProj({ ...newProj, tags: e.target.value })}
                className={inputClass}
              />
              <input
                type="text"
                dir="ltr"
                placeholder={lang === "ar" ? "سنة التنفيذ (مثال: 2026)" : "Year (e.g. 2026)"}
                value={newProj.year}
                onChange={(e) => setNewProj({ ...newProj, year: e.target.value })}
                className={inputClass}
              />
              <input
                type="text"
                dir="ltr"
                placeholder="Live Demo URL (optional)"
                value={newProj.live_url}
                onChange={(e) => setNewProj({ ...newProj, live_url: e.target.value })}
                className={inputClass}
              />
              <input
                type="text"
                dir="ltr"
                placeholder="GitHub Repo URL (optional)"
                value={newProj.github_url}
                onChange={(e) => setNewProj({ ...newProj, github_url: e.target.value })}
                className={inputClass}
              />
              <input
                type="text"
                dir="ltr"
                placeholder="LinkedIn Post / Case URL (optional)"
                value={newProj.linkedin_url}
                onChange={(e) => setNewProj({ ...newProj, linkedin_url: e.target.value })}
                className={inputClass}
              />
              <input
                type="text"
                dir="ltr"
                placeholder="Figma Design URL (optional)"
                value={newProj.figma_url}
                onChange={(e) => setNewProj({ ...newProj, figma_url: e.target.value })}
                className={inputClass}
              />
              <input
                type="text"
                dir="ltr"
                placeholder="Documentation URL (optional)"
                value={newProj.docs_url}
                onChange={(e) => setNewProj({ ...newProj, docs_url: e.target.value })}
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
                    {parseProjectGallery(pr.image_url).length > 1
                      ? ` • ${parseProjectGallery(pr.image_url).length} ${
                          lang === "ar" ? "صور" : "photos"
                        }`
                      : ""}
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
            className="cinema-card p-6 sm:p-8 space-y-5"
          >
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {lang === "ar" ? "إضافة مهارة أو تقنية جديدة" : "Add New Skill"}
            </h2>

            {/* Arabic Name + English Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {lang === "ar" ? "اسم المهارة (عربي) *" : "Skill Name (Arabic) *"}
                </label>
                <input
                  type="text"
                  required
                  placeholder={lang === "ar" ? "مثال: فلاتر / بايثون / تصميم UI" : "Arabic Name"}
                  value={newSkill.name_ar}
                  onChange={(e) => setNewSkill({ ...newSkill, name_ar: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {lang === "ar" ? "اسم المهارة (إنجليزي) *" : "Skill Name (English) *"}
                </label>
                <input
                  type="text"
                  required
                  dir="ltr"
                  placeholder="e.g. Flutter / Python / Figma"
                  value={newSkill.name_en}
                  onChange={(e) => setNewSkill({ ...newSkill, name_en: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Category + Level + Built-in Icon Picker / Custom Upload */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {lang === "ar" ? "التصنيف" : "Category"}
                </label>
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
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {lang === "ar" ? "نسبة الإتقان (%)" : "Mastery Level (%)"}
                </label>
                <input
                  type="number"
                  min={40}
                  max={100}
                  value={newSkill.level}
                  onChange={(e) =>
                    setNewSkill({ ...newSkill, level: Number(e.target.value) })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {lang === "ar" ? "أيقونة المهارة" : "Skill Icon"}
                </label>
                <select
                  value={newSkill.icon.startsWith("data:") || newSkill.icon.startsWith("http") ? "custom" : newSkill.icon}
                  onChange={(e) => {
                    if (e.target.value !== "custom") {
                      setNewSkill({ ...newSkill, icon: e.target.value });
                    }
                  }}
                  className={inputClass}
                >
                  <option value="flutter">Flutter (فلاتر)</option>
                  <option value="python">Python (بايثون)</option>
                  <option value="react">React</option>
                  <option value="next">Next.js</option>
                  <option value="typescript">TypeScript</option>
                  <option value="tailwind">Tailwind CSS</option>
                  <option value="node">Node.js</option>
                  <option value="nestjs">NestJS / Express</option>
                  <option value="postgresql">PostgreSQL</option>
                  <option value="prisma">Prisma ORM</option>
                  <option value="redis">Redis</option>
                  <option value="docker">Docker & Cloud</option>
                  <option value="git">Git & CI/CD</option>
                  <option value="figma">Figma / UI Design</option>
                  <option value="firebase">Firebase / Supabase</option>
                  <option value="custom">صورة أيقونة مخصصة (مرفوعة)</option>
                </select>
              </div>
            </div>

            {/* Live Icon Preview + Upload Custom Icon Image */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-white/[0.08] dark:bg-white/[0.03]">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-theme-accent shadow-sm dark:border-white/15 dark:bg-white/10">
                  {getTechBrandProfile(
                    encodeSkillMeta({
                      nameAr: newSkill.name_ar || "Skill",
                      nameEn: newSkill.name_en || "Skill",
                      icon: newSkill.icon,
                    }),
                    newSkill.category
                  ).renderLogo("h-6 w-6")}
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    {lang === "ar" ? "معاينة أيقونة المهارة" : "Icon Preview"}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {lang === "ar"
                      ? "يمكنك اختيار أيقونة جاهزة من القائمة أو رفع صورة أيقونة من جهازك."
                      : "Pick a built-in icon above or upload a custom icon image."}
                  </p>
                </div>
              </div>

              <label className="cursor-pointer inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-800 shadow-sm transition hover:bg-slate-100 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:bg-white/15">
                <Camera className="h-3.5 w-3.5" />
                <span>{lang === "ar" ? "رفع أيقونة من جهازك" : "Upload Icon"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleSkillIconUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* Description Arabic + English */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {lang === "ar" ? "نص عن المهارة (عربي) *" : "Description (Arabic) *"}
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder={lang === "ar" ? "اكتب نبذة مختصرة عن خبرتك بهذه المهارة..." : "Describe your experience..."}
                  value={newSkill.description_ar}
                  onChange={(e) =>
                    setNewSkill({ ...newSkill, description_ar: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {lang === "ar" ? "نص عن المهارة (إنجليزي)" : "Description (English)"}
                </label>
                <textarea
                  rows={2}
                  dir="ltr"
                  placeholder="Short description in English (optional)"
                  value={newSkill.description_en}
                  onChange={(e) =>
                    setNewSkill({ ...newSkill, description_en: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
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
            {(data?.skills || []).map((sk) => {
              const brand = getTechBrandProfile(sk.name, sk.category);
              return (
                <div
                  key={sk.id}
                  className="cinema-card p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-theme-accent dark:border-white/10 dark:bg-white/5">
                      {brand.renderLogo("h-5 w-5")}
                    </div>
                    <div className="min-w-0">
                      <span className="font-mono text-xs text-slate-400">
                        {sk.category} • {sk.level}%
                      </span>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white truncate">
                        {getSkillDisplayName(sk.name, lang)}
                      </h4>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteSkill(sk.id)}
                    className="rounded-xl border border-red-500/20 bg-red-500/10 p-2.5 text-red-500 hover:bg-red-500/20 shrink-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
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
