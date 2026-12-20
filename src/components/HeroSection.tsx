import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PLATFORM_STATS } from "../data/mockData";

export const HeroSection: React.FC = () => {
  const highlights = [
    {
      value: `${PLATFORM_STATS.totalOrders.count.toLocaleString()}${PLATFORM_STATS.totalOrders.suffix}`,
      label: PLATFORM_STATS.totalOrders.label,
    },
    {
      value: `${PLATFORM_STATS.activeUsers.count.toLocaleString()}${PLATFORM_STATS.activeUsers.suffix}`,
      label: PLATFORM_STATS.activeUsers.label,
    },
    {
      value: `${PLATFORM_STATS.partnerRestaurants.count}${PLATFORM_STATS.partnerRestaurants.suffix}`,
      label: PLATFORM_STATS.partnerRestaurants.label,
    },
    {
      value: `${PLATFORM_STATS.citiesServed.count}`,
      label: PLATFORM_STATS.citiesServed.label,
    },
  ];

  return (
    <section
      className="pt-32 pb-16 md:pt-44 md:pb-24 bg-white border-b border-slate-100"
      id="hero-section"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fe3c5b] mb-5">
          To Eat, Order Us · Nepal
        </p>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12] font-display text-balance">
          Local food delivery, made simple for everyone.
        </h1>

        <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Toeato connects local diners, neighborhood restaurants, and delivery
          riders across 2 active cities in Nepal. Order meals on web or mobile,
          receive fresh food at your doorstep, and pay with Cash on Delivery or
          digital wallets.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#applications"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#fe3c5b] hover:bg-[#e02847] text-white rounded-lg font-semibold text-sm transition-colors"
            id="hero-get-app-btn"
          >
            <span>Download the App</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <Link
            to="/register"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-slate-800 hover:text-[#fe3c5b] border border-slate-200 hover:border-slate-300 rounded-lg font-semibold text-sm transition-colors"
            id="hero-partner-btn"
          >
            <span>Partner With Us</span>
          </Link>
        </div>

        <p className="mt-6 text-xs text-slate-500">
          4.5+ rating on Google Play &amp; App Store · Android, iOS &amp; Web ·
          Cash on Delivery available
        </p>

        <div className="mt-16 pt-10 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {highlights.map((item) => (
            <div key={item.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display tabular-nums tracking-tight">
                {item.value}
              </div>
              <p className="mt-1 text-xs font-medium text-slate-500">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
