import { NextRequest, NextResponse } from "next/server";
import { getDb, initDb } from "@/lib/db";

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  await initDb();
  const sql = getDb();

  await sql`
    INSERT INTO post_stats (slug, views, likes) VALUES (${slug}, 1, 0)
    ON CONFLICT (slug) DO UPDATE SET views = post_stats.views + 1
  `;

  const rows = await sql`SELECT views, likes FROM post_stats WHERE slug = ${slug}` as { views: number; likes: number }[];
  return NextResponse.json(rows[0]);
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  await initDb();
  const sql = getDb();

  const rows = await sql`SELECT views, likes FROM post_stats WHERE slug = ${slug}` as { views: number; likes: number }[];
  return NextResponse.json(rows[0] ?? { views: 0, likes: 0 });
}
