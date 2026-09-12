"use client";

import { motion } from "framer-motion";
import NetworkBackground from "./NetworkBackground";
import MagneticButton from "./MagneticButton";
import type { Locale, Dictionary } from "@/lib/i18n";

export default function Hero({
  locale,
  dict,
  name,
}: {
  locale: Locale;
  dict: Dictionary;
  name: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-[#232030] bg-[#08070c] text-[#f4f2f8]">
      <NetworkBackground className="absolute inset-0 h-full w-full opacity-80" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#08070c]" />
      <div className="relative mx-auto flex min-h-[85vh] max-w-5xl flex-col justify-center px-6 py-28 sm:px-8">
        <p className="typewriter font-mono text-sm uppercase tracking-[0.25em] text-[#a99cff]">
          {`> ${dict.hero.eyebrow}`}
        </p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl"
        >
          {dict.hero.greeting} <span className="text-[#7c5cff]">{name}</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 max-w-xl text-lg text-[#c9c5d6]"
        >
          {dict.hero.pitch}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <MagneticButton href={`/${locale}/projects`} variant="solid" dark>
            {dict.hero.ctaProjects}
          </MagneticButton>
          <MagneticButton href={`/${locale}/contact`} variant="outline" dark>
            {dict.hero.ctaContact}
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
