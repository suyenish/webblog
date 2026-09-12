import { NextRequest, NextResponse } from "next/server";
import { getDb, initDb } from "@/lib/db";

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

  await initDb();
  const sql = getDb();

  await sql`
    INSERT INTO post_stats (slug, views, likes) VALUES (${slug}, 0, 0)
    ON CONFLICT (slug) DO NOTHING
  `;

  const existing = await sql`
    SELECT 1 FROM post_likes WHERE slug = ${slug} AND visitor_id = ${visitorId}
  ` as unknown[];

  let liked: boolean;
  if (existing.length > 0) {
    await sql`DELETE FROM post_likes WHERE slug = ${slug} AND visitor_id = ${visitorId}`;
    await sql`UPDATE post_stats SET likes = GREATEST(0, likes - 1) WHERE slug = ${slug}`;
    liked = false;
  } else {
    await sql`INSERT INTO post_likes (slug, visitor_id) VALUES (${slug}, ${visitorId})`;
    await sql`UPDATE post_stats SET likes = likes + 1 WHERE slug = ${slug}`;
    liked = true;
  }

  const rows = await sql`SELECT likes FROM post_stats WHERE slug = ${slug}` as { likes: number }[];
  return NextResponse.json({ likes: rows[0]?.likes ?? 0, liked });
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const visitorId = req.nextUrl.searchParams.get("visitorId") ?? "";

  await initDb();
  const sql = getDb();

  const getRows = await sql`SELECT likes FROM post_stats WHERE slug = ${slug}` as { likes: number }[];
  const row = getRows[0];

  const liked = visitorId
    ? ((await sql`SELECT 1 FROM post_likes WHERE slug = ${slug} AND visitor_id = ${visitorId}`) as unknown[]).length > 0
    : false;

  return NextResponse.json({ likes: row?.likes ?? 0, liked });
}
