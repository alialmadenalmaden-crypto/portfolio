"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { Mail, MapPin, Phone, Send, CheckCircle2, Copy, Check } from "lucide-react";

export default function ContactPage() {
  const { lang, data } = useApp();
  const p = data?.profile;

  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const email = p?.email || "";

  const copyEmail = () => {
    navigator.clipboard?.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender_name: senderName,
          sender_email: senderEmail,
          subject,
          message,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to send message");
      }

      setSubmitted(true);
      setSenderName("");
      setSenderEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setErrorMsg(
        lang === "ar"
          ? "تعذر إرسال الرسالة، يرجى المحاولة مرة أخرى."
          : "Could not send message. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-5 sm:pt-6 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
        <div className="lg:col-span-5 cinema-card p-7 sm:p-9 space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-100/80 px-3.5 py-1 text-xs font-semibold text-slate-700 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-slate-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {lang === "ar" ? "تواصل مباشر" : "Direct Contact"}
          </span>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-snug">
            {lang === "ar"
              ? "لنتحدث عن بناء مشروعك القادم"
              : "Let’s Build Your Next Digital Platform"}
          </h1>

          <p className="text-sm text-slate-600 dark:text-slate-300/90 leading-relaxed">
            {lang === "ar"
              ? "أرسل رسالتك عبر النموذج أو تواصل معي مباشرة عبر القنوات التالية."
              : "Reach out directly or send a message using the form."}
          </p>

          <div className="space-y-3.5 pt-2">
            {email && (
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 flex items-center justify-between dark:border-white/[0.08] dark:bg-white/[0.03]">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-theme-accent" />
                  <span className="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                    {email}
                  </span>
                </div>
                <button
                  onClick={copyEmail}
                  className="rounded-full border border-slate-200/80 bg-white p-2 text-slate-600 shadow-sm dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-slate-200"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            )}

            {p?.phone && (
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 flex items-center gap-3 dark:border-white/[0.08] dark:bg-white/[0.03]">
                <Phone className="h-4 w-4 text-theme-accent" />
                <span dir="ltr" className="font-mono text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                  {p.phone}
                </span>
              </div>
            )}

            {(lang === "ar" ? p?.location_ar : p?.location_en) && (
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 flex items-center gap-3 dark:border-white/[0.08] dark:bg-white/[0.03]">
                <MapPin className="h-4 w-4 text-theme-accent" />
                <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                  {lang === "ar" ? p?.location_ar : p?.location_en}
                </span>
              </div>
            )}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 cinema-card p-7 sm:p-9 space-y-5"
        >
          {submitted && (
            <div className="flex items-center gap-2.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              <span>
                {lang === "ar"
                  ? "تم إرسال رسالتك وحفظها بنجاح!"
                  : "Your message has been received!"}
              </span>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300">
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {lang === "ar" ? "الاسم الكامل *" : "Your Name *"}
              </label>
              <input
                type="text"
                required
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="w-full rounded-2xl border border-slate-200/90 bg-white/80 px-4 py-3 text-sm text-slate-900 focus:border-slate-400 focus:outline-none dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                {lang === "ar" ? "البريد الإلكتروني *" : "Email Address *"}
              </label>
              <input
                type="email"
                required
                dir="ltr"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                className="w-full rounded-2xl border border-slate-200/90 bg-white/80 px-4 py-3 text-sm text-slate-900 focus:border-slate-400 focus:outline-none dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              {lang === "ar" ? "الموضوع" : "Subject"}
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-2xl border border-slate-200/90 bg-white/80 px-4 py-3 text-sm text-slate-900 focus:border-slate-400 focus:outline-none dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
              {lang === "ar" ? "تفاصيل الرسالة *" : "Message *"}
            </label>
            <textarea
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-2xl border border-slate-200/90 bg-white/80 px-4 py-3 text-sm text-slate-900 focus:border-slate-400 focus:outline-none dark:border-white/[0.1] dark:bg-white/[0.04] dark:text-white"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-cinema-primary inline-flex items-center justify-center gap-2 rounded-2xl px-8 py-4 text-sm font-bold disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            <span>
              {submitting
                ? lang === "ar"
                  ? "جاري الإرسال..."
                  : "Sending..."
                : lang === "ar"
                ? "إرسال الرسالة"
                : "Send Message"}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
