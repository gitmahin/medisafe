"use client";

import React from "react";
import { HeroSection } from "@/src/components/landing/HeroSection";
import { CapabilitiesSection } from "@/src/components/landing/CapabilitiesSection";
import { InteractiveSafetySection } from "@/src/components/landing/InteractiveSafetySection";
import { PharmacyRelaySection } from "@/src/components/landing/PharmacyRelaySection";
import { LandingCtaSection } from "@/src/components/landing/LandingCtaSection";

export function LandingPage() {
  return (
    <main>
      <HeroSection />
      <CapabilitiesSection />
      <InteractiveSafetySection />
      <PharmacyRelaySection />
      <LandingCtaSection />
    </main>
  );
}
