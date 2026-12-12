"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ChefHat,
  Truck,
  Clock,
  DoorOpen,
  RotateCcw,
  Flame,
  MapPin,
  Building2,
} from "lucide-react";
import {
  SectionHeader,
  StaggerContainer,
  StaggerItem,
  FadeIn,
} from "./MotionPrimitives";

const LIFECYCLE_STEPS = [
  {
    step: 1,
    icon: ChefHat,
    title: "Fresh Morning Kitchen Prep",
    detail: "Off-site central commercial kitchen",
    description:
      "100% of culinary preparation is handled off-site in our FSSAI-certified central kitchen. Zero school cooking staff, utilities, or gas lines required.",
  },
  {
    step: 2,
    icon: Truck,
    title: "Insulated Warm Campus Transit",
    detail: "Multi-layer thermal carriers",
    description:
      "Freshly cooked SS304 steel boxes are sealed in multi-layered insulated thermal carriers that preserve natural warmth without reheating.",
  },
  {
    step: 3,
    icon: Clock,
    title: "Punctual Arrival",
    detail: "30–35 minutes prior to bell",
    description:
      "Dedicated fleet vehicles reach campus gates strictly 30–35 minutes before the lunch bell, ensuring orderly receiving with zero hallway rush.",
  },
  {
    step: 4,
    icon: DoorOpen,
    title: "Gate Drop or Accompanied Entry",
    detail: "Flexible school-first handover",
    description:
      "Schools choose between Security Gate Drop in bulk batch crates or verified BenchBox personnel entering accompanied by school staff.",
  },
  {
    step: 5,
    icon: RotateCcw,
    title: "Post-Lunch Box Retrieval",
    detail: "Campus left spotlessly clean",
    description:
      "After lunch recess, the BenchBox team retrieves all used SS304 containers promptly—leaving classrooms and corridors spotless.",
  },
];

const DELIVERY_PILLARS = [
  {
    icon: Building2,
    badge: "01",
    title: "Zero Campus Burden",
    description:
      "100% off-site cooking, logistics, and post-lunch retrieval. Zero school kitchen space, cooking staff, or electrical plugs needed.",
  },
  {
    icon: Flame,
    badge: "02",
    title: "Naturally Warm Without Reheating",
    description:
      "Food arrives naturally warm inside multi-layer insulated thermal carriers—zero dependency on school microwaves or warming ovens.",
  },
  {
    icon: MapPin,
    badge: "03",
    title: "Hyper-Local Route Mapping",
    description:
      "Route-mapped vehicles dedicated to specific institutional corridors guarantee down-to-the-minute punctuality across Delhi NCR.",
  },
];

export function LifecycleSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="lifecycle"
      className="py-20 sm:py-28 bg-cream relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Seamless Daily Execution"
          title="The BenchBox Service Lifecycle"
          subtitle="A zero-burden service cycle engineered around strict school timetables—from fresh morning kitchen prep to post-lunch container retrieval."
          align="center"
        />

        {/* Interactive 5-Step Flow */}
        <FadeIn delay={0.1} className="mt-14">
          <div className="relative">
            {/* Connector line on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-[8%] right-[8%] h-[2px] bg-warm-border"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {LIFECYCLE_STEPS.map((item, idx) => {
                const isActive = activeStep === idx;
                return (
                  <motion.button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    whileHover={{ y: -4 }}
                    className={`relative text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer focus:outline-none ${
                      isActive
                        ? "bg-maroon-900 text-cream border-maroon-900 shadow-[0_16px_40px_rgba(88,17,26,0.22)]"
                        : "bg-sand/60 text-ink border-warm-border hover:bg-sand hover:border-maroon-900/30"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-sm border ${
                          isActive
                            ? "bg-gold-300 text-maroon-950 border-gold-300"
                            : "bg-cream text-maroon-900 border-maroon-900/25"
                        }`}
                      >
                        {item.step}
                      </span>
                      <item.icon
                        className={`w-5 h-5 ${
                          isActive ? "text-gold-300" : "text-maroon-900/70"
                        }`}
                      />
                    </div>
                    <h3
                      className={`font-display text-base font-bold leading-snug ${
                        isActive ? "text-cream" : "text-maroon-900"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-1.5 text-xs ${
                        isActive ? "text-gold-300" : "text-gold-700"
                      } font-medium`}
                    >
                      {item.detail}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Active Step Detail Card */}
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-6 p-6 sm:p-7 rounded-2xl bg-sand/80 border border-warm-border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold-700">
                Step {LIFECYCLE_STEPS[activeStep].step} of 5 •{" "}
                {LIFECYCLE_STEPS[activeStep].detail}
              </span>
              <h4 className="font-display text-xl font-bold text-maroon-900 mt-1">
                {LIFECYCLE_STEPS[activeStep].title}
              </h4>
              <p className="text-sm sm:text-base text-ink/80 mt-1.5 max-w-3xl leading-relaxed">
                {LIFECYCLE_STEPS[activeStep].description}
              </p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveStep(
                    (prev) =>
                      (prev - 1 + LIFECYCLE_STEPS.length) %
                      LIFECYCLE_STEPS.length
                  )
                }
                className="px-4 py-2 rounded-full border border-warm-border bg-cream text-maroon-900 text-xs font-semibold hover:bg-oat transition-colors"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveStep((prev) => (prev + 1) % LIFECYCLE_STEPS.length)
                }
                className="px-4 py-2 rounded-full bg-maroon-900 text-cream text-xs font-semibold hover:bg-maroon-800 transition-colors"
              >
                Next Step
              </button>
            </div>
          </motion.div>
        </FadeIn>

        {/* Punctual Warm Delivery Pillars */}
        <StaggerContainer className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {DELIVERY_PILLARS.map((item) => (
            <StaggerItem key={item.title}>
              <div className="h-full p-6 sm:p-7 rounded-3xl bg-cream border border-warm-border shadow-[0_8px_28px_rgba(88,17,26,0.05)] hover:shadow-[0_16px_40px_rgba(88,17,26,0.1)] transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-maroon-900 text-gold-300 flex items-center justify-center">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="font-display text-2xl font-bold text-warm-border">
                    {item.badge}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-maroon-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-ink/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
