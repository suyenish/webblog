import { notFound } from "next/navigation";
import Link from "next/link";
import { isLocale, getDictionary, locales } from "@/lib/i18n";
import { getPost, getAllSlugs } from "@/lib/posts";
import { getDb, initDb } from "@/lib/db";
import Reveal from "@/components/Reveal";
import MDXContent from "@/components/MDXContent";
import ViewCounter from "@/components/ViewCounter";
import LikeButton from "@/components/LikeButton";

export function generateStaticParams() {
  return locales.flatMap((locale) => getAllSlugs().map((slug) => ({ locale, slug })));
}

function formatDate(date: string, locale: string) {
  if (!date) return "";
  try {
    return new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric" }).format(
      new Date(date)
    );
  } catch {
    return date;
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const post = getPost(locale, slug);
  if (!post) notFound();
  const dict = await getDictionary(locale);

  await initDb();
  const sql = getDb();
  const statsRows = await sql`SELECT views, likes FROM post_stats WHERE slug = ${slug}` as { views: number; likes: number }[];
  const stats = statsRows[0];

  return (
    <article className="mx-auto max-w-2xl px-6 py-24 sm:px-8">
      <Reveal>
        <Link
          href={`/${locale}/blog`}
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          {dict.blogPost.back}
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
          <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
          <span>·</span>
          <span>
            {post.readingTime} {dict.blog.minRead}
          </span>
          <span>·</span>
          <ViewCounter slug={slug} initialViews={stats?.views ?? 0} label={dict.blogPost.views} />
        </div>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{post.title}</h1>

        {!post.translated && (
          <p className="mt-4 rounded-lg border border-border-strong bg-background-alt px-4 py-3 text-sm text-muted">
            {dict.blog.untranslatedNotice}
          </p>
        )}

        <div className="mt-3 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <span key={t} className="rounded-full border border-border-strong px-2.5 py-1 font-mono text-[11px] text-muted">
              #{t}
            </span>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <MDXContent source={post.content} />
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-12 flex items-center gap-4 border-t border-border pt-8">
          <LikeButton slug={slug} initialLikes={stats?.likes ?? 0} labels={dict.blogPost} />
        </div>
      </Reveal>
    </article>
  );
}
