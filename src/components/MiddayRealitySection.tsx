"use client";

import React from "react";
import { asset } from "@/lib/assets";
import { AlarmClock, ThermometerSnowflake, BatteryLow } from "lucide-react";
import {
  FadeIn,
  SectionHeader,
  StaggerContainer,
  StaggerItem,
} from "./MotionPrimitives";

const REALITY_POINTS = [
  {
    icon: AlarmClock,
    badge: "5:30 – 6:30 AM",
    title: "The Morning Rush",
    description:
      "Parents balance hectic schedules with hasty tiffin prep. Severe time constraints limit daily culinary variety, leading to repetitive menus and student lunch fatigue.",
  },
  {
    icon: ThermometerSnowflake,
    badge: "By 10:30 AM",
    title: "The 4-Hour Freshness Gap",
    description:
      "Food prepared 3–4 hours earlier loses fresh warmth, crispness, and texture — resulting in half-eaten lunches and significant daily food waste.",
  },
  {
    icon: BatteryLow,
    badge: "Afternoon Slump",
    title: "Canteen & Energy Impact",
    description:
      "Students turn to unstandardized, high-sodium canteen snacks. Heavy, processed carbs cause afternoon drowsiness and sharp drops in classroom attention during critical learning hours.",
  },
];

export function MiddayRealitySection() {
  return (
    <section
      id="midday-reality"
      className="py-20 sm:py-28 bg-sand/65 border-y border-warm-border/70 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Visual — 5:47 AM Morning Rush */}
          <FadeIn className="lg:col-span-5 relative" x={-24} y={0}>
            <div className="relative rounded-[26px] overflow-hidden border border-warm-border shadow-[0_20px_55px_rgba(88,17,26,0.14)] bg-cream">
              <img
                src={asset("/images/morning-rush.jpg")}
                alt="Mother packing school tiffins during the 5:47 AM morning rush"
                className="w-full h-[420px] sm:h-[520px] object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon-950/70 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-maroon-900/90 backdrop-blur-md text-gold-300 text-xs font-bold tracking-wider uppercase border border-gold-300/25">
                5:47 AM • Every School Morning
              </div>
              <div className="absolute bottom-5 inset-x-5 text-cream">
                <p className="font-display text-xl font-bold leading-snug">
                  Prepared at dawn. Eaten cold four hours later.
                </p>
                <p className="text-xs sm:text-sm text-cream/80 mt-1">
                  It&apos;s time to close the 4-hour tiffin freshness gap.
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Right Content */}
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="The Midday Reality"
              title="Rushed Mornings & The 4-Hour Tiffin Gap"
              subtitle="Even with the best intentions at home, early-morning cooking and long transit hours strip school lunches of their warmth, nutrition, and appeal."
            />

            <StaggerContainer className="mt-9 space-y-4">
              {REALITY_POINTS.map((point) => (
                <StaggerItem key={point.title}>
                  <div className="group p-5 sm:p-6 rounded-2xl bg-cream border border-warm-border hover:border-maroon-900/35 shadow-[0_6px_22px_rgba(88,17,26,0.04)] hover:shadow-[0_14px_34px_rgba(88,17,26,0.09)] transition-all duration-300 flex gap-4 sm:gap-5 items-start">
                    <div className="w-12 h-12 rounded-2xl bg-maroon-900 text-gold-300 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <point.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-lg sm:text-xl font-bold text-maroon-900">
                          {point.title}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full bg-oat text-gold-700 text-[11px] font-bold tracking-wide uppercase">
                          {point.badge}
                        </span>
                      </div>
                      <p className="mt-2 text-sm sm:text-base text-ink/80 leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
