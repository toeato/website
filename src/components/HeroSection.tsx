import React from "react";
import { PLATFORM_STATS } from "../data/mockData";
import { AppStoreBadges } from "./AppStoreBadges";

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
      className="pt-28 pb-14 md:pt-36 md:pb-16 bg-white border-b border-slate-100"
      id="hero-section"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500 mb-4">
          To Eat, Order Us · Nepal
        </p>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15] font-display text-balance">
          Online food delivery across 2 active cities.
        </h1>

        <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-xl mx-auto">
          Order from nearby restaurants on Android, iOS, or web at
          app.toeato.com. Pay with Cash on Delivery, eSewa, Khalti, ConnectIPS,
          or Fonepay.
        </p>

        <AppStoreBadges align="center" idPrefix="hero" className="mt-7" />

        <p className="mt-4 text-xs text-slate-500">
          4.5+ rating (500+ reviews) · English &amp; Nepali · Cash on Delivery
          available
        </p>

        <div className="mt-12 pt-8 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {highlights.map((item) => (
            <div key={item.label} className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-slate-900 font-display tabular-nums tracking-tight">
                {item.value}
              </div>
              <p className="mt-1 text-xs text-slate-500">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
