import { NextResponse } from "next/server";
import { getDb, ProfileData, SkillItem, ProjectItem, ExperienceItem } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getDb();
    const profile = db.prepare("SELECT * FROM profile WHERE id = 1").get() as unknown as ProfileData;
    const skills = db.prepare("SELECT * FROM skills ORDER BY id ASC").all() as unknown as SkillItem[];
    const projects = db.prepare("SELECT * FROM projects ORDER BY id ASC").all() as unknown as ProjectItem[];
    const experiences = db.prepare("SELECT * FROM experiences ORDER BY id ASC").all() as unknown as ExperienceItem[];

    return NextResponse.json({
      profile,
      skills,
      projects,
      experiences,
    });
  } catch (error) {
    console.error("Error fetching portfolio data:", error);
    return NextResponse.json({ error: "Failed to load portfolio data" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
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
        p.avatar_url || "/images/hero-portrait.png?v=2",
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
        pr.title_en,
        pr.summary_ar,
        pr.summary_en,
        pr.category || "Full-Stack",
        JSON.stringify(Array.isArray(pr.tags) ? pr.tags : pr.tags.split(",").map((s: string) => s.trim()).filter(Boolean)),
        pr.image_url || "project-erp",
        pr.live_url || "https://example.com",
        pr.github_url || "https://github.com",
        pr.metrics_ar || "أداء عالٍ ومعمارية نظيفة",
        pr.metrics_en || "High performance & clean architecture",
        1,
        pr.year || "2026"
      );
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
    return NextResponse.json({ error: "Failed to update portfolio data" }, { status: 500 });
  }
}
