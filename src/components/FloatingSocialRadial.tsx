"use client";

import React, { useState, useEffect, useRef } from "react";
import { useApp } from "@/context/AppContext";
import { getAllSocialLinks } from "@/lib/media";
import { SocialPlatformIcon } from "@/components/SocialPlatformIcon";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

function HubNodesIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="3.1" />
      <circle cx="18.2" cy="7.2" r="2.1" />
      <circle cx="18.5" cy="16.8" r="1.9" />
      <circle cx="5.5" cy="13.2" r="2.2" />
      <circle cx="9.6" cy="5.5" r="1.5" />
      <circle cx="11.2" cy="18.8" r="1.4" />
      <path
        d="M12 12L18.2 7.2M12 12L18.5 16.8M12 12L5.5 13.2M12 12L9.6 5.5M12 12L11.2 18.8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FloatingSocialRadial() {
  const { data, lang } = useApp();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const socials = getAllSocialLinks(data?.profile).slice(0, 8);

  // Auto-open smoothly when the site first opens
  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  if (socials.length === 0) return null;

  const count = socials.length;
  const radius = count >= 6 ? 78 : 68;
  const startDeg = 98;
  const endDeg = 262;

  return (
    <div
      ref={containerRef}
      dir="ltr"
      className="fixed right-0 top-1/2 -translate-y-1/2 z-[90] flex items-center justify-end pointer-events-none"
    >
      {/* Radial Arc Social Buttons */}
      <div className="relative pointer-events-auto">
        <AnimatePresence>
          {open &&
            socials.map((item, idx) => {
              const deg =
                count === 1
                  ? 180
                  : startDeg + ((endDeg - startDeg) * idx) / (count - 1);
              const rad = (deg * Math.PI) / 180;
              const x = Math.cos(rad) * radius;
              const y = -Math.sin(rad) * radius;

              return (
                <motion.a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  initial={{ x: 0, y: 0, scale: 0.25, opacity: 0 }}
                  animate={{ x, y, scale: 1, opacity: 1 }}
                  exit={{ x: 0, y: 0, scale: 0.25, opacity: 0 }}
                  transition={{
                    duration: 0.72,
                    ease: [0.22, 1, 0.36, 1],
                    delay: idx * 0.095,
                  }}
                  whileHover={{ scale: 1.14 }}
                  whileTap={{ scale: 0.94 }}
                  className="group absolute right-1.5 top-1/2 -mt-5 flex h-10 w-10 items-center justify-center rounded-full border border-slate-300/80 bg-slate-900/95 text-white shadow-[0_10px_28px_-6px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-colors hover:bg-slate-800 dark:border-white/20 dark:bg-slate-100/95 dark:text-slate-950 dark:hover:bg-white"
                >
                  <SocialPlatformIcon
                    platform={item.platform}
                    iconUrl={item.iconUrl}
                    alt={item.label}
                    className={item.iconUrl ? "h-5 w-5" : "h-4 w-4"}
                  />
                  <span className="pointer-events-none absolute right-12 whitespace-nowrap rounded-lg border border-slate-200/80 bg-white/95 px-2.5 py-1 text-[11px] font-bold text-slate-900 opacity-0 shadow-lg transition-opacity group-hover:opacity-100 dark:border-white/15 dark:bg-[#0d1324]/95 dark:text-white">
                    {item.label}
                  </span>
                </motion.a>
              );
            })}
        </AnimatePresence>

        {/* Sticky Side Half-Pill Trigger Button */}
        <motion.button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={lang === "ar" ? "روابط التواصل السريع" : "Quick Social Links"}
          title={lang === "ar" ? "روابط التواصل السريع" : "Quick Social Links"}
          whileTap={{ scale: 0.95 }}
          className="relative z-10 flex h-12 w-12 items-center justify-center rounded-l-full border border-r-0 border-slate-300/80 bg-slate-900/95 text-white shadow-[0_12px_32px_-6px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all hover:w-14 hover:bg-slate-800 dark:border-white/20 dark:bg-gradient-to-br dark:from-slate-100 dark:to-slate-300 dark:text-slate-950 dark:shadow-[0_12px_32px_-6px_rgba(0,0,0,0.8)]"
        >
          <motion.span
            animate={{ rotate: open ? 90 : 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="flex items-center justify-center"
          >
            {open ? (
              <X className="h-5 w-5" />
            ) : (
              <HubNodesIcon className="h-5 w-5" />
            )}
          </motion.span>
        </motion.button>
      </div>
    </div>
  );
}
