import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, getDictionary } from "@/lib/i18n";
import { profile, getFeaturedProjects } from "@/content/profile";
import { getAllPosts } from "@/lib/posts";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";
import ProjectCard from "@/components/ProjectCard";
import PostCard from "@/components/PostCard";
import SkillsMarquee from "@/components/SkillsMarquee";
import SectionLabel from "@/components/SectionLabel";
import MagneticButton from "@/components/MagneticButton";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const featured = getFeaturedProjects();
  const posts = getAllPosts(locale).slice(0, 3);

  return (
    <>
      <Hero locale={locale} dict={dict} name={profile.name} />

      <section className="mx-auto max-w-5xl px-6 py-24 sm:px-8">
        <Reveal>
          <SectionLabel index="01" label={dict.home.aboutTitle} />
          <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-end">
            <p className="max-w-xl text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
              {profile.bio[locale]}
            </p>
            <div className="flex md:justify-end">
              <MagneticButton href={`/${locale}/about`} variant="outline">
                {dict.home.aboutMore}
              </MagneticButton>
            </div>
          </div>
        </Reveal>
      </section>

      <Reveal>
        <SkillsMarquee skills={profile.skills} />
      </Reveal>

      <section className="mx-auto max-w-5xl px-6 py-24 sm:px-8">
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <SectionLabel index="02" label={dict.home.projectsTitle} />
            <Link
              href={`/${locale}/projects`}
              className="hidden text-sm text-accent hover:underline sm:inline-flex"
            >
              {dict.home.projectsMore}
            </Link>
          </div>
        </Reveal>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {featured.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.08}>
              <TiltCard>
                <ProjectCard project={project} locale={locale} labels={dict.projects} />
              </TiltCard>
            </Reveal>
          ))}
        </div>
        <Link
          href={`/${locale}/projects`}
          className="mt-8 inline-flex text-sm text-accent hover:underline sm:hidden"
        >
          {dict.home.projectsMore}
        </Link>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-24 sm:px-8">
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <SectionLabel index="03" label={dict.home.postsTitle} />
            <Link
              href={`/${locale}/blog`}
              className="hidden text-sm text-accent hover:underline sm:inline-flex"
            >
              {dict.home.postsMore}
            </Link>
          </div>
        </Reveal>
        {posts.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.08}>
                <PostCard post={post} locale={locale} labels={dict.blog} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="mt-6 text-sm text-muted">{dict.blog.empty}</p>
        )}
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-28 text-center sm:px-8">
          <Reveal>
            <SectionLabel index="04" label={dict.nav.contact} />
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{dict.home.ctaTitle}</h2>
            <p className="mx-auto mt-4 max-w-md text-muted">{dict.home.ctaBody}</p>
            <div className="mt-8 flex justify-center">
              <MagneticButton href={`/${locale}/contact`} variant="solid">
                {dict.home.ctaButton}
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
