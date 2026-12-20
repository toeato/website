import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { CONTACT_INFO } from "../config/contactInfo";

export interface FAQItem {
  question: string;
  answer: string;
}

export const HOME_FAQ_DATA: FAQItem[] = [
  {
    question: "What is Toeato and which apps are available?",
    answer:
      "Toeato is a local food delivery service in Nepal. Customers can order via Android, iOS, or web at app.toeato.com. Restaurant partners manage orders on web or Android devices, and delivery riders use the Toeato Rider app on Android.",
  },
  {
    question: "How do restaurants receive and manage incoming orders?",
    answer:
      "Restaurant partners receive new orders directly on their Android phone, tablet, or web browser. Staff can confirm orders, share estimated preparation times, and mark dishes unavailable anytime ingredients run out.",
  },
  {
    question: "How are orders delivered to customers?",
    answer:
      "Once a restaurant accepts an order and starts preparing the meal, a nearby Toeato delivery rider picks it up and brings it directly to the customer address.",
  },
  {
    question: "What payment options does Toeato accept?",
    answer:
      "Toeato supports Cash on Delivery (COD) as well as digital payments including eSewa, Khalti, ConnectIPS, and Fonepay.",
  },
  {
    question: "How can a restaurant or cloud kitchen partner with Toeato?",
    answer:
      "Restaurants can apply online through our registration page or contact our local team. Onboarding is free, and we help set up your menu and get started on any standard phone, tablet, or laptop.",
  },
  {
    question: "How are delivery riders paid?",
    answer:
      "Delivery riders earn a base trip pay plus distance allowance, along with 100% of customer tips. Earnings are paid out weekly to eSewa, Khalti, or a Nepali bank account.",
  },
];

export const HomeFAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="py-20 md:py-28 bg-white border-b border-slate-100"
      id="faq"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fe3c5b] mb-3">
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
            Common questions
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Straightforward answers about ordering, partnering as a restaurant,
            and delivering with Toeato.
          </p>
        </div>

        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {HOME_FAQ_DATA.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  id={`faq-btn-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  className="w-full text-left py-5 flex items-center justify-between gap-4 hover:text-[#fe3c5b] transition-colors focus:outline-none"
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
                  <div
                    id={`faq-answer-${idx}`}
                    role="region"
                    aria-labelledby={`faq-btn-${idx}`}
                    className="pb-5 pr-8 text-sm text-slate-600 leading-relaxed"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-sm text-slate-600">
          Have another question?{" "}
          <Link
            to="/contact"
            className="font-semibold text-[#fe3c5b] hover:underline"
          >
            Contact our team in {CONTACT_INFO.address.city}
          </Link>
        </p>
      </div>
    </section>
  );
};
