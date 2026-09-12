import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { profile, experience, projects } from "@/content/profile";
import Reveal from "@/components/Reveal";

export default async function ResumePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const loc = locale as "en" | "ko" | "ru";
  const work = experience.filter((e) => e.type === "work");
  const education = experience.filter((e) => e.type === "education");

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:px-8">

      {/* Download button */}
      <div className="mb-8 flex justify-end">
        <a
          href="/resume.tex"
          download="daulet-suienish-resume.tex"
          className="inline-flex items-center gap-2 rounded-full border border-border-strong px-4 py-2 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download .tex
        </a>
      </div>

      {/* Header */}
      <Reveal>
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{profile.name}</h1>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
            <span>{profile.location}</span>
            <span className="text-border-strong">|</span>
            <a href={`mailto:${profile.email}`} className="transition-colors hover:text-accent">{profile.email}</a>
            <span className="text-border-strong">|</span>
            <a href="https://linkedin.com/in/suienish" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">linkedin.com/in/suienish</a>
            <span className="text-border-strong">|</span>
            <a href="https://github.com/suyenish" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">github.com/suyenish</a>
          </div>
        </div>
      </Reveal>

      {/* Summary */}
      <Reveal delay={0.04}>
        <section className="mt-10">
          <h2 className="border-b border-foreground pb-0.5 font-mono text-sm font-bold uppercase tracking-widest">
            Summary
          </h2>
          <p className="mt-4 text-sm text-muted leading-relaxed">{profile.summary}</p>
        </section>
      </Reveal>

      {/* Education */}
      <Reveal delay={0.05}>
        <section className="mt-10">
          <h2 className="border-b border-foreground pb-0.5 font-mono text-sm font-bold uppercase tracking-widest">
            Education
          </h2>
          <div className="mt-4 space-y-5">
            {education.map((item) => (
              <div key={item.org}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-semibold">{item.org}</span>
                  <span className="shrink-0 font-mono text-xs text-muted">{item.period}</span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm italic text-muted">{item.title[loc]}</span>
                </div>
                <ul className="mt-1.5 space-y-0.5">
                  {item.description[loc].map((point, i) => (
                    <li key={i} className="flex gap-2 text-sm text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Experience */}
      <Reveal delay={0.08}>
        <section className="mt-10">
          <h2 className="border-b border-foreground pb-0.5 font-mono text-sm font-bold uppercase tracking-widest">
            Experience
          </h2>
          <div className="mt-4 space-y-6">
            {work.map((item) => (
              <div key={item.org}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-semibold">{item.org}</span>
                  <span className="shrink-0 font-mono text-xs text-muted">{item.period}</span>
                </div>
                <span className="text-sm italic text-muted">{item.title[loc]}</span>
                <ul className="mt-1.5 space-y-0.5">
                  {item.description[loc].map((point, i) => (
                    <li key={i} className="flex gap-2 text-sm text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Projects */}
      <Reveal delay={0.11}>
        <section className="mt-10">
          <h2 className="border-b border-foreground pb-0.5 font-mono text-sm font-bold uppercase tracking-widest">
            Projects
          </h2>
          <div className="mt-4 space-y-5">
            {/* Portfolio entry (hardcoded) */}
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-semibold">Personal Portfolio &amp; Blog</span>
                  <span className="text-xs text-muted">— Next.js 16, TypeScript, Neon Postgres, Upstash Redis, Vercel</span>
                </div>
                <span className="shrink-0 font-mono text-xs text-muted">2026</span>
              </div>
              <ul className="mt-1.5 space-y-0.5">
                {[
                  "Built a multilingual portfolio and blog in English, Korean, and Russian, including project showcases, a resume page, and a guestbook.",
                  "Implemented persistent blog post views and likes, along with guestbook functionality using Neon serverless Postgres.",
                  "Added distributed rate limiting with an Upstash Redis sliding window to protect the guestbook API across serverless instances.",
                  "Deployed the application to Vercel with a custom domain, using the Next.js App Router for static and dynamic routes.",
                ].map((point, i) => (
                  <li key={i} className="flex gap-2 text-sm text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Filtered projects from profile */}
            {projects.filter((p) => p.slug === "parkinsons-mri-detection").map((p) => (
              <div key={p.slug}>
                <div className="flex items-baseline justify-between gap-4">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="font-semibold">{p.title}</span>
                    <span className="text-xs text-muted">— {p.tech.join(", ")}</span>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-muted">{p.year}</span>
                </div>
                <ul className="mt-1.5 space-y-0.5">
                  {p.description[loc].split(". ").filter(Boolean).slice(0, 2).map((point, i) => (
                    <li key={i} className="flex gap-2 text-sm text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
                      <span>{point.endsWith(".") ? point : point + "."}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Skills */}
      <Reveal delay={0.14}>
        <section className="mt-10">
          <h2 className="border-b border-foreground pb-0.5 font-mono text-sm font-bold uppercase tracking-widest">
            Technical Skills
          </h2>
          <div className="mt-4 space-y-1">
            {profile.skills.map((group) => (
              <div key={group.category} className="flex gap-2 text-sm">
                <span className="shrink-0 font-semibold">{group.category}:</span>
                <span className="text-muted">{group.items.join(", ")}</span>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

    </div>
  );
}
