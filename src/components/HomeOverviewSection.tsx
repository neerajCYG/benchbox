"use client";

import React from "react";
import Link from "next/link";
import {
  Leaf,
  Truck,
  Utensils,
  Users,
  ArrowRight,
  Mail,
} from "lucide-react";
import {
  SectionHeader,
  StaggerContainer,
  StaggerItem,
  FadeIn,
} from "./MotionPrimitives";

const EXPLORE_CARDS = [
  {
    href: "/nutrition",
    icon: Leaf,
    eyebrow: "Nutrition & Science",
    title: "Formulated for Ages 7–18",
    desc: "100% pure vegetarian meals, dedicated Jain streams, and global Kyūshoku research behind classroom focus.",
    cta: "Explore Nutrition & Science",
  },
  {
    href: "/how-it-works",
    icon: Truck,
    eyebrow: "Lifecycle & Hygiene",
    title: "Zero-Burden Daily Execution",
    desc: "5-step turnkey delivery 30–35 min before the bell, SS304 steel boxes, FSSAI SOPs, and post-lunch retrieval.",
    cta: "See How It Works",
  },
  {
    href: "/menu",
    icon: Utensils,
    eyebrow: "Zero Repetition",
    title: "3-Week Dynamic Menu",
    desc: "Explore our rotating North, South, East, West & global pure-veg meals powered by seasonal produce and student ratings.",
    cta: "Preview 3-Week Menu",
  },
  {
    href: "/about",
    icon: Users,
    eyebrow: "Leadership & Kitchen",
    title: "Behind BenchBox",
    desc: "Meet our founders and accept our open invitation to tour our central commercial kitchen in New Delhi.",
    cta: "Meet the Team",
  },
];

export function HomeOverviewSection() {
  return (
    <section className="py-20 sm:py-24 bg-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Explore BenchBox"
          title="Everything Schools & Parents Need to Know"
          subtitle="Dive into each pillar of our turnkey school meal program without endless scrolling."
          align="center"
        />

        <StaggerContainer className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPLORE_CARDS.map((card) => (
            <StaggerItem key={card.href}>
              <Link
                href={card.href}
                className="group h-full p-6 sm:p-8 rounded-3xl bg-sand/65 border border-warm-border hover:border-maroon-900/40 hover:bg-sand shadow-[0_8px_28px_rgba(88,17,26,0.04)] hover:shadow-[0_16px_42px_rgba(88,17,26,0.1)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-maroon-900 text-gold-300 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <card.icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold-700">
                      {card.eyebrow}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-maroon-900">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-ink/80 leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-warm-border/80 flex items-center justify-between text-sm font-semibold text-maroon-900">
                  <span>{card.cta}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Crisp Partner CTA Banner */}
        <FadeIn delay={0.15} className="mt-12">
          <div className="p-8 sm:p-10 rounded-3xl bg-maroon-900 text-cream shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                Ready to Partner?
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold mt-1.5">
                Bring warm, wholesome lunches to your campus.
              </h3>
              <p className="mt-2 text-sm sm:text-base text-cream/80 max-w-xl">
                Connect with our partnerships desk to request a sample menu,
                pricing deck, or a live walkthrough of our New Delhi kitchen.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-gold-300 text-maroon-950 font-bold text-sm sm:text-base hover:bg-cream transition-colors shrink-0 shadow-md"
            >
              <Mail className="w-4 h-4" />
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
