import React from "react";
import { Link } from "react-router-dom";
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

      <section className="py-20 md:py-24 bg-slate-50/60 text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-display text-balance">
            Ready to get started with Toeato?
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Order your next meal online, list your neighborhood restaurant for
            free, or apply to deliver on your own schedule.
          </p>
          <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#applications"
              id="cta-get-app-btn"
              className="px-6 py-3 bg-[#fe3c5b] hover:bg-[#e02847] text-white rounded-lg font-semibold text-sm transition-colors"
            >
              Get Customer App
            </a>
            <Link
              to="/register?role=restaurant"
              id="cta-partner-btn"
              className="px-5 py-3 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 rounded-lg font-semibold text-sm transition-colors"
            >
              Partner Restaurant
            </Link>
            <Link
              to="/register?role=rider"
              id="cta-rider-btn"
              className="px-5 py-3 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 rounded-lg font-semibold text-sm transition-colors"
            >
              Become a Rider
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};
