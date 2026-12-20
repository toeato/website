import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ApplicationsSection } from "../components/ApplicationsSection";
import { CONTACT_INFO } from "../config/contactInfo";

export const SolutionsPage: React.FC = () => {
  return (
    <div className="pt-24 bg-white min-h-screen" id="solutions-page">
      {/* Header */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fe3c5b] mb-4">
            Solutions
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-display text-balance leading-[1.12]">
            Built for restaurants, riders, and local diners.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            See how Toeato supports each part of everyday food delivery with
            simple processes and clear terms.
          </p>
        </div>
      </section>

      {/* Editorial sections separated by hairlines */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-slate-200">
        {/* For Restaurants */}
        <section
          id="restaurants"
          className="py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fe3c5b]">
              01 · Restaurants &amp; Kitchens
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display text-balance">
              Grow takeaway orders without running your own delivery fleet.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Reach diners across 2 active cities, receive incoming orders on
              any phone, tablet, or browser, and get predictable weekly payouts
              to your bank account.
            </p>
            <div className="pt-2">
              <Link
                to="/register?role=restaurant"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#fe3c5b] hover:bg-[#e02847] text-white rounded-lg text-sm font-semibold transition-colors"
              >
                <span>Register your restaurant</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-10 space-y-4 text-sm text-slate-700">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              What is included
            </p>
            <ul className="space-y-3 border-t border-slate-100 pt-4">
              <li>Free onboarding with zero listing fee</li>
              <li>Complimentary help digitizing your printed menu</li>
              <li>Works on standard Android phones, tablets, or laptops</li>
              <li>Mark items unavailable anytime ingredients run out</li>
              <li>Weekly bank settlements with clear sales statements</li>
            </ul>
          </div>
        </section>

        {/* For Delivery Riders */}
        <section
          id="delivery"
          className="py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fe3c5b]">
              02 · Delivery Riders
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display text-balance">
              Flexible hours and transparent weekly earnings.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Deliver on a schedule that fits your day—full-time or during peak
              lunch and dinner hours—with clear trip pay and local support.
            </p>
            <div className="pt-2">
              <Link
                to="/register?role=rider"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-sm font-semibold transition-colors"
              >
                <span>Apply as a rider</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-10 space-y-4 text-sm text-slate-700">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Rider highlights
            </p>
            <ul className="space-y-3 border-t border-slate-100 pt-4">
              <li>Clear pickup and drop-off details before you accept</li>
              <li>Base trip pay plus per-kilometer distance allowance</li>
              <li>100% of customer tips passed through to riders</li>
              <li>Weekly payouts via eSewa, Khalti, or bank account</li>
              <li>Phone number privacy during delivery calls</li>
            </ul>
          </div>
        </section>

        {/* For Diners */}
        <section
          id="customers"
          className="py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fe3c5b]">
              03 · Food Lovers
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display text-balance">
              Neighborhood favorites delivered to your doorstep.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Order local meals from verified kitchens directly from your mobile
              app or web browser, and pay however suits you best.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={CONTACT_INFO.customerWeb}
                target="_blank"
                rel="noopener noreferrer"
                id="solutions-order-web-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#fe3c5b] hover:bg-[#e02847] text-white rounded-lg text-sm font-semibold transition-colors"
              >
                <span>Order on Web</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={CONTACT_INFO.apps.userAndroid}
                target="_blank"
                rel="noopener noreferrer"
                id="solutions-download-android-btn"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-slate-300 hover:border-slate-900 text-slate-800 rounded-lg text-sm font-semibold transition-colors"
              >
                <span>Google Play</span>
                <ArrowUpRight className="w-4 h-4 text-slate-500" />
              </a>
              <a
                href={CONTACT_INFO.apps.userIOS}
                target="_blank"
                rel="noopener noreferrer"
                id="solutions-download-ios-btn"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-slate-300 hover:border-slate-900 text-slate-800 rounded-lg text-sm font-semibold transition-colors"
              >
                <span>App Store</span>
                <ArrowUpRight className="w-4 h-4 text-slate-500" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-10 space-y-4 text-sm text-slate-700">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Why diners use Toeato
            </p>
            <ul className="space-y-3 border-t border-slate-100 pt-4">
              <li>Browse local restaurants in English or Nepali</li>
              <li>Filter for pure vegetarian and local cuisine choices</li>
              <li>
                Cash on Delivery plus eSewa, Khalti, ConnectIPS &amp; Fonepay
              </li>
              <li>Save home, work, and other delivery addresses</li>
              <li>Direct local support when you need help with an order</li>
            </ul>
          </div>
        </section>
      </div>

      {/* Embedded Apps & Access */}
      <div className="border-t border-slate-100">
        <ApplicationsSection />
      </div>
    </div>
  );
};
