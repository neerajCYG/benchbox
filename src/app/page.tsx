import { HeroSection } from "@/components/HeroSection";
import { MiddayRealitySection } from "@/components/MiddayRealitySection";
import { NutritionSection } from "@/components/NutritionSection";
import { ScienceSection } from "@/components/ScienceSection";
import { LifecycleSection } from "@/components/LifecycleSection";
import { MenuRotationSection } from "@/components/MenuRotationSection";
import { HygieneAndPartnershipSection } from "@/components/HygieneAndPartnershipSection";
import { FoundersSection } from "@/components/FoundersSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <MiddayRealitySection />
      <NutritionSection />
      <ScienceSection />
      <LifecycleSection />
      <MenuRotationSection />
      <HygieneAndPartnershipSection />
      <FoundersSection />
      <ContactSection />
    </>
  );
}
