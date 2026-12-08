"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { getAllSocialLinks } from "@/lib/media";
import { SocialPlatformIcon } from "@/components/SocialPlatformIcon";

export function Footer() {
  const { lang, data } = useApp();
  const p = data?.profile;

  const profileName = p
    ? lang === "ar"
      ? p.name_ar
      : p.name_en
    : "";

  const socials = getAllSocialLinks(p);

  return (
    <footer className="mt-10 sm:mt-12 pb-20 md:pb-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
      <div className="cinema-card p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          {profileName && (
            <>
              <span className="font-bold text-slate-900 dark:text-white">
                {profileName}
              </span>
              <span>•</span>
            </>
          )}
          <span>
            {lang === "ar"
              ? `جميع الحقوق محفوظة © ${new Date().getFullYear()}`
              : `All rights reserved © ${new Date().getFullYear()}`}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {socials.map((s) => (
            <a
              key={s.id}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              title={s.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-700 transition hover:-translate-y-0.5 hover:text-slate-950 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/[0.12]"
            >
              <SocialPlatformIcon
                platform={s.platform}
                iconUrl={s.iconUrl}
                alt={s.label}
                className={s.iconUrl ? "h-5 w-5" : "h-4 w-4"}
              />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">
          <Link href="/projects" className="hover:text-slate-950 dark:hover:text-white">
            {lang === "ar" ? "الأعمال" : "Projects"}
          </Link>
          <Link href="/contact" className="hover:text-slate-950 dark:hover:text-white">
            {lang === "ar" ? "تواصل معي" : "Contact"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
