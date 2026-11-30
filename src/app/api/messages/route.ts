import { NextResponse } from "next/server";
import type { ContactMessage } from "@/lib/types";
import { isSupabaseConfigured, supabaseRequest } from "@/lib/supabase";
import { isAdminAuthenticated } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (isSupabaseConfigured()) {
      const messages = await supabaseRequest<ContactMessage[]>(
        "messages?select=*&order=id.desc"
      );
      return NextResponse.json({ messages: messages || [] });
    }

    if (process.env.VERCEL) {
      return NextResponse.json({ messages: [] });
    }

    const { getDb } = await import("@/lib/db");
    const db = getDb();
    const messages = db
      .prepare("SELECT * FROM messages ORDER BY id DESC")
      .all() as unknown as ContactMessage[];
    return NextResponse.json({ messages });
  } catch (error) {
    console.error("Error reading messages:", error);
    return NextResponse.json(
      { error: "Failed to fetch messages" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { sender_name, sender_email, subject, message } = body;

    if (!sender_name || !sender_email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (isSupabaseConfigured()) {
      await supabaseRequest("messages", {
        method: "POST",
        body: {
          sender_name: sender_name.trim(),
          sender_email: sender_email.trim(),
          subject: (subject || "رسالة تواصل جديدة").trim(),
          message: message.trim(),
          created_at: new Date().toISOString(),
          is_read: 0,
        },
        prefer: "return=minimal",
      });
      return NextResponse.json({ ok: true });
    }

    if (process.env.VERCEL) {
      return NextResponse.json(
        { error: "Supabase not configured" },
        { status: 503 }
      );
    }

    const { getDb } = await import("@/lib/db");
    const db = getDb();
    db.prepare(`
      INSERT INTO messages (sender_name, sender_email, subject, message, created_at, is_read)
      VALUES (?, ?, ?, ?, ?, 0)
    `).run(
      sender_name.trim(),
      sender_email.trim(),
      (subject || "رسالة تواصل جديدة").trim(),
      message.trim(),
      new Date().toISOString()
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Error saving message:", error);
    return NextResponse.json(
      { error: "Failed to save message" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const authed = await isAdminAuthenticated();
    if (!authed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Missing message id" }, { status: 400 });
    }

    if (isSupabaseConfigured()) {
      await supabaseRequest(`messages?id=eq.${Number(id)}`, {
        method: "DELETE",
      });
      return NextResponse.json({ ok: true });
    }

    if (process.env.VERCEL) {
      return NextResponse.json({ ok: true });
    }

    const { getDb } = await import("@/lib/db");
    const db = getDb();
    db.prepare("DELETE FROM messages WHERE id = ?").run(Number(id));
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Error deleting message:", error);
    return NextResponse.json(
      { error: "Failed to delete message" },
      { status: 500 }
    );
  }
}
