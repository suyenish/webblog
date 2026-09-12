import { notFound } from "next/navigation";
import { isLocale, getDictionary } from "@/lib/i18n";
import { getDb, initDb } from "@/lib/db";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import GuestbookBoard from "@/components/GuestbookBoard";

interface EntryRow {
  id: number;
  name: string;
  message: string;
  locale: string;
  created_at: string;
}

export default async function GuestbookPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  await initDb();
  const sql = getDb();
  const entries = await sql`
    SELECT id, name, message, locale, created_at FROM guestbook ORDER BY id DESC LIMIT 50
  ` as EntryRow[];

  return (
    <div className="mx-auto max-w-2xl px-6 py-24 sm:px-8">
      <Reveal>
        <SectionLabel index="01" label={dict.nav.guestbook} />
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{dict.guestbook.heading}</h1>
        <p className="mt-4 text-muted">{dict.guestbook.subheading}</p>
      </Reveal>

      <div className="mt-10">
        <GuestbookBoard locale={locale} initialEntries={entries} labels={dict.guestbook} />
      </div>
    </div>
  );
}
