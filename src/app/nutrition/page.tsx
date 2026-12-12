import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { NutritionSection } from "@/components/NutritionSection";
import { ScienceSection } from "@/components/ScienceSection";

export const metadata: Metadata = {
  title: "Nutrition & Science — BenchBox",
  description:
    "Formulated for ages 7–18 with 100% pure vegetarian & Jain meals, backed by global research on classroom focus and student wellness.",
};

export default function NutritionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Nutrition & Science"
        title="Balanced Fuel for Growing Minds"
        subtitle="Calibrated pure-vegetarian and Jain meals engineered around global pediatric nutrition standards and afternoon classroom vitality."
      />
      <NutritionSection />
      <ScienceSection />
      <section className="py-14 bg-sand/70 border-t border-warm-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-maroon-900">
            See what&apos;s on the plate across our 3-week cycle.
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3.5">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-maroon-900 text-cream font-semibold text-sm hover:bg-maroon-800 transition-colors"
            >
              Explore 3-Week Menu
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-cream border border-warm-border text-maroon-900 font-semibold text-sm hover:bg-oat transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
