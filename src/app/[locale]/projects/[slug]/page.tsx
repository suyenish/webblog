import { notFound } from "next/navigation";
import Link from "next/link";
import { isLocale, getDictionary, locales } from "@/lib/i18n";
import { getProject, projects } from "@/content/profile";
import Reveal from "@/components/Reveal";
import MagneticButton from "@/components/MagneticButton";

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const project = getProject(slug);
  if (!project) notFound();
  const dict = await getDictionary(locale);

  return (
    <div className="mx-auto max-w-3xl px-6 py-24 sm:px-8">
      <Reveal>
        <Link
          href={`/${locale}/projects`}
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          {dict.projects.back}
        </Link>

        <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">{project.title}</h1>
        <p className="mt-4 text-lg text-muted">{project.tagline[locale]}</p>

        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 border-y border-border py-6 font-mono text-sm">
          <div>
            <p className="text-muted">{dict.projects.role}</p>
            <p className="mt-1">{project.role[locale]}</p>
          </div>
          <div>
            <p className="text-muted">{dict.projects.year}</p>
            <p className="mt-1">{project.year}</p>
          </div>
          <div>
            <p className="text-muted">{dict.projects.stack}</p>
            <p className="mt-1">{project.tech.join(", ")}</p>
          </div>
        </div>

        <div className="prose-post mt-8">
          <p>{project.description[locale]}</p>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          {project.links.demo && (
            <MagneticButton href={project.links.demo} variant="solid">
              {dict.projects.liveDemo}
            </MagneticButton>
          )}
          {project.links.repo && (
            <MagneticButton href={project.links.repo} variant="outline">
              {dict.projects.sourceCode}
            </MagneticButton>
          )}
        </div>
      </Reveal>
    </div>
  );
}
