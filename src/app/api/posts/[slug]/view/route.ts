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

  const [row] = await sql`SELECT views, likes FROM post_stats WHERE slug = ${slug}`;
  return NextResponse.json(row);
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  await initDb();
  const sql = getDb();

  const [row] = await sql`SELECT views, likes FROM post_stats WHERE slug = ${slug}`;
  return NextResponse.json(row ?? { views: 0, likes: 0 });
}
