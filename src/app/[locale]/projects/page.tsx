import { notFound } from "next/navigation";
import { isLocale, getDictionary } from "@/lib/i18n";
import { projects } from "@/content/profile";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import ProjectsExplorer from "@/components/ProjectsExplorer";

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:px-8">
      <Reveal>
        <SectionLabel index="01" label={dict.nav.projects} />
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{dict.projects.heading}</h1>
        <p className="mt-4 max-w-xl text-muted">{dict.projects.subheading}</p>
      </Reveal>
      <div className="mt-10">
        <ProjectsExplorer projects={projects} locale={locale} labels={dict.projects} />
      </div>
    </div>
  );
}
