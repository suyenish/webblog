"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GuestbookForm from "./GuestbookForm";
import type { Locale } from "@/lib/i18n";

interface Entry {
  id: number;
  name: string;
  message: string;
  locale: string;
  created_at: string;
}

function formatDate(iso: string, locale: Locale) {
  try {
    return new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" }).format(
      new Date(iso)
    );
  } catch {
    return iso;
  }
}

export default function GuestbookBoard({
  locale,
  initialEntries,
  labels,
}: {
  locale: Locale;
  initialEntries: Entry[];
  labels: {
    nameLabel: string;
    namePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    submitting: string;
    success: string;
    error: string;
    rateLimited: string;
    empty: string;
  };
}) {
  const [entries, setEntries] = useState(initialEntries);

  return (
    <div className="flex flex-col gap-8">
      <GuestbookForm
        locale={locale}
        labels={labels}
        onPosted={(e) => setEntries((prev) => [e, ...prev])}
      />
      {entries.length === 0 ? (
        <p className="text-sm text-muted">{labels.empty}</p>
      ) : (
        <ul className="flex flex-col gap-4">
          <AnimatePresence initial={false}>
            {entries.map((entry) => (
              <motion.li
                key={entry.id}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="rounded-xl border border-border bg-background-alt p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{entry.name}</p>
                  <time className="font-mono text-xs text-muted">
                    {formatDate(entry.created_at, locale)}
                  </time>
                </div>
                <p className="mt-2 whitespace-pre-wrap text-sm text-muted">{entry.message}</p>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
