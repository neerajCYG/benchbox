"use client";

import React from "react";
import { HeartPulse, Brain, CalendarCheck } from "lucide-react";
import {
  SectionHeader,
  StaggerContainer,
  StaggerItem,
  FadeIn,
} from "./MotionPrimitives";

const RESEARCH_PILLARS = [
  {
    number: "01",
    icon: HeartPulse,
    title: "Lifelong Habits & Pediatric Health",
    tag: "Kyūshoku Standard",
    stat: "Lowest OECD",
    statLabel: "Childhood obesity rate in Japan",
    bullets: [
      {
        label: "OECD Benchmark",
        text: "Japan maintains the lowest childhood obesity rate in the OECD, attributed to structured, warm meals eaten at school desks.",
      },
      {
        label: "Palate Conditioning",
        text: "Diverse, non-repetitive vegetable profiles train young tastebuds, preventing fussy eating and instilling lifelong healthy food habits.",
      },
    ],
  },
  {
    number: "02",
    icon: Brain,
    title: "Academic Performance & Learning Capacity",
    tag: "Cognitive Vitality",
    stat: "Full-Day",
    statLabel: "Sustained afternoon concentration",
    bullets: [
      {
        label: "Elevated Attainment",
        text: "Longitudinal studies prove nutritious daily meals significantly enhance academic performance across the full school year.",
      },
      {
        label: "Cognitive Absorption",
        text: "Balanced midday nutrition directly improves the brain's ability to retain instruction during afternoon periods.",
      },
    ],
  },
  {
    number: "03",
    icon: CalendarCheck,
    title: "Classroom Attendance & Behavior",
    tag: "Measurable Impact",
    stat: "14–15%",
    statLabel: "Drop in sickness-related absences",
    bullets: [
      {
        label: "Fewer Sick Absences",
        text: "Wholesome, hot lunches drive an approximate 14–15% drop in sickness-related student absenteeism.",
      },
      {
        label: "Afternoon Alertness",
        text: "Teachers report immediate gains in classroom attention and a marked reduction in post-lunch behavioral disruptions.",
      },
    ],
  },
];

export function ScienceSection() {
  return (
    <section
      id="science"
      className="py-20 sm:py-28 bg-maroon-900 text-cream relative overflow-hidden"
    >
      {/* Subtle decorative rings */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-32 w-[460px] h-[460px] rounded-full border border-gold-300/10 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 -left-40 w-[520px] h-[520px] rounded-full border border-cream/10 pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Global Precedents"
          title="The Science of Classroom Focus"
          subtitle="Decades of peer-reviewed research demonstrate how warm, balanced school meals drive pediatric health, academic vitality, and classroom conduct."
          align="center"
          dark
        />

        <StaggerContainer className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {RESEARCH_PILLARS.map((pillar) => (
            <StaggerItem key={pillar.number}>
              <div className="h-full flex flex-col p-6 sm:p-7 rounded-3xl bg-maroon-950/55 border border-cream/12 hover:border-gold-300/40 transition-all duration-300 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-gold-300/15 border border-gold-300/30 text-gold-300 flex items-center justify-center">
                    <pillar.icon className="w-5 h-5" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-cream/10 text-gold-300 text-[11px] font-semibold uppercase tracking-wider">
                    {pillar.tag}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-cream leading-snug">
                  {pillar.title}
                </h3>

                {/* Highlight Metric */}
                <div className="mt-5 py-3.5 px-4 rounded-2xl bg-cream/[0.06] border border-cream/10">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-gold-300">
                    {pillar.stat}
                  </p>
                  <p className="text-xs text-cream/75 mt-0.5">
                    {pillar.statLabel}
                  </p>
                </div>

                <div className="mt-5 space-y-3.5 flex-1">
                  {pillar.bullets.map((b) => (
                    <div key={b.label} className="text-sm leading-relaxed">
                      <span className="font-semibold text-gold-300">
                        {b.label}:{" "}
                      </span>
                      <span className="text-cream/85">{b.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn delay={0.2} className="mt-12 text-center">
          <p className="text-xs sm:text-sm tracking-wide text-cream/70">
            Warm midday nutrition transforms afternoon classrooms—from sluggish
            post-lunch hours into peak learning sessions.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
