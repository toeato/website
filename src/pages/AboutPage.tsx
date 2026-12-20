import React from "react";
import { PLATFORM_STATS } from "../data/mockData";
import { CONTACT_INFO } from "../config/contactInfo";

export const AboutPage: React.FC = () => {
  const stats = [
    {
      value: `${PLATFORM_STATS.totalOrders.count.toLocaleString()}${PLATFORM_STATS.totalOrders.suffix}`,
      label: PLATFORM_STATS.totalOrders.label,
    },
    {
      value: `${PLATFORM_STATS.activeUsers.count.toLocaleString()}${PLATFORM_STATS.activeUsers.suffix}`,
      label: PLATFORM_STATS.activeUsers.label,
    },
    {
      value: `${PLATFORM_STATS.citiesServed.count}`,
      label: PLATFORM_STATS.citiesServed.label,
    },
    {
      value: `${PLATFORM_STATS.partnerRestaurants.count}${PLATFORM_STATS.partnerRestaurants.suffix}`,
      label: PLATFORM_STATS.partnerRestaurants.label,
    },
  ];

  const principles = [
    {
      title: "Fair Partner Terms",
      description:
        "Clear commission schedules and free onboarding that help local, family-run restaurants reach more customers sustainably.",
    },
    {
      title: "Rider Transparency",
      description:
        "Upfront pickup and drop-off details, honest trip pay, 100% tip pass-through, and regular weekly payouts.",
    },
    {
      title: "Built for Everyday Use",
      description:
        "Simple mobile and web experiences designed for everyday connections, Cash on Delivery habits, and local neighborhoods.",
    },
  ];

  return (
    <div className="pt-24 bg-white min-h-screen" id="about-page">
      {/* Header */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fe3c5b] mb-4">
            About Toeato · To Eat, Order Us
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-display text-balance leading-[1.12]">
            Local food delivery built for everyday life in Nepal.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Toeato is built around one simple promise:{" "}
            <strong>To Eat, Order Us</strong>. We connect neighborhood
            restaurants, delivery riders, and hungry diners through reliable
            ordering and honest local support.
          </p>
        </div>
      </section>

      {/* Static Stats Row */}
      <section className="py-12 bg-slate-50/60 border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((item) => (
              <div key={item.label}>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display tabular-nums">
                  {item.value}
                </div>
                <p className="text-xs font-medium text-slate-500 mt-1">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story & Headquarters */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
              Why we started Toeato
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Great local food has always been at the heart of our communities,
              yet many neighborhood kitchens lacked an easy, affordable way to
              take online orders and reach customers across town.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              We created Toeato to fit the way people actually order here:
              mobile-friendly menus, Cash on Delivery alongside digital wallets,
              simple order management on everyday phones or tablets, and a real
              support team you can call directly.
            </p>
          </div>

          <div className="md:col-span-5 md:border-l md:border-slate-200 md:pl-10 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fe3c5b]">
              Headquarters
            </p>
            <h3 className="text-xl font-bold text-slate-900 font-display">
              {CONTACT_INFO.company}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Registered in {CONTACT_INFO.address.country} and operating from{" "}
              {CONTACT_INFO.headquarters}.
            </p>
            <div className="pt-4 border-t border-slate-100 text-sm text-slate-600 space-y-2">
              <p>{CONTACT_INFO.address.full}</p>
              <p>
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="hover:text-slate-900 hover:underline transition-colors tabular-nums"
                >
                  {CONTACT_INFO.phone}
                </a>
              </p>
              <p>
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

      {/* Operating Principles */}
      <section className="py-16 md:py-24 bg-slate-50/60 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fe3c5b] mb-3">
              Values
            </p>
            <h2 className="text-3xl font-extrabold text-slate-900 font-display">
              What guides Toeato
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-8 border-t border-slate-200/80">
            {principles.map((item) => (
              <div key={item.title} className="space-y-2.5">
                <h3 className="text-lg font-bold text-slate-900 font-display">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
