import Link from "next/link";
import { profile } from "@/content/profile";
import type { Locale, Dictionary } from "@/lib/i18n";

export default function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-sm">{profile.name}</p>
          <p className="mt-1 text-xs text-muted">
            © {year} {profile.name}. {dict.footer.rights}
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noreferrer noopener"
              className="text-xs text-muted transition-colors hover:text-accent"
            >
              {s.label}
            </a>
          ))}
          <Link
            href={`/${locale}/contact`}
            className="text-xs text-muted transition-colors hover:text-accent"
          >
            {dict.nav.contact}
          </Link>
        </div>
      </div>
      <p className="border-t border-border px-6 py-4 text-center font-mono text-[11px] text-muted-2">
        {dict.footer.builtWith}
      </p>
    </footer>
  );
}
