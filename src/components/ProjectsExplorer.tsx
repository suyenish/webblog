"use client";

import { useMemo, useState } from "react";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import ProjectCard from "./ProjectCard";
import type { Project } from "@/content/profile";
import type { Locale } from "@/lib/i18n";

export default function ProjectsExplorer({
  projects,
  locale,
  labels,
}: {
  projects: Project[];
  locale: Locale;
  labels: { allFilter: string; viewProject: string };
}) {
  const tags = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.tech.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [projects]);

  const [active, setActive] = useState<string | null>(null);
  const visible = active ? projects.filter((p) => p.tech.includes(active)) : projects;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActive(null)}
          className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
            active === null
              ? "border-accent bg-accent text-accent-foreground"
              : "border-border-strong text-muted hover:text-foreground"
          }`}
        >
          {labels.allFilter}
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActive(tag)}
            className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
              active === tag
                ? "border-accent bg-accent text-accent-foreground"
                : "border-border-strong text-muted hover:text-foreground"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {visible.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 4) * 0.06}>
            <TiltCard>
              <ProjectCard project={project} locale={locale} labels={labels} />
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
