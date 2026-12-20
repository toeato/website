import React from "react";
import { HeroSection } from "../components/HeroSection";
import { ServiceFeatureCards } from "../components/ServiceFeatureCards";
import { ApplicationsSection } from "../components/ApplicationsSection";
import { TrustAndSecuritySection } from "../components/TrustAndSecuritySection";
import { HomeFAQ } from "../components/HomeFAQ";

export const HomePage: React.FC = () => {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <ServiceFeatureCards />
      <ApplicationsSection />
      <TrustAndSecuritySection />
      <HomeFAQ />
    </main>
  );
};
