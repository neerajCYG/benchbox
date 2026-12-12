"use client";

import React, { useRef } from "react";
import { asset } from "@/lib/assets";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Award,
  Clock,
  Leaf,
  ShieldCheck,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { EASE_SMOOTH } from "./MotionPrimitives";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative min-h-[96vh] flex flex-col justify-center pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden bg-cream"
    >
      {/* Subtle bokeh background texture from PDF */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center opacity-35 pointer-events-none"
        style={{ backgroundImage: `url('${asset("/images/bokeh-bg.jpg")}')` }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-cream/85 via-cream/75 to-cream pointer-events-none"
      />
      {/* Warm radial glow accents */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-maroon-900/[0.05] blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-gold-700/[0.08] blur-3xl pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Top Opening Brand Header — Brand Name + Tagline right at top */}
        <motion.div
          style={{ y: textY }}
          className="text-center max-w-4xl mx-auto mb-10 sm:mb-14"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_SMOOTH }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-maroon-900/[0.07] border border-maroon-900/15 text-maroon-900 text-xs font-semibold tracking-[0.16em] uppercase mb-5"
          >
            <Award className="w-3.5 h-3.5 text-gold-700" />
            Startup India Recognized • Delhi NCR
          </motion.div>

          {/* Brand Name at the top */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_SMOOTH }}
          >
            <p className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-maroon-900">
              BenchBox
            </p>
            {/* Tagline directly below Brand Name */}
            <p className="mt-2 inline-flex items-center gap-2.5 text-sm sm:text-base md:text-lg font-medium tracking-[0.18em] uppercase text-gold-700">
              <span className="w-6 sm:w-10 h-[1.5px] bg-gold-700/70" />
              Better Breaks, Bold Beginnings.
              <span className="w-6 sm:w-10 h-[1.5px] bg-gold-700/70" />
            </p>
          </motion.div>

          {/* Larger Dominant Highlight Phrase */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: EASE_SMOOTH }}
            className="mt-7 sm:mt-9 font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold leading-[1.09] tracking-tight text-maroon-900"
          >
            &ldquo;You get them ready for school.{" "}
            <span className="relative inline-block text-maroon-700">
              BenchBox gets their lunch ready.
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.65, ease: EASE_SMOOTH }}
                className="absolute -bottom-1.5 left-0 right-0 h-[4px] sm:h-[5px] bg-gradient-to-r from-gold-700 via-gold-300 to-gold-700 rounded-full origin-left"
              />
            </span>
            &rdquo;
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: EASE_SMOOTH }}
            className="mt-6 sm:mt-7 text-base sm:text-lg md:text-xl text-ink/80 max-w-2xl mx-auto leading-relaxed"
          >
            Fueling academic &amp; daily vitality for Senior &amp; Higher
            Secondary students (ages 7–18) with naturally warm, 100% pure
            vegetarian meals delivered right before the lunch bell.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.42, ease: EASE_SMOOTH }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5"
          >
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-maroon-900 text-cream font-semibold text-base shadow-[0_12px_30px_rgba(88,17,26,0.25)] hover:bg-maroon-800 hover:-translate-y-0.5 transition-all"
            >
              Partner With BenchBox
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/how-it-works"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-sand/85 border border-warm-border text-maroon-900 font-semibold text-base hover:bg-oat transition-all"
            >
              Explore How It Works
            </Link>
          </motion.div>
        </motion.div>

        {/* Visual Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.48, ease: EASE_SMOOTH }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="relative rounded-[28px] overflow-hidden border border-warm-border shadow-[0_24px_70px_rgba(88,17,26,0.16)] bg-sand aspect-[16/10] sm:aspect-[16/9]">
            <motion.img
              style={{ y: imgY }}
              src={asset("/images/students-lunch.jpg")}
              alt="Students enjoying warm pure-vegetarian BenchBox meals in stainless steel tiffins"
              className="w-full h-[115%] object-cover object-center -mt-[5%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/75 via-maroon-950/15 to-transparent" />

            {/* Floating Highlights Bar on bottom of hero showcase */}
            <div className="absolute bottom-4 inset-x-4 sm:bottom-6 sm:inset-x-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-4">
              {[
                {
                  icon: Leaf,
                  title: "100% Pure Veg & Jain",
                  desc: "Segregated Jain prep streams",
                },
                {
                  icon: Clock,
                  title: "30–35 Min Pre-Bell",
                  desc: "Arrives naturally warm",
                },
                {
                  icon: ShieldCheck,
                  title: "Food-Grade SS304 Steel",
                  desc: "Zero plastic, FSSAI certified",
                },
              ].map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.72 + idx * 0.1,
                    duration: 0.55,
                    ease: EASE_SMOOTH,
                  }}
                  className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-cream/92 backdrop-blur-md border border-warm-border/70 shadow-sm"
                >
                  <div className="w-9 h-9 rounded-xl bg-maroon-900 text-gold-300 flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold text-maroon-900 truncate">
                      {item.title}
                    </p>
                    <p className="text-[11px] sm:text-xs text-ink/75 truncate">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Floating badge top-right */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.85, duration: 0.5, ease: EASE_SMOOTH }}
            className="hidden md:flex items-center gap-2.5 absolute -top-5 -right-4 px-4 py-2.5 rounded-2xl bg-maroon-900 text-cream shadow-xl border border-gold-300/30"
          >
            <Sparkles className="w-4 h-4 text-gold-300" />
            <span className="text-xs font-semibold tracking-wide">
              Zero Campus Burden • Turnkey Model
            </span>
          </motion.div>
        </motion.div>

        {/* Scroll down indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="mt-10 flex justify-center"
        >
          <a
            href="#midday-reality"
            className="inline-flex flex-col items-center gap-1 text-xs font-medium tracking-widest uppercase text-maroon-900/60 hover:text-maroon-900 transition-colors"
          >
            Scroll to explore
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="w-4 h-4" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
