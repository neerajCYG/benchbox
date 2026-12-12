"use client";

import React from "react";
import { asset } from "@/lib/assets";
import { GraduationCap, Leaf, Sparkles, CheckCircle2, Quote } from "lucide-react";
import {
  FadeIn,
  SectionHeader,
  StaggerContainer,
  StaggerItem,
} from "./MotionPrimitives";

const NUTRITION_PILLARS = [
  {
    icon: GraduationCap,
    title: "Calibrated for Ages 7–18",
    description:
      "Substantial, fulfilling portion sizes engineered specifically to power classroom study hours, school sports, and after-school tuition.",
  },
  {
    icon: Leaf,
    title: "100% Pure Vegetarian",
    description:
      "Complete peace of mind for parents, students, and school administration with strict, exclusively pure-vegetarian kitchen operations.",
  },
  {
    icon: Sparkles,
    title: "Dedicated Jain Meal Option",
    description:
      "Prepared with strict dietary compliance — no onion, garlic, or root vegetables — in completely segregated preparation streams.",
  },
  {
    icon: CheckCircle2,
    title: "Certified Dietary Guidelines",
    description:
      "Balanced meal planning following certified nutritional standards without synthetic food dyes, excess oil, or heavy gravies.",
  },
];

export function NutritionSection() {
  return (
    <section id="nutrition" className="py-20 sm:py-28 bg-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="Formulated for Senior Appetite"
              title="Balanced, Fulfilling & 100% Pure Veg"
              subtitle="Every BenchBox meal is crafted to deliver steady midday energy—wholesome enough to please parents, appetizing enough to come back clean."
            />

            {/* Editorial Quote Banner */}
            <FadeIn delay={0.12} className="mt-7">
              <blockquote className="relative p-5 sm:p-6 rounded-2xl bg-maroon-900 text-cream shadow-lg overflow-hidden">
                <Quote className="w-8 h-8 text-gold-300/35 absolute top-3 right-4" />
                <p className="font-display text-lg sm:text-xl italic leading-relaxed pr-8">
                  &ldquo;The food habits built at early school desks shape the
                  vitality of a lifetime.&rdquo;
                </p>
              </blockquote>
            </FadeIn>

            {/* 4 Nutrition Cards */}
            <StaggerContainer className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {NUTRITION_PILLARS.map((item) => (
                <StaggerItem key={item.title}>
                  <div className="h-full p-5 rounded-2xl bg-sand/65 border border-warm-border hover:bg-sand transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-maroon-900/10 text-maroon-900 flex items-center justify-center mb-3.5">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-maroon-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Right Image — Overhead Stainless Steel Tiffin */}
          <FadeIn className="lg:col-span-5" x={24} y={0}>
            <div className="relative rounded-[28px] overflow-hidden border border-warm-border shadow-[0_24px_60px_rgba(88,17,26,0.14)] bg-white">
              <img
                src={asset("/images/steel-tiffin.jpg")}
                alt="Vibrant pure-vegetarian compartmentalized SS304 stainless steel tiffin box"
                className="w-full h-[460px] sm:h-[560px] object-cover object-center"
              />
              <div className="absolute bottom-4 inset-x-4 p-4 rounded-2xl bg-cream/95 backdrop-blur-md border border-warm-border shadow-md">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gold-700">
                      Zero Synthetic Dyes • Zero Excess Oil
                    </p>
                    <p className="font-display text-base font-bold text-maroon-900 mt-0.5">
                      Nutrient-Dense Compartmentalized Portions
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-maroon-900 text-gold-300 text-xs font-bold shrink-0">
                    Ages 7–18
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
