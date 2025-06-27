"use client";
import { CtaSection } from "@/components/landing/cta-section";
import { DemoSection } from "@/components/landing/demo-section";
import { FaqSection } from "@/components/landing/faq-section";
import { FeaturesTabsSection } from "@/components/landing/features-tabs";
import { HeroSection } from "@/components/landing/hero-section";
import { HowItWorksSection } from "@/components/landing/how-it-works";
import { PricingSection } from "@/components/landing/pricing-section";
import { StatsSection } from "@/components/landing/stats-section";

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturesTabsSection />
      <HowItWorksSection />
      {/* <DemoSection /> */}
      <PricingSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
