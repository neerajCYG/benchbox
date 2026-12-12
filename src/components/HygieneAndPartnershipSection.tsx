"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Sparkles,
  FlaskConical,
  Wheat,
  BugOff,
  BadgeCheck,
  MessageSquareHeart,
  Headphones,
  BarChart3,
  RefreshCw,
  Building,
  Smile,
  Trophy,
} from "lucide-react";
import {
  SectionHeader,
  FadeIn,
  StaggerContainer,
  StaggerItem,
} from "./MotionPrimitives";

const HYGIENE_SOPS = [
  {
    icon: FlaskConical,
    title: "Zero Synthetic Dyes",
    desc: "100% free of artificial colorings and chemical flavor enhancers.",
  },
  {
    icon: Wheat,
    title: "Zero Adulteration",
    desc: "Enterprise procurement of unadulterated dairy, pulses, and farm-fresh produce from verified suppliers.",
  },
  {
    icon: BugOff,
    title: "Scheduled Pest Control",
    desc: "Documented, recurring pest control across all kitchen, storage, and packaging zones.",
  },
  {
    icon: BadgeCheck,
    title: "FSSAI Certified",
    desc: "Full regulatory compliance, daily sanitization routines, and mandatory protective kitchen wear.",
  },
];

const FEEDBACK_STEPS = [
  {
    step: "1",
    icon: MessageSquareHeart,
    title: "Weekly Student Ratings",
    desc: "Quick digital ratings capture taste preferences; unpopular dishes are immediately re-engineered or replaced.",
  },
  {
    step: "2",
    icon: Headphones,
    title: "Parent Communication Desk",
    desc: "Direct feedback channel for portion sizing, satisfaction, and special dietary inquiries.",
  },
  {
    step: "3",
    icon: BarChart3,
    title: "Weekly Data Analysis",
    desc: "Real plate clearance data drives menu decisions — never kitchen guesswork.",
  },
  {
    step: "4",
    icon: RefreshCw,
    title: "Menu Calibration",
    desc: "Menus evolve dynamically each week based on aggregated student & parent feedback.",
  },
];

const PARTNERSHIP_BENEFITS = [
  {
    icon: Building,
    title: "School Relief",
    subtitle: "Zero operational burden",
    desc: "Independent turnkey model: BenchBox manages all cooking, logistics, distribution, and container collection.",
  },
  {
    icon: Smile,
    title: "Student Wellness",
    subtitle: "Fresh meals, better nourishment",
    desc: "Tangible family relief—eliminating 5:30 AM kitchen stress for busy parent communities while energizing students.",
  },
  {
    icon: Trophy,
    title: "Institutional Standing",
    subtitle: "Modern, forward-thinking campus care",
    desc: "Positions your institution at the forefront of modern student wellness and holistic educational excellence.",
  },
];

export function HygieneAndPartnershipSection() {
  const [distributionOption, setDistributionOption] = useState<"A" | "B">("A");

  return (
    <section id="hygiene" className="py-20 sm:py-28 bg-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Part 1: Packaging & Hygiene */}
        <SectionHeader
          eyebrow="Zero-Tolerance Hygiene Standards"
          title="Superior Packaging & Enterprise SOPs"
          subtitle="Every touchpoint—from raw ingredient sourcing to sealed stainless-steel delivery—adheres to strict institutional hygiene protocols."
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* SS304 Steel Boxes Card */}
          <FadeIn className="lg:col-span-6">
            <div className="h-full p-6 sm:p-8 rounded-3xl bg-maroon-900 text-cream shadow-lg flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-300/15 border border-gold-300/30 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  100% Plastic-Free Food Contact
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
                  Food-Grade SS304 Steel Boxes
                </h3>
                <p className="mt-3 text-cream/85 leading-relaxed text-sm sm:text-base">
                  Durable, 100% odorless, hygienic, and completely free of
                  harmful coatings. Housed inside multi-layered insulated outer
                  cases for superior heat retention and leak-proof spill
                  protection.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-cream/15 grid grid-cols-3 gap-3 text-center">
                {[
                  { val: "SS304", lab: "Food-Grade Steel" },
                  { val: "100%", lab: "Leak-Proof Seal" },
                  { val: "0%", lab: "Plastic Contact" },
                ].map((stat) => (
                  <div key={stat.lab} className="p-3 rounded-2xl bg-maroon-950/50">
                    <p className="font-display text-lg sm:text-xl font-bold text-gold-300">
                      {stat.val}
                    </p>
                    <p className="text-[11px] text-cream/75 mt-0.5">
                      {stat.lab}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Flexible Campus Distribution Interactive Card */}
          <FadeIn delay={0.1} className="lg:col-span-6">
            <div className="h-full p-6 sm:p-8 rounded-3xl bg-sand/75 border border-warm-border flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold-700">
                  Tailored to Campus Security Policies
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-maroon-900 mt-1.5">
                  Flexible Campus Distribution
                </h3>

                {/* Toggle Buttons */}
                <div className="mt-5 inline-flex p-1 rounded-full bg-cream border border-warm-border">
                  <button
                    type="button"
                    onClick={() => setDistributionOption("A")}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      distributionOption === "A"
                        ? "bg-maroon-900 text-cream shadow-sm"
                        : "text-ink/75 hover:text-maroon-900"
                    }`}
                  >
                    Option A: Security Gate Drop
                  </button>
                  <button
                    type="button"
                    onClick={() => setDistributionOption("B")}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      distributionOption === "B"
                        ? "bg-maroon-900 text-cream shadow-sm"
                        : "text-ink/75 hover:text-maroon-900"
                    }`}
                  >
                    Option B: Accompanied Entry
                  </button>
                </div>

                <motion.div
                  key={distributionOption}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5 p-5 rounded-2xl bg-cream border border-warm-border"
                >
                  {distributionOption === "A" ? (
                    <>
                      <p className="font-display font-bold text-lg text-maroon-900">
                        Security Gate Drop
                      </p>
                      <p className="mt-1.5 text-sm sm:text-base text-ink/80 leading-relaxed">
                        Bulk batch crates are delivered directly to campus gate
                        security 30–35 minutes prior to the bell for seamless
                        internal school handling.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="font-display font-bold text-lg text-maroon-900">
                        Staff-Accompanied Campus Entry
                      </p>
                      <p className="mt-1.5 text-sm sm:text-base text-ink/80 leading-relaxed">
                        Verified BenchBox personnel enter campus accompanied by
                        school staff—delivering directly to classrooms up to 5th
                        standard, and to common corridor points for senior
                        classes.
                      </p>
                    </>
                  )}
                </motion.div>
              </div>
              <p className="mt-4 text-xs text-slate-700 font-medium flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-gold-700" />
                Zero classroom disruption under either distribution model.
              </p>
            </div>
          </FadeIn>
        </div>

        {/* 4 Enterprise Hygiene SOPs */}
        <StaggerContainer className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HYGIENE_SOPS.map((sop) => (
            <StaggerItem key={sop.title}>
              <div className="h-full p-5 rounded-2xl bg-sand/55 border border-warm-border hover:bg-sand transition-colors">
                <div className="w-10 h-10 rounded-xl bg-maroon-900/10 text-maroon-900 flex items-center justify-center mb-3.5">
                  <sop.icon className="w-5 h-5" />
                </div>
                <h4 className="font-display text-base font-bold text-maroon-900">
                  {sop.title}
                </h4>
                <p className="mt-1.5 text-sm text-ink/80 leading-relaxed">
                  {sop.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Part 2: Continuous Feedback Loop & Institutional Partnership */}
        <div className="mt-24 pt-20 border-t border-warm-border">
          <SectionHeader
            eyebrow="Institutional Partnership"
            title="The Continuous Feedback Loop"
            subtitle="Empowering young minds with fresh, wholesome midday dining—partnering for a brighter, better-nourished classroom."
            align="center"
          />

          {/* 4-Step Feedback Architecture */}
          <StaggerContainer className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEEDBACK_STEPS.map((f) => (
              <StaggerItem key={f.step}>
                <div className="h-full p-6 rounded-2xl bg-sand/65 border border-warm-border relative overflow-hidden">
                  <span className="font-display text-5xl font-bold text-maroon-900/[0.08] absolute top-2 right-4">
                    0{f.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-maroon-900 text-gold-300 flex items-center justify-center mb-4">
                    <f.icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-display text-lg font-bold text-maroon-900">
                    {f.title}
                  </h4>
                  <p className="mt-2 text-sm text-ink/80 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* 3 Institutional Outcome Cards */}
          <StaggerContainer className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PARTNERSHIP_BENEFITS.map((b) => (
              <StaggerItem key={b.title}>
                <div className="h-full p-6 sm:p-7 rounded-3xl bg-cream border-2 border-maroon-900/15 hover:border-maroon-900/40 shadow-sm transition-all">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-oat text-maroon-900 flex items-center justify-center">
                      <b.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display text-lg font-bold text-maroon-900 leading-tight">
                        {b.title}
                      </h4>
                      <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                        {b.subtitle}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-ink/80 leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
