"use client";

import React, { useEffect, useState } from "react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Eye } from "lucide-react";

const COUNTER_NAMESPACE = "ali-almaden-portfolio-v1";
const COUNTER_KEY = "site-visits";
const SESSION_KEY = "ali_portfolio_visit_counted_v1";
const LOCAL_CACHE_KEY = "ali_portfolio_last_visitor_count";

export function VisitorCounterCard({ lang }: { lang: "ar" | "en" }) {
  const [visitors, setVisitors] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    async function syncVisitors() {
      const alreadyCounted = sessionStorage.getItem(SESSION_KEY) === "1";
      const endpoint = alreadyCounted
        ? `https://api.counterapi.dev/v1/${COUNTER_NAMESPACE}/${COUNTER_KEY}`
        : `https://api.counterapi.dev/v1/${COUNTER_NAMESPACE}/${COUNTER_KEY}/up`;

      try {
        const res = await fetch(endpoint, { cache: "no-store" });
        if (res.ok) {
          const json = await res.json();
          const count = typeof json?.count === "number" ? json.count : null;
          if (count !== null && active) {
            setVisitors(count);
            localStorage.setItem(LOCAL_CACHE_KEY, String(count));
            if (!alreadyCounted) {
              sessionStorage.setItem(SESSION_KEY, "1");
            }
            return;
          }
        }
      } catch {
        // Fallback below if offline or blocked
      }

      if (active) {
        const cached = Number(localStorage.getItem(LOCAL_CACHE_KEY) || "0");
        const nextVal = alreadyCounted ? Math.max(1, cached) : Math.max(1, cached + 1);
        localStorage.setItem(LOCAL_CACHE_KEY, String(nextVal));
        if (!alreadyCounted) {
          sessionStorage.setItem(SESSION_KEY, "1");
        }
        setVisitors(nextVal);
      }
    }

    syncVisitors();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="cinema-card cinema-card-hover col-span-2 md:col-span-1 p-5 sm:p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
      <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-slate-100/80 px-2.5 py-0.5 text-[10px] font-bold text-slate-600 dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-slate-300 mb-2">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
        <Eye className="h-3 w-3 text-theme-accent" />
        <span>{lang === "ar" ? "مباشر" : "LIVE"}</span>
      </div>

      <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tabular-nums">
        {visitors !== null ? (
          <AnimatedCounter value={visitors} />
        ) : (
          <span className="inline-block h-8 w-14 rounded-lg bg-slate-200/70 dark:bg-white/10 animate-pulse" />
        )}
      </div>

      <p className="mt-1.5 text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
        {lang === "ar" ? "زوار الموقع" : "Site Visitors"}
      </p>
    </div>
  );
}
