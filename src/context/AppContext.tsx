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
    const savedTheme = (localStorage.getItem("luxury_portfolio_theme") as ThemeMode) || "dark";
    const savedLang = (localStorage.getItem("luxury_portfolio_lang") as Language) || "ar";
    const fixedAccent: AccentTheme = "titanium";
    setThemeState(savedTheme);
    setLangState(savedLang);
    setAccentState(fixedAccent);
    applyThemeAndDirection(savedTheme, savedLang, fixedAccent);
  }, [applyThemeAndDirection]);

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
    localStorage.setItem("luxury_portfolio_theme", newTheme);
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

  const refreshData = useCallback(async () => {
    try {
      const res = await fetch("/api/portfolio", { cache: "no-store" });
      if (res.ok) {
        const json = await res.json();
        setData(json);
        try {
          localStorage.setItem("portfolio_live_cache_v1", JSON.stringify(json));
        } catch {
          // Ignore quota errors
        }
        setLoading(false);
        return;
      }
    } catch {
      // Static hosting fallback below
    }

    try {
      const cached = localStorage.getItem("portfolio_live_cache_v1");
      if (cached) {
        setData(JSON.parse(cached));
      } else {
        setData(FALLBACK_PORTFOLIO_DATA);
      }
    } catch {
      setData(FALLBACK_PORTFOLIO_DATA);
    } finally {
      setLoading(false);
    }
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
