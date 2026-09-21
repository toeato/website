import React from "react";
import { Link } from "react-router-dom";
import {
  Store,
  Bike,
  Users,
  CheckCircle2,
  ArrowRight,
  Smartphone,
  Globe,
} from "lucide-react";
import { ScrollReveal } from "../components/ScrollReveal";
import { ApplicationsSection } from "../components/ApplicationsSection";
import { TOEATO_INFO } from "../data/mockData";

interface SolutionsPageProps {
  onOpenAppModal?: () => void;
}

export const SolutionsPage: React.FC<SolutionsPageProps> = ({
  onOpenAppModal,
}) => {
  return (
    <div className="pt-24 pb-20 bg-white min-h-screen" id="solutions-page">
      {/* Hero Header */}
      <ScrollReveal direction="up" distance={30}>
        <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-white border-b border-slate-100 text-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fe3c5b]/10 text-[#fe3c5b] text-xs font-bold uppercase tracking-wider mb-4 border border-[#fe3c5b]/20">
              Food Delivery & Restaurant Solutions
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight font-display">
              Engineered for every stakeholder in the ecosystem.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Explore how Toeato unlocks value for independent restaurants,
              delivery couriers, and local food enthusiasts.
            </p>
          </div>
        </section>
      </ScrollReveal>

      {/* Solutions Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Solution 1: For Restaurants */}
        <ScrollReveal direction="up" distance={35}>
          <section
            id="restaurants"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-800 text-xs font-bold uppercase tracking-wider">
                <Store className="w-3.5 h-3.5" />
                <span>For Restaurant & Cloud Kitchen Partners</span>
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 font-display">
                Grow your takeaway sales without the overhead of personal
                delivery fleets.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Connect your kitchen to thousands of active diners in your city.
                Receive acoustic order chimes, dynamically 86 sold-out
                ingredients, and get predictable direct bank deposits with
                automated COD accounting.
              </p>
              <div className="space-y-2.5 pt-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>
                    Zero hardware lock-in: works on any iPad, Android tablet, or
                    laptop
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>
                    Custom discount voucher generator to reward your regular
                    patrons
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>
                    Automated weekly bank settlement with zero hidden deductions
                  </span>
                </div>
              </div>
              <div className="pt-2">
                <Link
                  to="/register?role=restaurant"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#fe3c5b] hover:bg-[#e02847] text-white rounded-xl text-xs font-bold shadow-md transition-colors"
                >
                  <span>Apply to Onboard Your Restaurant</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-amber-50/80 text-slate-900 border border-amber-200/90 space-y-4 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wider text-amber-900 font-mono">
                Merchant Benefit Metrics
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white border border-amber-200/80 shadow-xs">
                  <span className="text-xs text-slate-500">Order Accuracy</span>
                  <p className="text-2xl font-bold font-mono text-slate-900 mt-1">
                    99.4%
                  </p>
                  <span className="text-[11px] text-emerald-600 font-semibold">
                    Via KOT acoustic alerts
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-amber-200/80 shadow-xs">
                  <span className="text-xs text-slate-500">
                    Kitchen Dwell Time
                  </span>
                  <p className="text-2xl font-bold font-mono text-slate-900 mt-1">
                    &lt; 3 mins
                  </p>
                  <span className="text-[11px] text-emerald-600 font-semibold">
                    Food stays piping hot
                  </span>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Solution 2: For Delivery Partners */}
        <ScrollReveal direction="up" distance={35}>
          <section
            id="delivery"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-8 border-t border-slate-100"
          >
            <div className="lg:col-span-6 order-2 lg:order-1 p-6 sm:p-8 rounded-3xl bg-emerald-50/80 text-slate-900 border border-emerald-200/90 space-y-4 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-900 font-mono">
                Rider Protection Highlights
              </h3>
              <div className="space-y-3 text-xs sm:text-sm text-slate-700">
                <div className="p-3 rounded-xl bg-white border border-emerald-200/80 shadow-xs">
                  <p className="font-bold text-slate-900 mb-0.5">
                    Transparent Kilometer Rates
                  </p>
                  <p className="text-slate-600 text-xs">
                    Know exactly what you earn before swiping to accept any
                    delivery.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-white border border-emerald-200/80 shadow-xs">
                  <p className="font-bold text-slate-900 mb-0.5">
                    SalaryPayments Audit Module
                  </p>
                  <p className="text-slate-600 text-xs">
                    Every rupee reconciled systematically in the central
                    operations database.
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-white border border-emerald-200/80 shadow-xs">
                  <p className="font-bold text-slate-900 mb-0.5">
                    Phone Call Masking
                  </p>
                  <p className="text-slate-600 text-xs">
                    Your personal phone number is never visible to customers
                    during calls.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                <Bike className="w-3.5 h-3.5" />
                <span>For Delivery Couriers</span>
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 font-display">
                Reliable daily income with flexible shifts and smart routes.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Ride on your own schedule with our battery-efficient courier
                app. Receive orders batched by optimal proximity, turn-by-turn
                road navigation, and full tipping pass-through.
              </p>
              <div className="pt-2">
                <Link
                  to="/register?role=rider"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors"
                >
                  <span>Join as Delivery Courier</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Solution 3: For Diners & Food Lovers */}
        <ScrollReveal direction="up" distance={35}>
          <section
            id="customers"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-8 border-t border-slate-100"
          >
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fe3c5b]/10 text-[#fe3c5b] text-xs font-bold uppercase tracking-wider">
                <Users className="w-3.5 h-3.5" />
                <span>For Food Lovers</span>
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 font-display">
                Unmatched local selection with Cash on Delivery convenience.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Craving authentic Newari choila, spicy jhol momos, or comforting
                woodfired pizza? Toeato brings neighborhood favorites right to
                your gate with real-time ETA tracking and guaranteed meal
                hygiene.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={TOEATO_INFO.customerWeb}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-[#fe3c5b] to-rose-600 hover:from-[#e02847] hover:to-rose-700 text-white rounded-xl text-xs font-bold shadow-md shadow-rose-600/25 transition-all"
                  id="solutions-order-web-btn"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Order on Web (app.toeato.com)</span>
                </a>
                <a
                  href={TOEATO_INFO.apps.userAndroid}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-md transition-colors"
                  id="solutions-download-android-btn"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Google Play (Android)</span>
                </a>
                <a
                  href={TOEATO_INFO.apps.userIOS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors"
                  id="solutions-download-ios-btn"
                >
                  <span>App Store (iOS)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200/80 space-y-4">
              <h3 className="text-sm font-bold text-slate-900 font-display">
                Why Diners in Nepal Prefer Toeato:
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    Verified ratings only from customers who actually received
                    their order.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    Full dietary tags: Pure Veg, Non-Veg, and spicy heat scales.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    Direct cash payment upon doorstep arrival without forcing
                    digital wallets.
                  </span>
                </li>
              </ul>
            </div>
          </section>
        </ScrollReveal>

        {/* Embedded Toeato Applications Suite */}
        <ScrollReveal direction="up" distance={35}>
          <ApplicationsSection />
        </ScrollReveal>
      </div>
    </div>
  );
};
