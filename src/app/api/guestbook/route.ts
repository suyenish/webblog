import { NextRequest, NextResponse } from "next/server";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
import { getDb, initDb } from "@/lib/db";

const redis = Redis.fromEnv();
const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(1, "30s"),
});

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
  const { success } = await ratelimit.limit(ip);
  if (!success) {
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
    return NextResponse.json(rows[0], { status: 201 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
