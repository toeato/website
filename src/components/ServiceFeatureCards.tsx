import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const PLATFORM_ROLES = [
  {
    index: "01",
    id: "consumer-app",
    title: "For Customers",
    subtitle: "Android, iOS & Web",
    description:
      "Browse nearby restaurants, filter by veg or non-veg preferences, and place orders directly from your phone or browser.",
    points: [
      "Order online at app.toeato.com or via mobile apps",
      "Cash on Delivery, eSewa, Khalti, ConnectIPS & Fonepay",
      "Simple English and Nepali ordering experience",
      "Save favorite restaurants and delivery addresses",
    ],
    ctaText: "See ordering apps",
    ctaLink: "#applications",
    isAnchor: true,
  },
  {
    index: "02",
    id: "restaurant-partner",
    title: "For Restaurants",
    subtitle: "Web Portal & Android App",
    description:
      "Reach more local diners without running your own delivery fleet. Manage menus, availability, and weekly bank payouts in one place.",
    points: [
      "Free onboarding with zero listing fee",
      "Help digitizing your existing menu",
      "Mark dishes unavailable anytime from the app",
      "Clear weekly settlements to your bank account",
    ],
    ctaText: "Register a restaurant",
    ctaLink: "/register?role=restaurant",
    isAnchor: false,
  },
  {
    index: "03",
    id: "courier-fleet",
    title: "For Delivery Riders",
    subtitle: "Android App",
    description:
      "Deliver meals on a flexible schedule with clear per-trip earnings, weekly digital payouts, and dedicated local support.",
    points: [
      "Work full-time or during peak lunch and dinner hours",
      "Base pay, distance allowance, and 100% of tips",
      "Weekly payouts via eSewa, Khalti, or bank transfer",
      "Thermal delivery bag and rider support provided",
    ],
    ctaText: "Apply as a rider",
    ctaLink: "/register?role=rider",
    isAnchor: false,
  },
];

export const ServiceFeatureCards: React.FC = () => {
  return (
    <section
      className="py-20 md:py-28 bg-slate-50/60 border-b border-slate-100"
      id="platform-services"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fe3c5b] mb-3">
            How Toeato Works
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display text-balance">
            One platform built for diners, kitchens, and riders.
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Whether you are ordering dinner, growing a neighborhood restaurant,
            or earning as a courier, everything stays straightforward and
            transparent.
          </p>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 pt-10 border-t border-slate-200/80"
          id="services-stagger-grid"
        >
          {PLATFORM_ROLES.map((role) => (
            <div
              key={role.id}
              id={`service-card-${role.id}`}
              className="flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-mono text-slate-400 tabular-nums mb-3">
                  {role.index} · {role.subtitle}
                </p>
                <h3 className="text-xl font-bold text-slate-900 font-display">
                  {role.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {role.description}
                </p>

                <ul className="mt-6 pt-5 border-t border-slate-200/70 space-y-2.5 text-sm text-slate-700">
                  {role.points.map((point) => (
                    <li key={point} className="leading-snug flex items-start gap-2.5">
                      <span className="text-[#fe3c5b] mt-1 text-xs" aria-hidden="true">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                {role.isAnchor ? (
                  <a
                    href={role.ctaLink}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-[#fe3c5b] transition-colors group"
                  >
                    <span>{role.ctaText}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                ) : (
                  <Link
                    to={role.ctaLink}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-[#fe3c5b] transition-colors group"
                  >
                    <span>{role.ctaText}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
