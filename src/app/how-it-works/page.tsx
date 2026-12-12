import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { LifecycleSection } from "@/components/LifecycleSection";
import { HygieneAndPartnershipSection } from "@/components/HygieneAndPartnershipSection";

export const metadata: Metadata = {
  title: "How It Works — BenchBox",
  description:
    "Seamless 5-step daily service lifecycle, punctual 30–35 min pre-bell delivery, SS304 steel boxes, and zero-tolerance FSSAI hygiene standards.",
};

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        eyebrow="Operations & Hygiene"
        title="Zero-Burden Daily Execution"
        subtitle="From off-site central kitchen prep to punctual warm arrival, SS304 steel packaging, and post-lunch container retrieval."
      />
      <LifecycleSection />
      <HygieneAndPartnershipSection />
      <section className="py-14 bg-sand/70 border-t border-warm-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-maroon-900">
            Ready to bring turnkey student dining to your campus?
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3.5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-maroon-900 text-cream font-semibold text-sm hover:bg-maroon-800 transition-colors"
            >
              Partner With BenchBox
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-cream border border-warm-border text-maroon-900 font-semibold text-sm hover:bg-oat transition-colors"
            >
              Meet Our Founders
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
