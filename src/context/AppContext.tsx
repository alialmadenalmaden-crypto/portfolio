"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { ProfileData, SkillItem, ProjectItem, ExperienceItem } from "@/lib/db";
import { FALLBACK_PORTFOLIO_DATA } from "@/lib/staticFallback";

export type Language = "ar" | "en";
export type ThemeMode = "light" | "dark";
export type AccentTheme = "indigo" | "emerald" | "titanium";

interface PortfolioBundle {
  profile: ProfileData;
  skills: SkillItem[];
  projects: ProjectItem[];
  experiences: ExperienceItem[];
}

interface AppContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  accent: AccentTheme;
  setAccent: (accent: AccentTheme) => void;
  data: PortfolioBundle | null;
  loading: boolean;
  refreshData: () => Promise<void>;
  activeCaseStudy: ProjectItem | null;
  setActiveCaseStudy: (proj: ProjectItem | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("ar");
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [accent, setAccentState] = useState<AccentTheme>("titanium");
  const [data, setData] = useState<PortfolioBundle | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(null);

  const applyThemeAndDirection = useCallback(
    (currentTheme: ThemeMode, currentLang: Language, currentAccent: AccentTheme) => {
      if (typeof document === "undefined") return;
      const root = document.documentElement;
      if (currentTheme === "dark") {
        root.classList.add("dark");
        root.classList.remove("light");
      } else {
        root.classList.add("light");
        root.classList.remove("dark");
      }
      root.setAttribute("dir", currentLang === "ar" ? "rtl" : "ltr");
      root.setAttribute("lang", currentLang);
      root.setAttribute("data-accent", currentAccent);
    },
    []
  );

  useEffect(() => {
    // Clear legacy permanent theme override so every fresh visit follows device system theme automatically
    try {
      localStorage.removeItem("luxury_portfolio_theme");
    } catch {
      // Ignore storage errors
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const getSystemTheme = (): ThemeMode =>
      mediaQuery.matches ? "dark" : "light";

    let sessionOverride: ThemeMode | null = null;
    try {
      const raw = sessionStorage.getItem("luxury_portfolio_theme_override");
      if (raw === "light" || raw === "dark") {
        sessionOverride = raw;
      }
    } catch {
      // Ignore storage errors
    }

    const initialTheme: ThemeMode = sessionOverride || getSystemTheme();
    const savedLang = (localStorage.getItem("luxury_portfolio_lang") as Language) || "ar";
    const fixedAccent: AccentTheme = "titanium";

    setThemeState(initialTheme);
    setLangState(savedLang);
    setAccentState(fixedAccent);
    applyThemeAndDirection(initialTheme, savedLang, fixedAccent);

    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      try {
        sessionStorage.removeItem("luxury_portfolio_theme_override");
      } catch {
        // Ignore storage errors
      }
      const nextTheme: ThemeMode = e.matches ? "dark" : "light";
      const currentLang =
        (localStorage.getItem("luxury_portfolio_lang") as Language) || "ar";
      setThemeState(nextTheme);
      applyThemeAndDirection(nextTheme, currentLang, fixedAccent);
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);
    return () => {
      mediaQuery.removeEventListener("change", handleSystemThemeChange);
    };
  }, [applyThemeAndDirection]);

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
    try {
      sessionStorage.setItem("luxury_portfolio_theme_override", newTheme);
    } catch {
      // Ignore storage errors
    }
    applyThemeAndDirection(newTheme, lang, accent);
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem("luxury_portfolio_lang", newLang);
    applyThemeAndDirection(theme, newLang, accent);
  };

  const toggleLang = () => {
    setLang(lang === "ar" ? "en" : "ar");
  };

  const setAccent = (newAccent: AccentTheme) => {
    setAccentState(newAccent);
    localStorage.setItem("luxury_portfolio_accent", newAccent);
    applyThemeAndDirection(theme, lang, newAccent);
  };

  useEffect(() => {
    // Clear any legacy local caches from older static builds
    try {
      localStorage.removeItem("luxury_portfolio_local_data");
      localStorage.removeItem("portfolio_live_cache_v1");
    } catch {
      // Ignore storage errors
    }
  }, []);

  const refreshData = useCallback(async () => {
    try {
      const res = await fetch("/api/portfolio", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        setData(json);
        setLoading(false);
        return;
      }
    } catch {
      // Fallback below if API unavailable
    }

    setData(FALLBACK_PORTFOLIO_DATA);
    setLoading(false);
  }, []);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  useEffect(() => {
    if (typeof document !== "undefined" && data?.profile) {
      const p = data.profile;
      const n = lang === "ar" ? p.name_ar : p.name_en;
      const t = lang === "ar" ? p.title_ar : p.title_en;
      document.title = `${n} | ${t}`;
    }
  }, [data, lang]);

  // Global Keyboard Shortcut: Escape to close active case study modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveCaseStudy(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        theme,
        setTheme,
        toggleTheme,
        accent,
        setAccent,
        data,
        loading,
        refreshData,
        activeCaseStudy,
        setActiveCaseStudy,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used within AppProvider");
  }
  return ctx;
}
