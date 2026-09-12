"use client";

import { useRef } from "react";
import type { MouseEvent, ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";

interface Props {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  dark?: boolean;
  className?: string;
}

export default function MagneticButton({
  href,
  children,
  variant = "solid",
  dark = false,
  className = "",
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 20, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 300, damping: 20, mass: 0.5 });

  function onMouseMove(e: MouseEvent<HTMLAnchorElement>) {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover)").matches) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.35);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.35);
  }
  function onMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors";
  const solid = dark
    ? "bg-[#7c5cff] text-white hover:bg-[#6a48f2]"
    : "bg-accent text-accent-foreground hover:opacity-90";
  const outline = dark
    ? "border border-white/25 text-white hover:border-white/60"
    : "border border-border-strong text-foreground hover:border-accent hover:text-accent";

  return (
    <motion.span style={{ x: sx, y: sy }} className="inline-block">
      <Link
        ref={ref}
        href={href}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className={`${base} ${variant === "solid" ? solid : outline} ${className}`}
      >
        {children}
      </Link>
    </motion.span>
  );
}
