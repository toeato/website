import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  CheckCircle2,
  Layers,
  HelpCircle,
  ChevronDown,
  XCircle,
} from "lucide-react";
import { CustomerShowcase } from "../components/CustomerShowcase";
import { RestaurantSuite } from "../components/RestaurantSuite";
import { DeliveryExperience } from "../components/DeliveryExperience";
import { AdminDashboardPreview } from "../components/AdminDashboardPreview";
import { ApplicationsSection } from "../components/ApplicationsSection";
import { InteractiveFeatureOverview } from "../components/InteractiveFeatureOverview";
import { ScrollReveal } from "../components/ScrollReveal";



const FAQ_ITEMS = [
  {
    question: "What is Toeato food delivery software?",
    answer:
      "Toeato is an end-to-end food delivery software and restaurant management platform. It combines mobile apps for consumers, a kitchen order ticketing (KOT) suite for restaurants, automated proximity-based courier dispatch, and an operations dashboard for centralized financial and order auditing.",
  },
  {
    question:
      "How does the restaurant management platform handle kitchen order tickets (KOT)?",
    answer:
      "Toeato provides a dedicated kitchen tablet suite with instant acoustic alerts for new orders, one-tap preparation timers (15, 20, 35 minutes), real-time 86/sold-out ingredient toggles, and direct order status transitions that automatically notify couriers and customers without paper ticket loss.",
  },
  {
    question: "Does Toeato support Cash on Delivery (COD) in Nepal?",
    answer:
      "Yes. Toeato was engineered from the ground up to support Cash on Delivery (COD) as well as digital wallets. Couriers reconcile doorstep cash collections systematically through our centralized SalaryPayments and COD ledger audit module.",
  },
  {
    question: "How does the courier dispatch algorithm assign delivery riders?",
    answer:
      "Our dispatch algorithm evaluates rider proximity, historical street travel speeds, kitchen prep completion times, and order volume to assign the closest active courier right as the meal leaves the stove, minimizing idle food waiting time and ensuring food stays hot.",
  },
  {
    question:
      "Can multi-branch restaurants synchronize menus across locations?",
    answer:
      "Yes. The Toeato restaurant management platform supports enterprise multi-outlet chains with centralized master menu controls, localized pricing, branch-level kitchen terminals, and unified financial analytics.",
  },
];

const COMPARISON_ROWS = [
  {
    feature: "Kitchen Order Ticketing (KOT)",
    legacy: "Paper slips, thermal printers prone to jamming, missed orders",
    toeato:
      "Acoustic chime tablet alerts, one-tap prep dials (15/20/35m), zero lost tickets",
  },
  {
    feature: "Courier Dispatch Method",
    legacy: "Manual phone calls or unoptimized broadcast to all riders",
    toeato:
      "Automated geospatial proximity algorithm synced with stove finish time",
  },
  {
    feature: "Cash on Delivery (COD) Reconciliation",
    legacy: "Manual paper diaries, delayed weekly ledger disputes",
    toeato:
      "Automated real-time COD ledger & central SalaryPayments audit module",
  },
  {
    feature: "Menu & Stock Out (86) Controls",
    legacy: "Calling support center to delist items (takes hours)",
    toeato: "Instant one-tap sold-out toggle directly from the kitchen tablet",
  },
  {
    feature: "POS & API Integration",
    legacy: "Closed proprietary silos with expensive integration fees",
    toeato: "Open REST API, webhook events, and TypeScript/Python SDKs",
  },
];

export const ProductPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState<
    "all" | "customer" | "restaurant" | "delivery" | "admin"
  >("all");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="pt-24 pb-20 bg-white min-h-screen" id="product-page">
      {/* Product Hero Banner */}
      <ScrollReveal direction="up" distance={30} duration={0.6}>
        <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fe3c5b]/10 text-[#fe3c5b] text-xs font-bold uppercase tracking-wider mb-4 border border-[#fe3c5b]/20">
              <Layers className="w-3.5 h-3.5" />
              <span>Full-Stack Food Delivery Software & Platform</span>
            </span>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight font-display text-balance leading-[1.15] sm:leading-[1.1]">
              A cohesive suite of four specialized applications.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Every participant in the food delivery cycle gets a software
              interface engineered specifically for their physical
              environment—whether on a bustling city street, a humid kitchen
              counter, or a back-office operations desk.
            </p>

            {/* Quick Jump Filter Bar */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
              {[
                {
                  id: "all",
                  label: "All Product Suites",
                  color: "bg-slate-900",
                },
                {
                  id: "customer",
                  label: "Consumer App (Android & iOS)",
                  color: "bg-[#fe3c5b]",
                },
                {
                  id: "restaurant",
                  label: "Kitchen KOT Suite",
                  color: "bg-amber-600",
                },
                {
                  id: "delivery",
                  label: "Rider Fleet App",
                  color: "bg-emerald-600",
                },
                {
                  id: "admin",
                  label: "Admin Operations",
                  color: "bg-blue-600",
                },
              ].map((btn) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeSection === btn.id}
                  key={btn.id}
                  onClick={() => setActiveSection(btn.id as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeSection === btn.id
                      ? `${btn.color} text-white shadow-md ring-2 ring-slate-900/10`
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Interactive Feature Overview: Hover over feature names to preview live dashboard module */}
      <ScrollReveal direction="up" distance={35} delay={0.05}>
        <InteractiveFeatureOverview />
      </ScrollReveal>

      {/* Component Sections depending on active filter */}
      <AnimatePresence mode="wait">
        {(activeSection === "all" || activeSection === "customer") && (
          <ScrollReveal
            direction="up"
            distance={35}
            delay={0.05}
            key="customer-section"
          >
            <div id="customer">
              <CustomerShowcase />
            </div>
          </ScrollReveal>
        )}

        {(activeSection === "all" || activeSection === "restaurant") && (
          <ScrollReveal
            direction="up"
            distance={35}
            delay={0.05}
            key="restaurant-section"
          >
            <div id="restaurant">
              <RestaurantSuite />
            </div>
          </ScrollReveal>
        )}

        {(activeSection === "all" || activeSection === "delivery") && (
          <ScrollReveal
            direction="up"
            distance={35}
            delay={0.05}
            key="delivery-section"
          >
            <div id="delivery">
              <DeliveryExperience />
            </div>
          </ScrollReveal>
        )}

        {(activeSection === "all" || activeSection === "admin") && (
          <ScrollReveal
            direction="up"
            distance={35}
            delay={0.05}
            key="admin-section"
          >
            <div id="admin">
              <AdminDashboardPreview />
            </div>
          </ScrollReveal>
        )}
      </AnimatePresence>

      {/* Comparison Matrix: Modern Food Delivery Software vs Legacy Systems */}
      <ScrollReveal direction="up" distance={40} delay={0.1}>
        <section
          className="py-20 bg-slate-50 border-t border-slate-200/80"
          id="comparison-matrix"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs font-mono uppercase tracking-wider text-[#fe3c5b] font-bold">
                Why High-Volume Kitchens Choose Toeato
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 font-display">
                Modern Food Delivery Software vs. Fragmented Legacy Systems
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                Traditional restaurant takeaway systems rely on fragile
                printers, disconnected phone calls, and manual cash notebooks.
                Toeato unifies the entire lifecycle into an automated
                operational engine.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-slate-900 text-white border-b border-slate-800">
                      <th className="p-4 sm:p-5 font-bold uppercase tracking-wider text-xs font-mono">
                        Platform Capability
                      </th>
                      <th className="p-4 sm:p-5 font-semibold text-slate-400 text-xs uppercase tracking-wider font-mono">
                        Legacy Fragmented Aggregators
                      </th>
                      <th className="p-4 sm:p-5 font-bold text-[#ff6b7d] text-xs uppercase tracking-wider font-mono bg-slate-950">
                        Toeato Unified Platform
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {COMPARISON_ROWS.map((row, idx) => (
                      <tr
                        key={idx}
                        className={
                          idx % 2 === 0 ? "bg-white" : "bg-slate-50/50"
                        }
                      >
                        <td className="p-4 sm:p-5 font-bold text-slate-900 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span>{row.feature}</span>
                        </td>
                        <td className="p-4 sm:p-5 text-slate-500">
                          <span className="flex items-center gap-2 text-rose-700/80">
                            <XCircle className="w-4 h-4 shrink-0 text-rose-500" />
                            <span>{row.legacy}</span>
                          </span>
                        </td>
                        <td className="p-4 sm:p-5 font-medium text-slate-900 bg-rose-50/20">
                          <span className="flex items-center gap-2 text-slate-800 font-semibold">
                            <CheckCircle2 className="w-4 h-4 shrink-0 text-[#fe3c5b]" />
                            <span>{row.toeato}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Embedded Toeato Applications Suite */}
      <ScrollReveal direction="up" distance={35} delay={0.05}>
        <ApplicationsSection />
      </ScrollReveal>

      {/* Schema.org FAQ Section with Accordions */}
      <ScrollReveal direction="up" distance={35} delay={0.1}>
        <section
          className="py-20 bg-white border-t border-slate-100"
          id="product-faqs"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Frequently Asked Questions</span>
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 font-display">
                Food Delivery Software & Restaurant Management FAQs
              </h2>
              <p className="mt-3 text-sm text-slate-600">
                Detailed answers to common questions about onboarding
                restaurants, courier dispatch algorithms, and cash
                reconciliation.
              </p>
            </div>

            <div className="space-y-3">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="border border-slate-200 rounded-2xl overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 bg-white hover:bg-slate-50 transition-colors"
                    >
                      <span className="font-bold text-slate-900 text-sm sm:text-base">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#fe3c5b]" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="p-4 sm:p-5 pt-0 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100 bg-slate-50/50">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
};
