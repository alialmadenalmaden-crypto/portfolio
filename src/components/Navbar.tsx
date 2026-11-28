"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp, AccentTheme } from "@/context/AppContext";
import { motion } from "framer-motion";
import {
  Moon,
  Sun,
  Home,
  User,
  Cpu,
  FolderKanban,
  Mail,
  SlidersHorizontal,
  Search,
} from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const {
    lang,
    toggleLang,
    theme,
    toggleTheme,
    accent,
    setAccent,
    data,
    setCommandOpen,
  } = useApp();

  const profileName = data?.profile
    ? lang === "ar"
      ? data.profile.name_ar
      : data.profile.name_en
    : lang === "ar"
    ? "علي المنصور"
    : "Ali Al-Mansour";

  const navItems = [
    { href: "/", labelAr: "الرئيسية", labelEn: "Home", icon: Home },
    { href: "/who-am-i", labelAr: "من أنا", labelEn: "About", icon: User },
    { href: "/projects", labelAr: "الأعمال", labelEn: "Projects", icon: FolderKanban },
    { href: "/skills", labelAr: "المهارات", labelEn: "Skills", icon: Cpu },
    { href: "/contact", labelAr: "تواصل", labelEn: "Contact", icon: Mail },
  ];

  const cycleAccent = () => {
    const order: AccentTheme[] = ["indigo", "emerald", "titanium"];
    const next = order[(order.indexOf(accent) + 1) % order.length];
    setAccent(next);
  };

  const accentDotColor =
    accent === "emerald"
      ? "bg-emerald-400"
      : accent === "titanium"
      ? "bg-slate-300"
      : "bg-indigo-400";

  return (
    <>
      <header className="sticky top-0 z-50 w-full px-3 sm:px-6 pt-3 sm:pt-5">
        <div className="mx-auto max-w-6xl rounded-full border border-slate-200/90 bg-white/85 backdrop-blur-2xl px-4 sm:px-6 py-2.5 sm:py-3 shadow-[0_15px_35px_-10px_rgba(15,23,42,0.06)] dark:border-white/[0.1] dark:bg-[#0b101e]/85 dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.75)] flex items-center justify-between gap-2 sm:gap-3">
          {/* Avatar + Brand Name */}
          <Link
            href="/"
            className="flex items-center gap-3 focus:outline-none group shrink-0"
          >
            <div className="relative h-9 w-9 sm:h-10 sm:w-10 overflow-hidden rounded-full border border-slate-200 dark:border-white/15 bg-slate-900 shrink-0">
              <img
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/hero-portrait.png?v=2`}
                alt={profileName}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-tight">
                {profileName}
              </span>
              <span className="text-[10px] sm:text-[11px] text-theme-accent font-medium">
                Full-Stack Architect
              </span>
            </div>
          </Link>

          {/* Center Floating Navigation Links (Desktop & Tablet >= 768px) */}
          <nav className="hidden md:flex items-center gap-1 rounded-full bg-slate-100/90 p-1.5 dark:bg-white/[0.04]">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 lg:px-4 py-1.5 text-xs lg:text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-white dark:text-slate-950"
                      : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="cinema-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-slate-900 dark:bg-white shadow-sm"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">
                    {lang === "ar" ? item.labelAr : item.labelEn}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Command Palette (Ctrl+K), Accent Switcher, Theme, Language, Admin */}
          <div className="flex items-center gap-1.5">
            {/* Command Palette Trigger */}
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              title={lang === "ar" ? "لوحة الأوامر السريعة (Ctrl + K)" : "Command Palette (Ctrl + K)"}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-3 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-950 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-300 dark:hover:bg-white/[0.1]"
            >
              <Search className="h-3.5 w-3.5 text-theme-accent" />
              <span className="hidden lg:inline font-mono text-[11px]" dir="ltr">
                ⌘K
              </span>
            </button>

            {/* Live Accent Color Switcher Button */}
            <button
              type="button"
              onClick={cycleAccent}
              title={
                lang === "ar"
                  ? "تغيير لون إضاءة الهوية (نيلي / زمردي / تيتانيوم)"
                  : "Switch Accent Color (Indigo / Emerald / Titanium)"
              }
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 transition hover:scale-105 dark:border-white/[0.1] dark:bg-white/[0.05]"
            >
              <span className={`h-3.5 w-3.5 rounded-full ${accentDotColor} ring-2 ring-white/40`} />
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-700 transition hover:bg-slate-100 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/[0.1]"
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4 text-amber-300" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleLang}
              className="rounded-full border border-slate-200/80 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/[0.1]"
            >
              {lang === "ar" ? "EN" : "عربي"}
            </button>

            <Link
              href="/admin"
              title={lang === "ar" ? "لوحة التحكم" : "Dashboard"}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                pathname === "/admin"
                  ? "border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-950"
                  : "border-slate-200/80 bg-white/80 text-slate-600 hover:bg-slate-100 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-300"
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Dedicated Mobile Floating Bottom Navigation Bar with Page Icons */}
      <div className="md:hidden fixed bottom-3 inset-x-3 z-[100] pointer-events-none">
        <nav
          aria-label="Mobile Bottom Navigation"
          className="pointer-events-auto mx-auto max-w-md rounded-[26px] border border-slate-200/90 bg-white/95 p-1.5 shadow-[0_20px_50px_-10px_rgba(15,23,42,0.22)] backdrop-blur-2xl dark:border-white/[0.14] dark:bg-[#0b101e]/95 dark:shadow-[0_24px_60px_-10px_rgba(0,0,0,0.9)]"
        >
          <div className="grid grid-cols-5 gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative flex flex-col items-center justify-center py-2 px-1 rounded-2xl transition-all select-none"
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-bottom-dock-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-2xl bg-slate-900 shadow-md dark:bg-white"
                    />
                  )}

                  <div
                    className={`relative z-10 flex h-6 w-6 items-center justify-center transition-transform duration-200 ${
                      isActive
                        ? "text-white dark:text-slate-950 -translate-y-0.5 scale-110"
                        : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" strokeWidth={isActive ? 2.4 : 2} />
                  </div>

                  <span
                    className={`relative z-10 mt-0.5 text-[10px] font-bold tracking-tight truncate max-w-[60px] transition-colors ${
                      isActive
                        ? "text-white dark:text-slate-950"
                        : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {lang === "ar" ? item.labelAr : item.labelEn}
                  </span>

                  {isActive && (
                    <span className="relative z-10 mt-0.5 h-1 w-1 rounded-full bg-theme-accent" />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </>
  );
}
