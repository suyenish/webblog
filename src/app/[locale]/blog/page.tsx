import { notFound } from "next/navigation";
import { isLocale, getDictionary } from "@/lib/i18n";
import { getAllPosts } from "@/lib/posts";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import PostCard from "@/components/PostCard";

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const posts = getAllPosts(locale);

  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:px-8">
      <Reveal>
        <SectionLabel index="01" label={dict.nav.blog} />
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{dict.blog.heading}</h1>
        <p className="mt-4 max-w-xl text-muted">{dict.blog.subheading}</p>
      </Reveal>

      {posts.length === 0 ? (
        <p className="mt-10 text-sm text-muted">{dict.blog.empty}</p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 3) * 0.08}>
              <PostCard post={post} locale={locale} labels={dict.blog} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
