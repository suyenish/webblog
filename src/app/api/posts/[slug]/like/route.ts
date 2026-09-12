import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const body = await req.json().catch(() => null);
  const visitorId = typeof body?.visitorId === "string" ? body.visitorId.slice(0, 100) : "";

  if (!visitorId) {
    return NextResponse.json({ error: "invalid visitor id" }, { status: 400 });
  }

  db.prepare(
    `INSERT INTO post_stats (slug, views, likes) VALUES (?, 0, 0)
     ON CONFLICT(slug) DO NOTHING`
  ).run(slug);

  const existing = db
    .prepare("SELECT 1 FROM post_likes WHERE slug = ? AND visitor_id = ?")
    .get(slug, visitorId);

  let liked: boolean;
  if (existing) {
    db.prepare("DELETE FROM post_likes WHERE slug = ? AND visitor_id = ?").run(slug, visitorId);
    db.prepare("UPDATE post_stats SET likes = MAX(0, likes - 1) WHERE slug = ?").run(slug);
    liked = false;
  } else {
    db.prepare("INSERT INTO post_likes (slug, visitor_id) VALUES (?, ?)").run(slug, visitorId);
    db.prepare("UPDATE post_stats SET likes = likes + 1 WHERE slug = ?").run(slug);
    liked = true;
  }

  const row = db.prepare("SELECT likes FROM post_stats WHERE slug = ?").get(slug) as {
    likes: number;
  };

  return NextResponse.json({ likes: row.likes, liked });
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const visitorId = req.nextUrl.searchParams.get("visitorId") ?? "";

  const row = db.prepare("SELECT likes FROM post_stats WHERE slug = ?").get(slug) as
    | { likes: number }
    | undefined;

  const liked = visitorId
    ? !!db.prepare("SELECT 1 FROM post_likes WHERE slug = ? AND visitor_id = ?").get(slug, visitorId)
    : false;

  return NextResponse.json({ likes: row?.likes ?? 0, liked });
}
