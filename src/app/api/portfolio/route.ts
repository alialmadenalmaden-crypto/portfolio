import { NextResponse } from "next/server";
import type {
  ProfileData,
  SkillItem,
  ProjectItem,
  ExperienceItem,
} from "@/lib/types";
import { FALLBACK_PORTFOLIO_DATA } from "@/lib/staticFallback";
import { isSupabaseConfigured, supabaseRequest } from "@/lib/supabase";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

function normalizeProjectTags(tags: unknown): string {
  if (Array.isArray(tags)) return JSON.stringify(tags);
  if (typeof tags === "string") {
    const trimmed = tags.trim();
    if (trimmed.startsWith("[")) return trimmed;
    return JSON.stringify(
      trimmed
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    );
  }
  return "[]";
}

export async function GET() {
  try {
    if (isSupabaseConfigured()) {
      const [profiles, skills, projects, experiences] = await Promise.all([
        supabaseRequest<ProfileData[]>("profile?id=eq.1&select=*"),
        supabaseRequest<SkillItem[]>("skills?select=*&order=id.asc"),
        supabaseRequest<ProjectItem[]>("projects?select=*&order=id.asc"),
        supabaseRequest<ExperienceItem[]>("experiences?select=*&order=id.asc"),
      ]);

      const normalizedProjects = (projects || []).map((pr) => ({
        ...pr,
        tags:
          typeof pr.tags === "string"
            ? pr.tags
            : JSON.stringify(pr.tags || []),
      }));

      return NextResponse.json({
        profile: profiles?.[0] || FALLBACK_PORTFOLIO_DATA.profile,
        skills: skills || [],
        projects: normalizedProjects || [],
        experiences: experiences || [],
      });
    }

    if (process.env.VERCEL) {
      return NextResponse.json(FALLBACK_PORTFOLIO_DATA);
    }

    const { getDb } = await import("@/lib/db");
    const db = getDb();
    const profile = db
      .prepare("SELECT * FROM profile WHERE id = 1")
      .get() as unknown as ProfileData;
    const skills = db
      .prepare("SELECT * FROM skills ORDER BY id ASC")
      .all() as unknown as SkillItem[];
    const projects = db
      .prepare("SELECT * FROM projects ORDER BY id ASC")
      .all() as unknown as ProjectItem[];
    const experiences = db
      .prepare("SELECT * FROM experiences ORDER BY id ASC")
      .all() as unknown as ExperienceItem[];

    return NextResponse.json({
      profile,
      skills,
      projects,
      experiences,
    });
  } catch (error) {
    console.error("Error fetching portfolio data:", error);
    return NextResponse.json(FALLBACK_PORTFOLIO_DATA);
  }
}

export async function PUT(request: Request) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();

    if (isSupabaseConfigured()) {
      if (body.type === "update_profile") {
        const p = body.profile;
        await supabaseRequest("profile?id=eq.1", {
          method: "PATCH",
          body: {
            name_ar: p.name_ar || "",
            name_en: p.name_en || "",
            title_ar: p.title_ar || "",
            title_en: p.title_en || "",
            badge_text: p.badge_text || "",
            headline_ar: p.headline_ar || "",
            headline_en: p.headline_en || "",
            bio_p1_ar: p.bio_p1_ar || "",
            bio_p1_en: p.bio_p1_en || "",
            bio_p2_ar: p.bio_p2_ar || "",
            bio_p2_en: p.bio_p2_en || "",
            avatar_url: p.avatar_url || "",
            projects_count: Number(p.projects_count) || 0,
            years_experience: Number(p.years_experience) || 0,
            clients_count: Number(p.clients_count) || 0,
            commits_count: Number(p.commits_count) || 0,
            location_ar: p.location_ar || "",
            location_en: p.location_en || "",
            email: p.email || "",
            phone: p.phone || "",
            github_url: p.github_url || "",
            linkedin_url: p.linkedin_url || "",
            whatsapp_url: p.whatsapp_url || "",
            telegram_url: p.telegram_url || "",
            instagram_url: p.instagram_url || "",
            facebook_url: p.facebook_url || "",
            custom_socials: p.custom_socials || "[]",
            available_for_work: p.available_for_work ? 1 : 0,
          },
          prefer: "return=minimal",
        });
        return NextResponse.json({ ok: true });
      }

      if (body.type === "add_project") {
        const pr = body.project;
        const parsedTags = JSON.parse(normalizeProjectTags(pr.tags));
        await supabaseRequest("projects", {
          method: "POST",
          body: {
            title_ar: pr.title_ar,
            title_en: pr.title_en || pr.title_ar,
            summary_ar: pr.summary_ar,
            summary_en: pr.summary_en || pr.summary_ar,
            category: pr.category || "Full-Stack",
            tags: parsedTags,
            image_url: pr.image_url || "",
            live_url: pr.live_url || "",
            github_url: pr.github_url || "",
            metrics_ar: pr.metrics_ar || "",
            metrics_en: pr.metrics_en || "",
            featured: 1,
            year: pr.year || String(new Date().getFullYear()),
          },
          prefer: "return=minimal",
        });
        return NextResponse.json({ ok: true });
      }

      if (body.type === "clear_all_data") {
        await Promise.all([
          supabaseRequest("projects?id=gt.0", { method: "DELETE" }),
          supabaseRequest("skills?id=gt.0", { method: "DELETE" }),
          supabaseRequest("experiences?id=gt.0", { method: "DELETE" }),
          supabaseRequest("profile?id=eq.1", {
            method: "PATCH",
            body: {
              name_ar: "",
              name_en: "",
              title_ar: "",
              title_en: "",
              badge_text: "",
              headline_ar: "",
              headline_en: "",
              bio_p1_ar: "",
              bio_p1_en: "",
              bio_p2_ar: "",
              bio_p2_en: "",
              avatar_url: "",
              projects_count: 0,
              years_experience: 0,
              clients_count: 0,
              commits_count: 0,
              location_ar: "",
              location_en: "",
              email: "",
              phone: "",
              github_url: "",
              linkedin_url: "",
              whatsapp_url: "",
              telegram_url: "",
              instagram_url: "",
              facebook_url: "",
              custom_socials: "[]",
            },
            prefer: "return=minimal",
          }),
        ]);
        return NextResponse.json({ ok: true });
      }

      if (body.type === "delete_project") {
        await supabaseRequest(`projects?id=eq.${Number(body.id)}`, {
          method: "DELETE",
        });
        return NextResponse.json({ ok: true });
      }

      if (body.type === "add_skill") {
        const sk = body.skill;
        await supabaseRequest("skills", {
          method: "POST",
          body: {
            category: sk.category || "frontend",
            name: sk.name,
            level: Number(sk.level) || 90,
            description_ar: sk.description_ar || "",
            description_en: sk.description_en || "",
            featured: 1,
          },
          prefer: "return=minimal",
        });
        return NextResponse.json({ ok: true });
      }

      if (body.type === "delete_skill") {
        await supabaseRequest(`skills?id=eq.${Number(body.id)}`, {
          method: "DELETE",
        });
        return NextResponse.json({ ok: true });
      }

      return NextResponse.json({ error: "Unknown action type" }, { status: 400 });
    }

    if (process.env.VERCEL) {
      return NextResponse.json(
        { error: "Supabase environment variables are not configured yet" },
        { status: 503 }
      );
    }

    const { getDb } = await import("@/lib/db");
    const db = getDb();

    if (body.type === "update_profile") {
      const p = body.profile;
      db.prepare(`
        UPDATE profile SET
          name_ar = ?, name_en = ?, title_ar = ?, title_en = ?, badge_text = ?,
          headline_ar = ?, headline_en = ?, bio_p1_ar = ?, bio_p1_en = ?, bio_p2_ar = ?, bio_p2_en = ?,
          avatar_url = ?, projects_count = ?, years_experience = ?, clients_count = ?, commits_count = ?,
          location_ar = ?, location_en = ?, email = ?, phone = ?,
          github_url = ?, linkedin_url = ?, whatsapp_url = ?, telegram_url = ?,
          instagram_url = ?, facebook_url = ?, custom_socials = ?, available_for_work = ?
        WHERE id = 1
      `).run(
        p.name_ar, p.name_en, p.title_ar, p.title_en, p.badge_text,
        p.headline_ar, p.headline_en, p.bio_p1_ar, p.bio_p1_en, p.bio_p2_ar, p.bio_p2_en,
        p.avatar_url || "",
        Number(p.projects_count) || 0, Number(p.years_experience) || 0,
        Number(p.clients_count) || 0, Number(p.commits_count) || 0,
        p.location_ar, p.location_en, p.email, p.phone,
        p.github_url || "", p.linkedin_url || "", p.whatsapp_url || "", p.telegram_url || "",
        p.instagram_url || "", p.facebook_url || "", p.custom_socials || "[]", p.available_for_work ? 1 : 0
      );
      return NextResponse.json({ ok: true });
    }

    if (body.type === "add_project") {
      const pr = body.project;
      db.prepare(`
        INSERT INTO projects (title_ar, title_en, summary_ar, summary_en, category, tags, image_url, live_url, github_url, metrics_ar, metrics_en, featured, year)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        pr.title_ar,
        pr.title_en || pr.title_ar,
        pr.summary_ar,
        pr.summary_en || pr.summary_ar,
        pr.category || "Full-Stack",
        normalizeProjectTags(pr.tags),
        pr.image_url || "",
        pr.live_url || "",
        pr.github_url || "",
        pr.metrics_ar || "",
        pr.metrics_en || "",
        1,
        pr.year || String(new Date().getFullYear())
      );
      return NextResponse.json({ ok: true });
    }

    if (body.type === "clear_all_data") {
      db.exec("DELETE FROM projects; DELETE FROM skills; DELETE FROM experiences;");
      db.prepare(`
        UPDATE profile SET
          name_ar = '', name_en = '', title_ar = '', title_en = '', badge_text = '',
          headline_ar = '', headline_en = '', bio_p1_ar = '', bio_p1_en = '', bio_p2_ar = '', bio_p2_en = '',
          avatar_url = '', projects_count = 0, years_experience = 0, clients_count = 0, commits_count = 0,
          location_ar = '', location_en = '', email = '', phone = '',
          github_url = '', linkedin_url = '', whatsapp_url = '', telegram_url = '',
          instagram_url = '', facebook_url = '', custom_socials = '[]'
        WHERE id = 1
      `).run();
      return NextResponse.json({ ok: true });
    }

    if (body.type === "delete_project") {
      db.prepare("DELETE FROM projects WHERE id = ?").run(Number(body.id));
      return NextResponse.json({ ok: true });
    }

    if (body.type === "add_skill") {
      const sk = body.skill;
      db.prepare(`
        INSERT INTO skills (category, name, level, description_ar, description_en, featured)
        VALUES (?, ?, ?, ?, ?, 1)
      `).run(
        sk.category || "frontend",
        sk.name,
        Number(sk.level) || 90,
        sk.description_ar || "",
        sk.description_en || ""
      );
      return NextResponse.json({ ok: true });
    }

    if (body.type === "delete_skill") {
      db.prepare("DELETE FROM skills WHERE id = ?").run(Number(body.id));
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Unknown action type" }, { status: 400 });
  } catch (error) {
    console.error("Error updating portfolio:", error);
    return NextResponse.json(
      { error: "Failed to update portfolio data" },
      { status: 500 }
    );
  }
}
