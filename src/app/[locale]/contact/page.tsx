import { notFound } from "next/navigation";
import { isLocale, getDictionary } from "@/lib/i18n";
import { profile } from "@/content/profile";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import CopyEmailButton from "@/components/CopyEmailButton";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return (
    <div className="mx-auto max-w-2xl px-6 py-24 sm:px-8">
      <Reveal>
        <SectionLabel index="01" label={dict.nav.contact} />
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{dict.contact.heading}</h1>
        <p className="mt-4 text-muted">{dict.contact.subheading}</p>

        <div className="mt-10 rounded-2xl border border-border bg-background-alt p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">{dict.contact.emailLabel}</p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <a href={`mailto:${profile.email}`} className="text-xl font-medium hover:text-accent">
              {profile.email}
            </a>
            <CopyEmailButton
              email={profile.email}
              labels={{ copy: dict.contact.copyEmail, copied: dict.contact.copied }}
            />
          </div>
        </div>

        <div className="mt-8">
          <p className="font-mono text-xs uppercase tracking-wider text-muted">{dict.contact.socialsLabel}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer noopener"
                className="rounded-full border border-border-strong px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
