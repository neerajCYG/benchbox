import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { FoundersSection } from "@/components/FoundersSection";

export const metadata: Metadata = {
  title: "About Us — BenchBox",
  description:
    "Meet the founders behind BenchBox and accept our open invitation to visit our central commercial kitchen in New Delhi.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story & Leadership"
        title="Behind BenchBox"
        subtitle="A Startup India recognized initiative dedicated to elevating school midday dining across New Delhi and Delhi NCR."
      />
      <FoundersSection />
    </>
  );
}
