"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { Film } from "lucide-react";

export function CinematicDirector() {
  const { lang, theme, data } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [progress, setProgress] = useState(0);

  const profileName = data?.profile
    ? lang === "ar"
      ? data.profile.name_ar
      : data.profile.name_en
    : lang === "ar"
    ? "علي المنصور"
    : "Ali Al-Mansour";

  // 1. Fast, smooth 1.4s Cinematic Opening Scene Counter
  useEffect(() => {
    const alreadySeen = sessionStorage.getItem("cinema_intro_seen");
    if (alreadySeen === "1") {
      setShowIntro(false);
      setProgress(100);
      return;
    }

    let frameId: number;
    const duration = 1350;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setShowIntro(false);
          sessionStorage.setItem("cinema_intro_seen", "1");
        }, 220);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  // 2. Global Cursor Spotlight CSS Variables (--mouse-x, --mouse-y)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // 3. Interactive HTML5 Canvas 3D Depth Particle Field (60 FPS, subtle & executive)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    let mouseX = width / 2;
    let mouseY = height / 2;
    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const binaryCount = 75;
    const particles = Array.from({ length: binaryCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 1.3 + 0.45,
      bit: Math.random() > 0.5 ? "1" : "0",
      vy: -(Math.random() * 0.28 + 0.08),
      vx: (Math.random() - 0.5) * 0.12,
      flipTimer: Math.floor(Math.random() * 240) + 80,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");

      const offsetX = (mouseX - width / 2) * 0.022;
      const offsetY = (mouseY - height / 2) * 0.022;

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx * p.z;
        p.y += p.vy * p.z;

        p.flipTimer -= 1;
        if (p.flipTimer <= 0) {
          p.bit = p.bit === "1" ? "0" : "1";
          p.flipTimer = Math.floor(Math.random() * 260) + 90;
        }

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        const drawX = p.x - offsetX * p.z;
        const drawY = p.y - offsetY * p.z;

        // Calculate proximity to mouse cursor for subtle illumination
        const dx = drawX - mouseX;
        const dy = drawY - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const proximityBoost = dist < 180 ? (1 - dist / 180) * 0.22 : 0;

        const fontSize = Math.round(11 * p.z + 3);
        ctx.font = `600 ${fontSize}px var(--font-mono), monospace`;

        const baseAlpha = (isDark ? 0.08 : 0.07) * p.z + proximityBoost;
        const accentAttr = document.documentElement.getAttribute("data-accent") || "indigo";
        const rgb =
          accentAttr === "emerald"
            ? isDark
              ? "52, 211, 153"
              : "5, 150, 105"
            : accentAttr === "titanium"
            ? isDark
              ? "203, 213, 225"
              : "71, 85, 105"
            : isDark
            ? "165, 180, 252"
            : "79, 70, 229";

        ctx.fillStyle = `rgba(${rgb}, ${Math.min(0.38, baseAlpha)})`;

        ctx.fillText(p.bit, drawX, drawY);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", onMove);
    };
  }, [theme]);

  const replayIntro = () => {
    setProgress(0);
    setShowIntro(true);
    let frameId: number;
    const duration = 1350;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setShowIntro(false), 220);
      }
    };
    frameId = requestAnimationFrame(tick);
  };

  return (
    <>
      {/* 1. Interactive Depth Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      />

      {/* 2. Dynamic Cursor Spotlight Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(550px circle at var(--mouse-x, 50%) var(--mouse-y, 30%), rgba(var(--accent-rgb), 0.12), transparent 70%)",
        }}
      />

      {/* 3. Subtle Floating "Replay Intro Scene" Button in Corner */}
      <button
        type="button"
        onClick={replayIntro}
        title={lang === "ar" ? "إعادة عرض المشهد الافتتاحي" : "Replay Cinematic Intro"}
        className="hidden md:inline-flex fixed bottom-5 left-5 z-40 items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 backdrop-blur-xl px-3.5 py-2 text-[11px] font-semibold text-slate-600 shadow-lg transition hover:scale-105 hover:text-slate-950 dark:border-white/[0.1] dark:bg-[#0b101e]/85 dark:text-slate-300 dark:hover:text-white"
      >
        <Film className="h-3.5 w-3.5 text-theme-accent" />
        <span>{lang === "ar" ? "مشهد البداية" : "Replay Intro"}</span>
      </button>

      {/* 4. Cinematic Split-Curtain Intro Preloader with Official ALI Logo */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="cinema-curtain"
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 1.04,
              filter: "blur(12px)",
              transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
            }}
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#060608] text-white px-6"
          >
            {/* Ambient Titanium Spotlight in Preloader */}
            <div className="pointer-events-none absolute h-96 w-96 rounded-full bg-slate-300/10 blur-3xl" />

            <motion.div
              initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.45 }}
              className="relative z-10 text-center space-y-5 max-w-md w-full flex flex-col items-center"
            >
              {/* Official ALI Logo Emblem */}
              <div className="relative h-28 w-28 sm:h-32 sm:w-32 overflow-hidden rounded-3xl border border-white/10 bg-[#08080a] shadow-[0_20px_60px_-10px_rgba(226,232,240,0.18)]">
                <img
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/ali-logo.jpg`}
                  alt="ALI Official Logo"
                  className="h-full w-full object-cover scale-125"
                />
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {profileName}
              </h2>

              <p className="text-xs sm:text-sm font-medium text-slate-400">
                {lang === "ar"
                  ? "هندسة البرمجيات وتطوير الأنظمة المتكاملة — Full-Stack Architecture"
                  : "Full-Stack Software Engineering & Systems Architecture"}
              </p>

              {/* Progress Bar & Percentage Counter */}
              <div className="pt-2 space-y-2 w-full" dir="ltr">
                <div className="flex items-center justify-between font-mono text-xs text-slate-400">
                  <span>INITIALIZING</span>
                  <span className="text-white font-bold tabular-nums">
                    {String(progress).padStart(2, "0")}%
                  </span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-slate-400 via-amber-300 to-white transition-all duration-75"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
