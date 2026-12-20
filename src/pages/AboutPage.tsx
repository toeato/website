import React from "react";
import { Heart, ShieldCheck, MapPin, Sparkles, Flame } from "lucide-react";
import { ScrollReveal } from "../components/ScrollReveal";
import { DynamicCounter } from "../components/DynamicCounter";
import { PLATFORM_STATS } from "../data/mockData";
import { CONTACT_INFO } from "../config/contactInfo";

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-24 bg-white min-h-screen" id="about-page">
      {/* Hero Header */}
      <ScrollReveal direction="up" distance={30}>
        <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-white border-b border-slate-100 text-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fe3c5b]/10 text-[#fe3c5b] text-xs font-bold uppercase tracking-wider mb-4 border border-[#fe3c5b]/20">
              <Flame className="w-3.5 h-3.5 fill-[#fe3c5b]" />
              Our Motto: To Eat, Order Us
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight font-display text-balance leading-[1.15] sm:leading-[1.1]">
              Modernizing food delivery from the heart of Nepal.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Toeato was built around one straightforward promise:{" "}
              <strong>To Eat, Order Us</strong>. We bring world-class food
              ordering technology to local neighborhoods—empowering regional
              eateries, creating dignified courier livelihoods, and serving
              hungry patrons with total reliability.
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* Platform Milestone Highlights Strip (Orders, Users, Cities, Restaurants) */}
      <ScrollReveal direction="up" distance={25}>
        <section className="py-10 bg-slate-50 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
              <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                <div className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
                  <DynamicCounter
                    value={PLATFORM_STATS.totalOrders.count}
                    suffix={PLATFORM_STATS.totalOrders.suffix}
                    duration={2.2}
                  />
                </div>
                <p className="text-xs font-semibold text-slate-500 mt-1">
                  {PLATFORM_STATS.totalOrders.label}
                </p>
                <span className="text-[11px] text-emerald-600 font-semibold">
                  {PLATFORM_STATS.totalOrders.growth}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                <div className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
                  <DynamicCounter
                    value={PLATFORM_STATS.activeUsers.count}
                    suffix={PLATFORM_STATS.activeUsers.suffix}
                    duration={2.0}
                  />
                </div>
                <p className="text-xs font-semibold text-slate-500 mt-1">
                  {PLATFORM_STATS.activeUsers.label}
                </p>
                <span className="text-[11px] text-blue-600 font-semibold">
                  {PLATFORM_STATS.activeUsers.growth}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                <div className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
                  <DynamicCounter
                    value={PLATFORM_STATS.citiesServed.count}
                    suffix={PLATFORM_STATS.citiesServed.suffix}
                    duration={1.6}
                  />
                </div>
                <p className="text-xs font-semibold text-slate-500 mt-1">
                  {PLATFORM_STATS.citiesServed.label}
                </p>
                <span className="text-[11px] text-emerald-600 font-semibold">
                  {PLATFORM_STATS.citiesServed.growth}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
                <div className="text-2xl sm:text-3xl font-black text-slate-900 font-display">
                  <DynamicCounter
                    value={PLATFORM_STATS.partnerRestaurants.count}
                    suffix={PLATFORM_STATS.partnerRestaurants.suffix}
                    duration={1.8}
                  />
                </div>
                <p className="text-xs font-semibold text-slate-500 mt-1">
                  {PLATFORM_STATS.partnerRestaurants.label}
                </p>
                <span className="text-[11px] text-amber-700 font-semibold">
                  {PLATFORM_STATS.partnerRestaurants.growth}
                </span>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Story & Context */}
      <ScrollReveal direction="up" distance={35}>
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
                Why We Built Toeato
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                In rapidly growing commercial hubs like Birgunj and throughout
                Madhesh Province, incredible culinary traditions have flourished
                for generations. Yet, until recently, neighborhood restaurants
                lacked digital tools to handle takeaway volume without excessive
                broker fees.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                We engineered Toeato from the ground up to solve the real
                problems faced on the ground: spotty mobile connections, Cash on
                Delivery preferences, complex alleyway navigation, and the need
                for immediate, clear kitchen order ticketing (KOT).
              </p>

              <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-100 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#fe3c5b] text-white flex items-center justify-center shrink-0 font-bold text-xs shadow-xs mt-0.5">
                  <Flame className="w-4 h-4 fill-white" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 tracking-wide uppercase">
                    Brand Motto: &ldquo;To Eat, Order Us&rdquo;
                  </h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    The name <strong>Toeato</strong> represents our core
                    promise: <em>To Eat, Order Us</em>. Whenever hunger strikes,
                    whether at home, at work, or on the go, Toeato brings meals
                    from the best neighborhood kitchens straight to your
                    doorstep.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200/90 text-slate-800 space-y-4 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#fe3c5b] flex items-center justify-center text-white">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 font-display">
                Headquartered in {CONTACT_INFO.address.city}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Registered as{" "}
                <strong className="text-slate-900">
                  {CONTACT_INFO.company}
                </strong>{" "}
                in {CONTACT_INFO.headquarters}. We believe local tech companies
                building for local communities create the most durable economic
                impact.
              </p>
              <div className="pt-2 border-t border-slate-200 text-xs text-slate-600 space-y-1">
                <p>📍 {CONTACT_INFO.address.full}</p>
                <p>
                  📞{" "}
                  <a
                    href={`tel:${CONTACT_INFO.phoneRaw}`}
                    className="hover:text-slate-900 hover:underline transition-colors"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </p>
                <p>
                  ✉️{" "}
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="hover:text-slate-900 hover:underline transition-colors"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Core Values */}
      <ScrollReveal direction="up" distance={35}>
        <section className="py-16 bg-slate-50 border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs font-mono uppercase tracking-wider text-[#fe3c5b] font-bold">
                Operating Principles
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-1 font-display">
                What Guides Toeato
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-700 flex items-center justify-center">
                  <Heart className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-slate-900">
                  Partner-First Economics
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We maintain fair, sustainable commission schedules that let
                  local family-run eateries thrive rather than squeezing
                  margins.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-700 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-slate-900">
                  Radical Courier Transparency
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Couriers see clear pickup/drop locations and trip payouts
                  upfront with zero penalty for declining unserviceable routes.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-700 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-slate-900">
                  Product Obsession
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  From fast-loading Android apps to sub-second KOT audio cues,
                  we believe superior engineering wins loyalty.
                </p>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
};
