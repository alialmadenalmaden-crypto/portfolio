"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AdminLoginScreen } from "@/components/AdminLoginScreen";

export default function AdminLoginPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkExistingSession = async () => {
      try {
        const res = await fetch("/api/admin-auth", { cache: "no-store" });
        if (res.ok) {
          const json = await res.json();
          if (json.authenticated) {
            router.replace("/admin");
            return;
          }
        }
      } catch {
        // Show login form if check fails
      } finally {
        setChecking(false);
      }
    };
    checkExistingSession();
  }, [router]);

  if (checking) {
    return (
      <div className="mx-auto max-w-md px-4 pt-20 pb-24 text-center">
        <div className="cinema-card p-8">
          <div className="mx-auto h-10 w-10 rounded-full border-2 border-slate-300 border-t-slate-900 dark:border-white/20 dark:border-t-white animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <AdminLoginScreen
      onSuccess={() => {
        router.replace("/admin");
      }}
    />
  );
}
