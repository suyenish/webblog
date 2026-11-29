import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { profile, experience, projects } from "@/content/profile";
import Reveal from "@/components/Reveal";

function Section({ title, delay, children }: { title: string; delay: number; children: ReactNode }) {
  return (
    <Reveal delay={delay}>
      <section className="mt-10">
        <h2 className="border-b border-border-strong pb-1 font-mono text-sm font-bold uppercase tracking-widest text-accent">
          {title}
        </h2>
        <div className="mt-4">{children}</div>
      </section>
    </Reveal>
  );
}

function Bullets({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-1.5 space-y-1">
      {items.map((point, i) => (
        <li key={i} className="flex gap-2 text-sm text-muted">
          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ResumePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const work = experience.filter((e) => e.type === "work");
  const education = experience.filter((e) => e.type === "education");
  const resumeProjects = projects.filter((p) => p.highlights);

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:px-8">
      <div className="mb-8 flex justify-end">
        <a
          href="/resume.pdf"
          download="daulet-suienish-resume.pdf"
          className="inline-flex items-center gap-2 rounded-full border border-border-strong px-4 py-2 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download PDF
        </a>
      </div>

      <Reveal>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{profile.name}</h1>
        <p className="mt-1 text-lg font-medium text-accent">{profile.role[locale]}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted">
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-accent">{profile.email}</a>
          <span>·</span>
          <span>{profile.location}</span>
          <span>·</span>
          <a href="https://github.com/suyenish" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">github.com/suyenish</a>
          <span>·</span>
          <a href="https://linkedin.com/in/suienish" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">linkedin.com/in/suienish</a>
        </div>
        <p className="mt-1 font-mono text-xs text-muted">{profile.visa[locale]}</p>
      </Reveal>

      <Section title="Summary" delay={0.04}>
        <p className="text-sm leading-relaxed text-muted">{profile.summary[locale]}</p>
      </Section>

      <Section title="Technical Skills" delay={0.06}>
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-sm">
          {profile.skills.map((group) => (
            <div key={group.category} className="contents">
              <dt className="font-semibold">{group.category}</dt>
              <dd className="text-muted">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Experience" delay={0.08}>
        <div className="space-y-6">
          {work.map((item) => (
            <div key={item.org}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <p className="text-sm">
                  <span className="font-semibold">{item.title[locale]}</span>
                  <span className="text-muted"> · {item.org}</span>
                </p>
                <span className="shrink-0 font-mono text-xs text-muted">{item.period}</span>
              </div>
              <Bullets items={item.description[locale]} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Projects" delay={0.1}>
        <div className="space-y-6">
          {resumeProjects.map((p) => (
            <div key={p.slug}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <p className="text-sm">
                  <span className="font-semibold">{p.title}</span>
                  <span className="text-xs text-muted"> · {p.tech.join(", ")}</span>
                  {p.links.demo && (
                    <>
                      <span className="text-xs text-muted"> · </span>
                      <a href={p.links.demo} target="_blank" rel="noopener noreferrer" className="text-xs text-muted underline underline-offset-2 hover:text-accent">
                        {p.links.demo.replace(/^https?:\/\//, "")}
                      </a>
                    </>
                  )}
                  {p.links.repo && (
                    <>
                      <span className="text-xs text-muted"> · </span>
                      <a href={p.links.repo} target="_blank" rel="noopener noreferrer" className="text-xs text-muted underline underline-offset-2 hover:text-accent">
                        {p.links.repo.replace(/^https?:\/\//, "")}
                      </a>
                    </>
                  )}
                </p>
                <span className="shrink-0 font-mono text-xs text-muted">{p.year}</span>
              </div>
              <Bullets items={p.highlights![locale]} />
            </div>
          ))}
        </div>
      </Section>

      <div className="grid gap-x-10 sm:grid-cols-[1.6fr_1fr]">
        <Section title="Education" delay={0.12}>
          <div className="space-y-3">
            {education.map((item) => (
              <div key={item.org}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <span className="text-sm font-semibold">{item.org}</span>
                  <span className="shrink-0 font-mono text-xs text-muted">{item.period}</span>
                </div>
                <p className="text-sm text-muted">{item.title[locale]}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Languages" delay={0.14}>
          <div className="space-y-1 text-sm">
            {profile.languages.map(({ lang, level }) => (
              <p key={lang}>
                {lang}: <span className="text-muted">{level}</span>
              </p>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}
