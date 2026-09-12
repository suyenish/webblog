"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function getVisitorId(): string {
  const key = "webblog_visitor_id";
  try {
    let id = localStorage.getItem(key);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(key, id);
    }
    return id;
  } catch {
    return "anonymous";
  }
}

export default function LikeButton({
  slug,
  initialLikes,
  labels,
}: {
  slug: string;
  initialLikes: number;
  labels: { like: string; liked: string };
}) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const visitorId = getVisitorId();
    fetch(`/api/posts/${slug}/like?visitorId=${encodeURIComponent(visitorId)}`)
      .then((r) => r.json())
      .then((data) => {
        setLikes(data.likes);
        setLiked(data.liked);
      })
      .catch(() => {});
  }, [slug]);

  async function toggleLike() {
    if (pending) return;
    setPending(true);
    const visitorId = getVisitorId();
    const nextLiked = !liked;
    setLiked(nextLiked);
    setLikes((n) => n + (nextLiked ? 1 : -1));
    try {
      const res = await fetch(`/api/posts/${slug}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visitorId }),
      });
      const data = await res.json();
      setLikes(data.likes);
      setLiked(data.liked);
    } catch {
      setLiked(!nextLiked);
      setLikes((n) => n - (nextLiked ? 1 : -1));
    } finally {
      setPending(false);
    }
  }

  return (
    <motion.button
      onClick={toggleLike}
      whileTap={{ scale: 0.92 }}
      aria-pressed={liked}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
        liked
          ? "border-accent bg-accent/10 text-accent"
          : "border-border text-muted hover:border-accent hover:text-accent"
      }`}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill={liked ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
      </svg>
      {liked ? labels.liked : labels.like}
      <span className="font-mono text-xs opacity-70">{likes}</span>
    </motion.button>
  );
}
