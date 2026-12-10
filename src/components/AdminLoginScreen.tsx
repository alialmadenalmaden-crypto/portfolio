"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import {
  PATH_OUTER_AL,
  PATH_INNER_TRI,
  PATH_UPPER_L,
  PATH_SLANT_I,
} from "@/lib/aliLogoPaths";
import { motion } from "framer-motion";
import {
  User,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
  Check,
  AlertCircle,
} from "lucide-react";

const REMEMBERED_USER_KEY = "portfolio_admin_remembered_user";

interface AdminLoginScreenProps {
  onSuccess: (storage: "supabase" | "local") => void;
}

export function AdminLoginScreen({ onSuccess }: AdminLoginScreenProps) {
  const { lang } = useApp();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [capsLockOn, setCapsLockOn] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(REMEMBERED_USER_KEY);
      if (saved) {
        setUsername(saved);
        setRememberMe(true);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleKeyEvent = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (typeof e.getModifierState === "function") {
      setCapsLockOn(e.getModifierState("CapsLock"));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setErrorMsg(
        lang === "ar"
          ? "يرجى إدخال اسم المستخدم وكلمة المرور."
          : "Please enter both your username/email and password."
      );
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/admin-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username.trim(),
          password,
          rememberMe,
        }),
      });

      if (res.ok) {
        const json = await res.json();
        try {
          if (rememberMe) {
            localStorage.setItem(REMEMBERED_USER_KEY, username.trim());
          } else {
            localStorage.removeItem(REMEMBERED_USER_KEY);
          }
        } catch {
          // Ignore storage errors
        }
        onSuccess(json.storage === "supabase" ? "supabase" : "local");
      } else {
        setErrorMsg(
          lang === "ar"
            ? "بيانات الدخول غير صحيحة، تأكد من اسم المستخدم وكلمة المرور."
            : "Invalid credentials. Please verify your username and password."
        );
      }
    } catch {
      setErrorMsg(
        lang === "ar"
          ? "تعذر الاتصال بالخادم، يرجى المحاولة لاحقاً."
          : "Could not reach authentication server. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const BackIcon = lang === "ar" ? ArrowRight : ArrowLeft;

  return (
    <div className="mx-auto max-w-md px-4 pt-10 sm:pt-14 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
      >
        {/* Subtle Ambient Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-[38px] bg-gradient-to-tr from-slate-400/15 via-amber-400/5 to-transparent blur-2xl"
        />

        <form
          onSubmit={handleSubmit}
          className="relative cinema-card p-6 sm:p-9 space-y-6"
        >
          {/* Header Brand + Title */}
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200/90 bg-slate-100/90 p-3 shadow-md dark:border-white/[0.12] dark:bg-white/[0.05]">
              <svg
                viewBox="259 346 500 311"
                className="w-full h-auto"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d={PATH_OUTER_AL} className="ali-logo-fill" />
                <path d={PATH_UPPER_L} className="ali-logo-fill" />
                <path d={PATH_SLANT_I} className="ali-logo-fill" />
                <path d={PATH_INNER_TRI} className="ali-logo-fill" />
                <circle cx="576" cy="407" r="17.5" fill="#D99B26" />
              </svg>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>
                {lang === "ar"
                  ? "بوابة المشرف المحمية"
                  : "PROTECTED ADMIN PORTAL"}
              </span>
            </span>

            <div className="space-y-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {lang === "ar" ? "تسجيل الدخول" : "Admin Sign In"}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                {lang === "ar"
                  ? "سجّل الدخول لإدارة المشاريع، المهارات، والبيانات الشخصية."
                  : "Sign in to manage portfolio projects, skills, and settings."}
              </p>
            </div>
          </div>

          {/* Error Feedback */}
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              role="alert"
              className="flex items-center gap-2.5 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs font-bold text-red-600 dark:text-red-300"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMsg}</span>
            </motion.div>
          )}

          {/* Username / Email Field */}
          <div className="space-y-2">
            <label
              htmlFor="admin-username"
              className="block text-xs font-bold text-slate-700 dark:text-slate-300"
            >
              {lang === "ar"
                ? "اسم المستخدم أو البريد الإلكتروني"
                : "Username or Email"}
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-4 text-slate-400">
                <User className="h-4 w-4" />
              </span>
              <input
                id="admin-username"
                type="text"
                required
                autoFocus
                autoComplete="username"
                dir="ltr"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={lang === "ar" ? "admin أو name@example.com" : "admin or name@example.com"}
                className="w-full rounded-2xl border border-slate-200/90 bg-white/85 ps-11 pe-4 py-3 text-sm text-slate-900 shadow-sm transition focus:border-slate-400 focus:outline-none dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white dark:focus:border-white/30"
              />
            </div>
          </div>

          {/* Password Field with Show/Hide Toggle */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold text-slate-700 dark:text-slate-300"
              >
                {lang === "ar" ? "كلمة المرور" : "Password"}
              </label>
              {capsLockOn && (
                <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                  {lang === "ar" ? "تنبيه: Caps Lock مفعّل" : "Caps Lock is on"}
                </span>
              )}
            </div>

            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-4 text-slate-400">
                <Lock className="h-4 w-4" />
              </span>
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyUp={handleKeyEvent}
                onKeyDown={handleKeyEvent}
                placeholder="••••••••"
                className="w-full rounded-2xl border border-slate-200/90 bg-white/85 ps-11 pe-12 py-3 text-sm text-slate-900 shadow-sm transition focus:border-slate-400 focus:outline-none dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white dark:focus:border-white/30"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword
                    ? lang === "ar"
                      ? "إخفاء كلمة المرور"
                      : "Hide password"
                    : lang === "ar"
                    ? "إظهار كلمة المرور"
                    : "Show password"
                }
                className="absolute inset-y-0 end-0 flex items-center pe-3.5 text-slate-400 transition hover:text-slate-700 dark:hover:text-white"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Remember Me Row */}
          <div className="flex items-center justify-between gap-3 pt-0.5">
            <label className="inline-flex cursor-pointer items-center gap-2.5 select-none">
              <button
                type="button"
                role="checkbox"
                aria-checked={rememberMe}
                onClick={() => setRememberMe((prev) => !prev)}
                className={`flex h-5 w-5 items-center justify-center rounded-md border transition ${
                  rememberMe
                    ? "border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-950"
                    : "border-slate-300 bg-white/80 dark:border-white/20 dark:bg-white/[0.04]"
                }`}
              >
                {rememberMe && <Check className="h-3.5 w-3.5 stroke-[3]" />}
              </button>
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {lang === "ar" ? "تذكرني" : "Remember me"}
              </span>
            </label>

            <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
              {rememberMe
                ? lang === "ar"
                  ? "جلسة 30 يوماً"
                  : "30-day session"
                : lang === "ar"
                ? "جلسة مؤقتة"
                : "Session only"}
            </span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submitting}
            className="btn-cinema-primary w-full inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold disabled:opacity-60"
          >
            {submitting ? (
              <>
                <span className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                <span>
                  {lang === "ar" ? "جاري التحقق..." : "Signing in..."}
                </span>
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4" />
                <span>{lang === "ar" ? "تسجيل الدخول" : "Sign In"}</span>
              </>
            )}
          </button>

          {/* Back Link */}
          <div className="pt-3 border-t border-slate-200/70 dark:border-white/[0.08] text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              <BackIcon className="h-3.5 w-3.5" />
              <span>
                {lang === "ar"
                  ? "العودة إلى الموقع الرئيسي"
                  : "Back to Portfolio"}
              </span>
            </Link>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
