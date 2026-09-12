"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import type { Locale } from "@/lib/i18n";

interface Entry {
  id: number;
  name: string;
  message: string;
  locale: string;
  created_at: string;
}

export default function GuestbookForm({
  locale,
  labels,
  onPosted,
}: {
  locale: Locale;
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
  };
  onPosted: (entry: Entry) => void;
}) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !message.trim() || status === "sending") return;
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message, locale }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(res.status === 429 ? labels.rateLimited : data.error || labels.error);
        setStatus("error");
        return;
      }
      onPosted(data);
      setName("");
      setMessage("");
      setStatus("done");
      setTimeout(() => setStatus("idle"), 2500);
    } catch {
      setErrorMsg(labels.error);
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border border-border bg-background-alt p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm">
          {labels.nameLabel}
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={labels.namePlaceholder}
            maxLength={60}
            required
            className="rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-accent"
          />
        </label>
        <div className="hidden sm:block" />
        <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
          {labels.messageLabel}
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={labels.messagePlaceholder}
            maxLength={500}
            required
            rows={3}
            className="resize-none rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-accent"
          />
        </label>
      </div>
      <div className="mt-4 flex items-center gap-4">
        <motion.button
          whileTap={{ scale: 0.96 }}
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {status === "sending" ? labels.submitting : labels.submit}
        </motion.button>
        {status === "done" && <span className="text-sm text-accent-3">{labels.success}</span>}
        {status === "error" && <span className="text-sm text-accent-2">{errorMsg}</span>}
      </div>
    </form>
  );
}
