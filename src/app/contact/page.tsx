import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us — BenchBox",
  description:
    "Partner with BenchBox for warm, 100% pure-vegetarian school tiffin meals across Delhi NCR.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Bring BenchBox to Your School"
        subtitle="Whether you are a school administrator, parent committee member, or guardian—leave your details and our team will reach out promptly."
      />
      <ContactSection />
    </>
  );
}
