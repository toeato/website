import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronDown,
  HelpCircle,
  CheckCircle2,
  Smartphone,
  Store,
  Bike,
  ShieldCheck,
} from "lucide-react";
import { TOEATO_INFO } from "../data/mockData";

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}

export const HOME_FAQ_DATA: FAQItem[] = [
  {
    question:
      "What is Toeato and what platforms are supported for each user role?",
    answer:
      "Toeato is an end-to-end food delivery software and restaurant management platform. Platform availability is tailored for each stakeholder:\n• Customer App & Web: Available on Android, iOS, and Web (app.toeato.com), providing instant food discovery, live courier tracking, and Cash on Delivery.\n• Delivery Rider App: Available for Android, optimized for low battery usage, proximity dispatch, turn-by-turn navigation, and masked customer calling.\n• Restaurant Suite: Available on Web (dashboard.toeato.com) and Android tablets, offering acoustic kitchen order ticketing (KOT), prep-time dials, and real-time 86 stock toggles.",
    category: "Platforms & Apps",
  },
  {
    question:
      "How do restaurants receive and manage orders through Kitchen Order Ticketing (KOT)?",
    answer:
      "Restaurant partners use our dedicated kitchen tablet app (Android) or web portal. When a customer places an order, the terminal emits a loud acoustic chime. Chefs confirm orders with one tap, choose preparation times (15, 20, or 35 minutes), and instantly 86 (mark sold-out) ingredients when supplies run low. There are zero paper slips to lose.",
    category: "Kitchen Management",
  },
  {
    question: "How does the courier proximity dispatch algorithm work?",
    answer:
      "Toeato uses an automated geospatial dispatch algorithm instead of broadcasting orders to every courier. It synchronizes the estimated stove completion time with rider GPS coordinates, assigning the closest active delivery courier just as the food is boxed. This ensures meals arrive piping hot and eliminates idle waiting.",
    category: "Logistics",
  },
  {
    question:
      "Does Toeato support Cash on Delivery (COD) in Nepal and how is cash reconciled?",
    answer:
      "Yes, Cash on Delivery (COD) is natively supported alongside digital payment options. Couriers collect cash at the customer doorstep, and all amounts are logged in real-time in the central operations database. Doorstep collections are audited systematically against our SalaryPayments module with zero cash disputes.",
    category: "Payments",
  },
  {
    question:
      "How can a restaurant or cloud kitchen partner with Toeato in Birgunj and Madhesh Province?",
    answer:
      "Restaurants can apply through our online partner portal or contact our local operations office in Birgunj. Our team helps photograph menus, configure Veg/Non-veg dietary tags, provide tablet training, and launch your kitchen on the platform with zero hardware lock-in.",
    category: "Partnerships",
  },
  {
    question:
      "How are delivery couriers paid and what safety protections exist?",
    answer:
      "Delivery partners earn transparent kilometer rates plus delivery incentives. All earnings and tip pass-throughs are tracked in the rider app and settled on time. Couriers also benefit from automated phone call masking (protecting personal phone numbers) and dedicated dispatch phone support.",
    category: "Riders",
  },
];

export const HomeFAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="py-20 md:py-28 bg-white border-t border-slate-100 relative"
      id="faq"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-[#FE3C5B] text-xs font-bold uppercase tracking-wider mb-3 border border-rose-500/20 font-mono">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Frequently Asked Questions</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
            Everything you need to know about Toeato.
          </h2>

          <p className="mt-3 text-base text-slate-600 max-w-2xl mx-auto">
            Clear answers about app availability, kitchen order ticketing,
            proximity courier dispatch, and cash reconciliation.
          </p>
        </div>

        {/* Platform Quick Summary Banner */}
        <div className="mb-10 p-5 rounded-2xl bg-slate-50 border border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          <div className="p-3 rounded-xl bg-white border border-slate-200/60 shadow-xs">
            <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-900 mb-1">
              <Smartphone className="w-4 h-4 text-[#FE3C5B]" />
              <span>Customer App</span>
            </div>
            <span className="inline-block px-2 py-0.5 rounded text-[11px] font-bold bg-rose-500/15 text-[#FE3C5B] font-mono">
              Android & iOS
            </span>
          </div>

          <div className="p-3 rounded-xl bg-white border border-slate-200/60 shadow-xs">
            <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-900 mb-1">
              <Bike className="w-4 h-4 text-emerald-600" />
              <span>Delivery Fleet</span>
            </div>
            <span className="inline-block px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-500/15 text-emerald-700 font-mono">
              Android App
            </span>
          </div>

          <div className="p-3 rounded-xl bg-white border border-slate-200/60 shadow-xs">
            <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-slate-900 mb-1">
              <Store className="w-4 h-4 text-amber-600" />
              <span>Restaurant Suite</span>
            </div>
            <span className="inline-block px-2 py-0.5 rounded text-[11px] font-bold bg-amber-500/15 text-amber-800 font-mono">
              Web & Android
            </span>
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {HOME_FAQ_DATA.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border border-slate-200 rounded-2xl overflow-hidden transition-colors bg-white shadow-xs"
              >
                <button
                  type="button"
                  id={`faq-btn-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 bg-white hover:bg-slate-50/80 transition-colors focus:outline-none"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                >
                  <span className="font-bold text-slate-900 text-sm sm:text-base font-display">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? "bg-rose-500/10 text-[#FE3C5B] rotate-180"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.28,
                        ease: [0.04, 0.62, 0.23, 0.98],
                      }}
                      className="overflow-hidden"
                    >
                      <div
                        id={`faq-answer-${idx}`}
                        role="region"
                        aria-labelledby={`faq-btn-${idx}`}
                        className="px-5 sm:px-6 pb-6 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100 bg-slate-50/40 whitespace-pre-line"
                      >
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Still have questions? */}
        <div className="mt-12 text-center text-xs text-slate-600">
          <span>Still have questions about our restaurant platform? </span>
          <Link
            to="/contact"
            className="font-bold text-[#FE3C5B] hover:underline"
          >
            Contact our operations team in Birgunj
          </Link>
        </div>
      </div>
    </section>
  );
};
