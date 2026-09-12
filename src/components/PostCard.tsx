import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import type { Locale } from "@/lib/i18n";

function formatDate(date: string, locale: Locale) {
  if (!date) return "";
  try {
    return new Intl.DateTimeFormat(locale, { year: "numeric", month: "short", day: "numeric" }).format(
      new Date(date)
    );
  } catch {
    return date;
  }
}

export default function PostCard({
  post,
  locale,
  labels,
}: {
  post: PostMeta;
  locale: Locale;
  labels: { readMore: string; minRead: string };
}) {
  return (
    <Link
      href={`/${locale}/blog/${post.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-border bg-background-alt p-6 transition-colors hover:border-accent"
    >
      <div>
        <div className="flex items-center gap-3 font-mono text-xs text-muted">
          <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
          <span>·</span>
          <span>
            {post.readingTime} {labels.minRead}
          </span>
        </div>
        <h3 className="mt-3 text-lg font-semibold">{post.title}</h3>
        <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border-strong px-2.5 py-1 font-mono text-[11px] text-muted"
            >
              #{t}
            </span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
          {labels.readMore}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
