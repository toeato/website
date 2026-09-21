import React from 'react';
import { Link } from 'react-router-dom';
import { HeroSection } from '../components/HeroSection';
import { EcosystemDiagram } from '../components/EcosystemDiagram';
import { CustomerShowcase } from '../components/CustomerShowcase';
import { RestaurantSuite } from '../components/RestaurantSuite';
import { DeliveryExperience } from '../components/DeliveryExperience';
import { AdminDashboardPreview } from '../components/AdminDashboardPreview';
import { ApplicationsSection } from '../components/ApplicationsSection';
import { AnalyticsSection } from '../components/AnalyticsSection';
import { HomeFAQ } from '../components/HomeFAQ';
import { TrustAndSecuritySection } from '../components/TrustAndSecuritySection';
import { ServiceFeatureCards } from '../components/ServiceFeatureCards';
import { OrderSimulationSection } from '../components/OrderSimulationSection';
import { MagneticButton } from '../components/MagneticButton';
import { ScrollReveal } from '../components/ScrollReveal';
import {
  ArrowRight,
  Smartphone,
  Store,
  Bike,
  LayoutDashboard,
  ShieldCheck,
  Zap,
  Flame,
  CheckCircle2
} from 'lucide-react';
import { TOEATO_INFO } from '../data/mockData';

interface HomePageProps {
  onOpenAppModal?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenAppModal }) => {
  return (
    <main className="min-h-screen overflow-hidden">
      {/* 1. Hero Section with Entry Animations */}
      <HeroSection onOpenAppModal={onOpenAppModal} />

      {/* Platform Real-Time Telemetry & Milestone Highlights Ticker */}
      <ScrollReveal direction="up" distance={24} delay={0.05}>
        <div className="bg-white border-y border-slate-200/90 py-3.5 px-4 overflow-x-auto text-slate-800 shadow-xs">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-6 sm:gap-10 text-xs font-semibold whitespace-nowrap text-slate-700">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#fe3c5b] animate-pulse" />
              <strong className="text-slate-900">50,000+</strong> Total Orders
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <strong className="text-slate-900">15,000+</strong> Active Users
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <strong className="text-slate-900">2</strong> Cities (Birgunj, Kalaiya)
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <strong className="text-slate-900">150+</strong> Verified Restaurants
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <strong className="text-slate-900">4.5+ ★</strong> Play & App Store (500+ Reviews)
            </span>
            <span className="hidden sm:flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500" />
              <strong className="text-slate-900">200+</strong> Delivery Couriers
            </span>
            <span className="hidden md:flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              <strong className="text-slate-900">21.4 mins</strong> Avg Doorstep Handover
            </span>
          </div>
        </div>
      </ScrollReveal>

      {/* 2. Platform Service Feature Cards with Staggered Framer-Motion Reveal */}
      <ScrollReveal direction="up" distance={35} delay={0.05}>
        <ServiceFeatureCards />
      </ScrollReveal>

      {/* Live Leaflet Map & 3D Vector Order Process Simulator */}
      <ScrollReveal direction="up" distance={35} delay={0.05}>
        <OrderSimulationSection />
      </ScrollReveal>

      {/* 3. Product Ecosystem Diagram (9 interactive connected stages) */}
      <ScrollReveal direction="up" distance={35} delay={0.05}>
        <EcosystemDiagram />
      </ScrollReveal>

      {/* 3. Customer Experience Showcase */}
      <ScrollReveal direction="up" distance={35} delay={0.05}>
        <CustomerShowcase />
      </ScrollReveal>

      {/* 4. Restaurant Partner Kitchen Suite (KOT) */}
      <ScrollReveal direction="up" distance={35} delay={0.05}>
        <RestaurantSuite />
      </ScrollReveal>

      {/* 5. Delivery Partner Logistics Fleet */}
      <ScrollReveal direction="up" distance={35} delay={0.05}>
        <DeliveryExperience />
      </ScrollReveal>

      {/* 6. Admin Management Dashboard Preview */}
      <ScrollReveal direction="up" distance={35} delay={0.05}>
        <AdminDashboardPreview />
      </ScrollReveal>

      {/* 7. Toeato Applications Multi-Platform Interactive Suite */}
      <ScrollReveal direction="up" distance={35} delay={0.05}>
        <ApplicationsSection />
      </ScrollReveal>

      {/* 8. Analytics & Telemetry Section with Animated Counters (Illustrative Data) */}
      <ScrollReveal direction="up" distance={35} delay={0.05}>
        <AnalyticsSection />
      </ScrollReveal>

      {/* 9. Trust, Security & Compliance */}
      <ScrollReveal direction="up" distance={35} delay={0.05}>
        <TrustAndSecuritySection />
      </ScrollReveal>

      {/* 10. Platform Frequently Asked Questions (Accordion + FAQPage Schema) */}
      <ScrollReveal direction="up" distance={35} delay={0.05}>
        <HomeFAQ />
      </ScrollReveal>

      {/* 11. Final High-Impact Conversion CTA */}
      <ScrollReveal direction="up" distance={30} scale delay={0.05}>
        <section className="py-20 md:py-28 bg-gradient-to-b from-slate-50 via-white to-rose-50/50 text-slate-900 border-t border-slate-200/90 relative overflow-hidden text-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(254,60,91,0.08)_0,transparent_70%)] pointer-events-none" />
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-[#fe3c5b] text-xs font-bold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5 fill-[#fe3c5b]" />
              <span>Modernize With Toeato</span>
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 font-display">
              Ready to power your operations with modern food delivery software?
            </h2>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Whether deploying high-volume kitchen order ticketing (KOT) tablets, managing courier fleets, or dining at the best local spots, Toeato provides the complete restaurant management platform.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton
                href="#applications"
                className="flex items-center gap-2 px-6 py-3.5 bg-[#fe3c5b] hover:bg-[#e02847] text-white rounded-xl font-bold text-sm shadow-lg shadow-rose-600/25 transition-all hover:scale-105"
                id="cta-get-app-btn"
              >
                <Smartphone className="w-4 h-4" />
                <span>Get Customer App (Android & iOS)</span>
              </MagneticButton>

              <Link
                to="/register?role=restaurant"
                className="flex items-center gap-2 px-5 py-3.5 bg-white hover:bg-slate-50 text-slate-800 rounded-xl font-semibold text-sm transition-colors border border-slate-200 shadow-xs"
                id="cta-partner-btn"
              >
                <Store className="w-4 h-4 text-amber-500" />
                <span>Partner Restaurant</span>
              </Link>

              <Link
                to="/register?role=rider"
                className="flex items-center gap-2 px-5 py-3.5 bg-white hover:bg-slate-50 text-slate-800 rounded-xl font-semibold text-sm transition-colors border border-slate-200 shadow-xs"
                id="cta-rider-btn"
              >
                <Bike className="w-4 h-4 text-emerald-500" />
                <span>Become a Rider</span>
              </Link>

              <MagneticButton
                href={TOEATO_INFO.dashboard}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3.5 bg-slate-900 text-white hover:bg-slate-800 rounded-xl font-semibold text-sm transition-colors shadow-xs"
                id="cta-dashboard-btn"
              >
                <LayoutDashboard className="w-4 h-4 text-[#fe3c5b]" />
                <span>Open Dashboard</span>
              </MagneticButton>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </main>
  );
};
