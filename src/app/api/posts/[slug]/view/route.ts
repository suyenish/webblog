import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  db.prepare(
    `INSERT INTO post_stats (slug, views, likes) VALUES (?, 1, 0)
     ON CONFLICT(slug) DO UPDATE SET views = views + 1`
  ).run(slug);

  const row = db
    .prepare("SELECT views, likes FROM post_stats WHERE slug = ?")
    .get(slug) as { views: number; likes: number };

  return NextResponse.json(row);
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const row = db
    .prepare("SELECT views, likes FROM post_stats WHERE slug = ?")
    .get(slug) as { views: number; likes: number } | undefined;

  return NextResponse.json(row ?? { views: 0, likes: 0 });
}
