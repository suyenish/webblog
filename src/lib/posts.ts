import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { locales, type Locale } from "./i18n";

const BLOG_DIR = path.join(process.cwd(), "src", "content", "blog");

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  readingTime: number;
  translated: boolean;
}

export interface Post extends PostMeta {
  content: string;
}

function wordsPerMinute(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function fileFor(locale: Locale, slug: string): string {
  return path.join(BLOG_DIR, locale, `${slug}.mdx`);
}

export function getAllSlugs(): string[] {
  const slugs = new Set<string>();
  for (const locale of locales) {
    const dir = path.join(BLOG_DIR, locale);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) {
      if (f.endsWith(".mdx")) slugs.add(f.replace(/\.mdx$/, ""));
    }
  }
  return Array.from(slugs);
}

export function getPost(locale: Locale, slug: string): Post | null {
  let file = fileFor(locale, slug);
  let translated = true;
  if (!fs.existsSync(file)) {
    file = fileFor("en", slug);
    translated = false;
    if (!fs.existsSync(file)) return null;
  }
  const raw = fs.readFileSync(file, "utf-8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: data.title ?? slug,
    date: data.date ?? "",
    excerpt: data.excerpt ?? "",
    tags: Array.isArray(data.tags) ? data.tags : [],
    readingTime: wordsPerMinute(content),
    translated,
    content,
  };
}

export function getAllPosts(locale: Locale): PostMeta[] {
  return getAllSlugs()
    .map((slug) => getPost(locale, slug))
    .filter((p): p is Post => p !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map(({ content: _content, ...meta }) => meta);
}
