import Link from "next/link";
import type { Project } from "@/content/profile";
import type { Locale } from "@/lib/i18n";

export default function ProjectCard({
  project,
  locale,
  labels,
}: {
  project: Project;
  locale: Locale;
  labels: { viewProject: string };
}) {
  return (
    <Link
      href={`/${locale}/projects/${project.slug}`}
      className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-background-alt p-6 transition-colors hover:border-accent"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <span className="shrink-0 font-mono text-xs text-muted">{project.year}</span>
        </div>
        <p className="mt-3 text-sm text-muted">{project.tagline[locale]}</p>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-full border border-border-strong px-2.5 py-1 font-mono text-[11px] text-muted"
          >
            {t}
          </span>
        ))}
      </div>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
        {labels.viewProject}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}
