"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useApp } from "@/context/AppContext";
import { Film } from "lucide-react";
import { AliLogoIntro } from "@/components/AliLogoIntro";

export function CinematicDirector() {
  const { lang, theme, loading } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [showIntro, setShowIntro] = useState(true);
  const [fadeInIntro, setFadeInIntro] = useState(false);
  const [introKey, setIntroKey] = useState(0);
  const [assetsReady, setAssetsReady] = useState(false);
  const [manualReplay, setManualReplay] = useState(false);

  const loadingRef = useRef(loading);
  loadingRef.current = loading;

  // Track initial document/assets readiness with a safe ceiling for slow connections
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (document.readyState === "complete") {
      setAssetsReady(true);
      return;
    }

    const markReady = () => setAssetsReady(true);
    window.addEventListener("load", markReady, { once: true });
    const fallbackTimer = window.setTimeout(markReady, 3000);

    return () => {
      window.removeEventListener("load", markReady);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  // 1. Show animated original logo on first visit OR whenever loading is slow
  useEffect(() => {
    const alreadySeen = sessionStorage.getItem("cinema_intro_seen");
    if (alreadySeen !== "1") {
      setShowIntro(true);
      setFadeInIntro(false);
      return;
    }

    setShowIntro(false);

    // If internet is slow and data is still loading after 180ms, show the logo loading screen
    const slowNetTimer = window.setTimeout(() => {
      if (loadingRef.current) {
        setFadeInIntro(true);
        setIntroKey((prev) => prev + 1);
        setShowIntro(true);
      }
    }, 180);

    return () => window.clearTimeout(slowNetTimer);
  }, []);

  const handleIntroComplete = useCallback(() => {
    sessionStorage.setItem("cinema_intro_seen", "1");
    setManualReplay(false);
    setFadeInIntro(false);
    setShowIntro(false);
  }, []);

  const isPageReady = manualReplay || (!loading && assetsReady);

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
    setManualReplay(true);
    setFadeInIntro(false);
    setIntroKey((prev) => prev + 1);
    setShowIntro(true);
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

      {/* 4. Exact Original ALI Logo GSAP Loading & Intro Screen */}
      {showIntro && (
        <AliLogoIntro
          key={introKey}
          isReady={isPageReady}
          fadeIn={fadeInIntro}
          onComplete={handleIntroComplete}
        />
      )}
    </>
  );
}
