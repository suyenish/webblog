import { NextRequest, NextResponse } from "next/server";
import { getDb, initDb } from "@/lib/db";

const rateLimit = new Map<string, number>();
const WINDOW_MS = 30_000;

export async function GET() {
  await initDb();
  const sql = getDb();
  const rows = await sql`
    SELECT id, name, message, locale, created_at
    FROM guestbook
    ORDER BY id DESC
    LIMIT 50
  `;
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

  try {
    await initDb();
    const createdAt = new Date().toISOString();
    const sql = getDb();
    const rows = await sql`
      INSERT INTO guestbook (name, message, locale, created_at)
      VALUES (${name}, ${message}, ${locale}, ${createdAt})
      RETURNING id, name, message, locale, created_at
    ` as Record<string, unknown>[];
    const row = rows[0];
    rateLimit.set(ip, now);
    return NextResponse.json(row, { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
