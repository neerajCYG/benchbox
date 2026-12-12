import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { MenuRotationSection } from "@/components/MenuRotationSection";

export const metadata: Metadata = {
  title: "3-Week Dynamic Menu — BenchBox",
  description:
    "Explore BenchBox's zero-repetition 3-week school lunch menu featuring North, South, East, West & global pure-veg cuisines and Jain options.",
};

export default function MenuPage() {
  return (
    <>
      <PageHeader
        eyebrow="Culinary Variety"
        title="3-Week Dynamic Menu Rotation"
        subtitle="Zero repeated combinations across 15 school days—powered by fresh seasonal produce, regional nutrition, and student ratings."
      />
      <MenuRotationSection />
      <section className="py-14 bg-cream border-t border-warm-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-maroon-900">
            Want to schedule a sample tiffin tasting for your school?
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3.5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-maroon-900 text-cream font-semibold text-sm hover:bg-maroon-800 transition-colors"
            >
              Request a Sample Menu &amp; Tasting
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-sand border border-warm-border text-maroon-900 font-semibold text-sm hover:bg-oat transition-colors"
            >
              See How Delivery Works
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
