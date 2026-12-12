import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us — BenchBox",
  description:
    "Partner with BenchBox for warm, 100% pure-vegetarian school tiffin meals across Delhi NCR.",
};

export default function ContactPage() {
  return (
    <div className="pt-20">
      <ContactSection />
    </div>
  );
}
