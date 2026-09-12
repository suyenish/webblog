"use client";

import { useState } from "react";

export default function CopyEmailButton({
  email,
  labels,
}: {
  email: string;
  labels: { copy: string; copied: string };
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  return (
    <button
      onClick={copy}
      className="rounded-full border border-border-strong px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-accent"
    >
      {copied ? labels.copied : labels.copy}
    </button>
  );
}
