"use client";

import React from "react";
import { asset } from "@/lib/assets";
import Link from "next/link";
import { Building2, ArrowRight, Award } from "lucide-react";
import {
  SectionHeader,
  StaggerContainer,
  StaggerItem,
  FadeIn,
} from "./MotionPrimitives";

const FOUNDERS = [
  {
    name: "Saurav Mandal",
    role: "Founder",
    image: asset("/images/founder-saurav.jpg"),
    bio: "Experienced IT professional handling the digital backend and application workflow. Operates with hands-on experience running a cloud kitchen facility, providing direct understanding of recipe planning, kitchen operations, and meal prep logistics.",
  },
  {
    name: "Sachin Gandhi",
    role: "Co-Founder",
    image: asset("/images/founder-sachin.jpg"),
    bio: "Commerce professional specializing in e-commerce logistics and supply chain management. Handles operational infrastructure, local procurement networks, and daily hyper-local delivery drop-offs across Delhi NCR. Also successfully operates consumer retail brand Butterthief.",
  },
];

export function FoundersSection() {
  return (
    <section
      id="founders"
      className="py-20 sm:py-28 bg-sand/70 border-t border-warm-border/80 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Leadership"
          title="Behind BenchBox"
          subtitle="Built by operators who combine technology, cloud-kitchen mastery, and hyper-local Delhi NCR supply chain precision."
          align="center"
        />

        <StaggerContainer className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {FOUNDERS.map((founder) => (
            <StaggerItem key={founder.name}>
              <div className="h-full p-6 sm:p-8 rounded-3xl bg-cream border border-warm-border shadow-[0_12px_36px_rgba(88,17,26,0.06)] flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-sand shadow-md shrink-0 bg-oat">
                  <img
                    src={founder.image}
                    alt={`${founder.name} — ${founder.role}, BenchBox`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="inline-block px-3 py-0.5 rounded-full bg-maroon-900/10 text-maroon-900 text-xs font-bold uppercase tracking-wider">
                    {founder.role}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-maroon-900 mt-2">
                    {founder.name}
                  </h3>
                  <p className="mt-2.5 text-sm text-ink/80 leading-relaxed">
                    {founder.bio}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Open Invitation Banner */}
        <FadeIn delay={0.15} className="mt-10 max-w-5xl mx-auto">
          <div className="p-7 sm:p-9 rounded-3xl bg-maroon-900 text-cream shadow-xl border border-gold-300/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gold-300/15 border border-gold-300/30 text-gold-300 flex items-center justify-center shrink-0">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-300 mb-1">
                  <Award className="w-3.5 h-3.5" />
                  Startup India Recognized • New Delhi
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold">
                  An Open Invitation to Our Central Facility
                </h3>
                <p className="mt-2 text-sm sm:text-base text-cream/85 max-w-2xl leading-relaxed">
                  We extend a standing invitation to school leadership and
                  parent committees to visit our central commercial kitchen
                  during active operational hours.
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gold-300 text-maroon-950 font-bold text-sm hover:bg-cream transition-colors shrink-0 shadow-md"
            >
              Schedule a Visit
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
