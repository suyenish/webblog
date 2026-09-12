"use client";

import { useEffect, useState } from "react";

export default function ViewCounter({
  slug,
  initialViews,
  label,
}: {
  slug: string;
  initialViews: number;
  label: string;
}) {
  const [views, setViews] = useState(initialViews);

  useEffect(() => {
    const key = `webblog_viewed_${slug}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {}
    fetch(`/api/posts/${slug}/view`, { method: "POST" })
      .then((r) => r.json())
      .then((data) => setViews(data.views))
      .catch(() => {});
  }, [slug]);

  return (
    <span className="font-mono text-xs text-muted">
      {views.toLocaleString()} {label}
    </span>
  );
}
