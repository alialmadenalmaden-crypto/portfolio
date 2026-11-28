"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { Github, Linkedin, Send, MessageCircle, ArrowUpRight } from "lucide-react";

export function Footer() {
  const { lang, data } = useApp();
  const p = data?.profile;

  const profileName = p
    ? lang === "ar"
      ? p.name_ar
      : p.name_en
    : lang === "ar"
    ? "علي المنصور"
    : "Ali Al-Mansour";

  const socials = [
    { label: "GitHub", href: p?.github_url || "https://github.com", icon: Github },
    { label: "LinkedIn", href: p?.linkedin_url || "https://linkedin.com", icon: Linkedin },
    { label: "WhatsApp", href: p?.whatsapp_url || "https://wa.me", icon: MessageCircle },
    { label: "Telegram", href: p?.telegram_url || "https://t.me", icon: Send },
  ];

  return (
    <footer className="mt-24 pb-24 md:pb-12 mx-auto w-full max-w-6xl px-4 sm:px-6">
      <div className="cinema-card p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          <span className="font-bold text-slate-900 dark:text-white">
            {profileName}
          </span>
          <span>•</span>
          <span>
            {lang === "ar"
              ? `جميع الحقوق محفوظة © ${new Date().getFullYear()}`
              : `All rights reserved © ${new Date().getFullYear()}`}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {socials.map((s) => {
            const Icon = s.icon;
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-700 transition hover:-translate-y-0.5 hover:text-slate-950 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-200 dark:hover:bg-white/[0.12]"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">
          <Link href="/projects" className="hover:text-slate-950 dark:hover:text-white">
            {lang === "ar" ? "الأعمال" : "Projects"}
          </Link>
          <Link href="/contact" className="hover:text-slate-950 dark:hover:text-white">
            {lang === "ar" ? "تواصل معي" : "Contact"}
          </Link>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1 hover:text-slate-950 dark:hover:text-white"
          >
            <span>{lang === "ar" ? "لوحة التحكم" : "Dashboard"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
