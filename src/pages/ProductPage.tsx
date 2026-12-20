import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ApplicationsSection } from "../components/ApplicationsSection";

const PRODUCT_OVERVIEW = [
  {
    index: "01",
    title: "Customer Ordering",
    platforms: "Android, iOS & Web",
    description:
      "Simple browsing and ordering for local diners. View nearby restaurants, filter by veg or non-veg preferences, save addresses, and pay online or with Cash on Delivery.",
  },
  {
    index: "02",
    title: "Restaurant Management",
    platforms: "Web & Android",
    description:
      "Receive incoming orders on any everyday phone, tablet, or browser. Confirm orders, share preparation times, pause sold-out dishes, and review weekly bank payout statements.",
  },
  {
    index: "03",
    title: "Delivery Rider App",
    platforms: "Android",
    description:
      "Clear pickup and delivery instructions, flexible shift hours, masked phone calls for privacy, and transparent weekly earnings sent straight to eSewa, Khalti, or a bank account.",
  },
];

const FAQ_ITEMS = [
  {
    question: "What is Toeato?",
    answer:
      "Toeato is a local food delivery platform connecting diners, neighborhood restaurants, and delivery riders across 2 active cities in Nepal.",
  },
  {
    question: "What device do restaurants need to accept orders?",
    answer:
      "Any standard Android smartphone, tablet, or web browser works. Restaurants do not need to purchase proprietary hardware to get started.",
  },
  {
    question: "Does Toeato support Cash on Delivery (COD)?",
    answer:
      "Yes. Customers can pay with Cash on Delivery as well as eSewa, Khalti, ConnectIPS, and Fonepay.",
  },
  {
    question: "How do restaurants get paid for completed orders?",
    answer:
      "Toeato sends clear weekly sales summaries and transfers payouts directly to the restaurant's registered commercial bank account.",
  },
  {
    question: "Can restaurants with more than one branch join?",
    answer:
      "Yes. Multi-branch restaurants can list each outlet on Toeato with its own menu, opening hours, and local delivery coverage.",
  },
];

const COMPARISON_ROWS = [
  {
    topic: "Receiving Orders",
    without: "Phone calls and handwritten slips that are easy to miss",
    withToeato: "Clear incoming orders on a phone, tablet, or web browser",
  },
  {
    topic: "Menu Updates",
    without: "Printing new menus or calling support to remove sold-out dishes",
    withToeato: "Update prices and mark items unavailable anytime",
  },
  {
    topic: "Local Delivery",
    without: "Hiring and managing your own full-time delivery staff",
    withToeato: "On-demand delivery handled by Toeato riders",
  },
  {
    topic: "Payment Records",
    without: "Tracking cash and wallet payments across separate notebooks",
    withToeato: "Clear weekly payout summaries for COD and online orders",
  },
];

export const ProductPage: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <div className="pt-24 bg-white min-h-screen" id="product-page">
      {/* Header */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fe3c5b] mb-4">
            Product Overview
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-display text-balance leading-[1.12]">
            Simple tools for diners, restaurants, and riders.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Every part of Toeato is designed to stay clear and easy to use—no
            complicated hardware, no clutter, just straightforward food
            ordering and delivery.
          </p>
        </div>
      </section>

      {/* Clean 3-column Product Breakdown */}
      <section className="py-16 md:py-24 bg-slate-50/60 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {PRODUCT_OVERVIEW.map((item) => (
              <div key={item.index} className="space-y-3">
                <p className="text-xs font-mono text-slate-400 tabular-nums">
                  {item.index} · {item.platforms}
                </p>
                <h2 className="text-xl font-bold text-slate-900 font-display">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Minimal Comparison Table */}
      <section
        className="py-16 md:py-24 bg-white border-b border-slate-100"
        id="comparison-matrix"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fe3c5b] mb-3">
              Comparison
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-display">
              Managing delivery with and without Toeato
            </h2>
          </div>

          <div className="overflow-x-auto border-y border-slate-200">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                  <th className="py-4 pr-6 font-semibold">Area</th>
                  <th className="py-4 px-6 font-semibold">Manual Setup</th>
                  <th className="py-4 pl-6 font-semibold text-slate-900">
                    With Toeato
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.topic}>
                    <td className="py-4 pr-6 font-semibold text-slate-900 whitespace-nowrap">
                      {row.topic}
                    </td>
                    <td className="py-4 px-6 text-slate-500">{row.without}</td>
                    <td className="py-4 pl-6 text-slate-800 font-medium">
                      {row.withToeato}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Apps & Access */}
      <ApplicationsSection />

      {/* FAQs */}
      <section className="py-16 md:py-24 bg-slate-50/60" id="product-faqs">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fe3c5b] mb-3">
              FAQ
            </p>
            <h2 className="text-3xl font-extrabold text-slate-900 font-display">
              Product questions
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left py-5 flex items-center justify-between gap-4 hover:text-[#fe3c5b] transition-colors"
                  >
                    <span className="font-semibold text-slate-900 text-sm sm:text-base font-display">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#fe3c5b]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
