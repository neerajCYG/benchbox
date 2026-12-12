"use client";

import React from "react";
import { motion } from "framer-motion";
import { EASE_SMOOTH } from "./MotionPrimitives";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="relative pt-32 pb-14 sm:pt-36 sm:pb-16 bg-maroon-900 text-cream overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full border border-gold-300/15 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-gold-300/[0.06] blur-3xl pointer-events-none"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_SMOOTH }}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-gold-300 mb-3"
        >
          <span className="inline-block w-6 h-[1.5px] bg-gold-300" />
          {eyebrow}
          <span className="inline-block w-6 h-[1.5px] bg-gold-300" />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE_SMOOTH }}
          className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] max-w-3xl mx-auto"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: EASE_SMOOTH }}
          className="mt-4 text-base sm:text-lg text-cream/80 max-w-2xl mx-auto leading-relaxed"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}
