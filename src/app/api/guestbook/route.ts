import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

const rateLimit = new Map<string, number>();
const WINDOW_MS = 30_000;

export async function GET() {
  const rows = db
    .prepare("SELECT id, name, message, locale, created_at FROM guestbook ORDER BY id DESC LIMIT 50")
    .all();
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const last = rateLimit.get(ip);
  if (last && now - last < WINDOW_MS) {
    return NextResponse.json(
      { error: "Please wait a moment before posting again." },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim().slice(0, 60) : "";
  const message = typeof body?.message === "string" ? body.message.trim().slice(0, 500) : "";
  const locale = typeof body?.locale === "string" ? body.locale.slice(0, 5) : "en";

  if (!name || !message) {
    return NextResponse.json({ error: "Name and message are required." }, { status: 400 });
  }

  rateLimit.set(ip, now);
  const createdAt = new Date().toISOString();
  db.prepare(
    "INSERT INTO guestbook (name, message, locale, created_at) VALUES (?, ?, ?, ?)"
  ).run(name, message, locale, createdAt);

  const row = db
    .prepare("SELECT id, name, message, locale, created_at FROM guestbook WHERE id = last_insert_rowid()")
    .get();

  return NextResponse.json(row, { status: 201 });
}
