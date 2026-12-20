import React from "react";
import { CONTACT_INFO } from "../config/contactInfo";

const USEFUL_DETAILS = [
  {
    index: "01",
    id: "coverage-hours",
    title: "Coverage & Hours",
    points: [
      "Active across 2 cities in Nepal",
      `Support available ${CONTACT_INFO.supportHours}`,
      "Menus available in English and Nepali",
      "Pure veg, non-veg, and cuisine filters",
    ],
  },
  {
    index: "02",
    id: "ordering-payments",
    title: "Ordering & Payments",
    points: [
      "Order on Android, iOS, or app.toeato.com",
      "No app download required in the browser",
      "Cash on Delivery (COD) supported",
      "eSewa, Khalti, ConnectIPS & Fonepay",
    ],
  },
  {
    index: "03",
    id: "local-support",
    title: "Direct Support",
    points: [
      `Phone: ${CONTACT_INFO.phone}`,
      `Email: ${CONTACT_INFO.email}`,
      `Office: ${CONTACT_INFO.headquarters}`,
      CONTACT_INFO.responseSLA,
    ],
  },
];

export const ServiceFeatureCards: React.FC = () => {
  return (
    <section
      className="py-14 md:py-20 bg-slate-50/50 border-b border-slate-100"
      id="platform-services"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
            At a glance
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Key details about ordering, payments, and reaching our team.
          </p>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 pt-8 border-t border-slate-200/80"
          id="services-stagger-grid"
        >
          {USEFUL_DETAILS.map((item) => (
            <div key={item.id} id={`service-card-${item.id}`}>
              <p className="text-xs font-mono text-slate-400 tabular-nums mb-2">
                {item.index}
              </p>
              <h3 className="text-base font-bold text-slate-900 font-display mb-3">
                {item.title}
              </h3>
              <ul className="space-y-2 text-sm text-slate-600">
                {item.points.map((point) => (
                  <li key={point} className="leading-snug flex items-start gap-2">
                    <span className="text-slate-400 mt-0.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
