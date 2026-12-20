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
    question: "What is Toeato and where can I order?",
    answer:
      "Toeato is an online food delivery service in Nepal. You can browse nearby restaurants and place orders using the Toeato Customer App on Android (Google Play), iOS (App Store), or directly in your browser at app.toeato.com.",
  },
  {
    question: "Do I need to download an app to place an order?",
    answer:
      "No. You can browse menus, save delivery addresses, and check out straight from your mobile or desktop browser at app.toeato.com without installing an app.",
  },
  {
    question: "How are orders delivered to my doorstep?",
    answer:
      "Once a neighborhood restaurant confirms your order and prepares the meal, a nearby Toeato delivery rider picks it up and brings it directly to your chosen address.",
  },
  {
    question: "What payment options does Toeato accept?",
    answer:
      "Toeato supports Cash on Delivery (COD) as well as digital payments including eSewa, Khalti, ConnectIPS, and Fonepay.",
  },
  {
    question: "Can I use Toeato in Nepali or filter for vegetarian food?",
    answer:
      "Yes. The customer ordering experience works in both English and Nepali, and includes filters for pure vegetarian and regional cuisine options.",
  },
  {
    question: "How do Refer & Earn credits and order reward points work?",
    answer:
      "Once you have at least Rs 1,000 in prior orders, you can generate a unique referral code. When someone uses your code, you both receive 10 referral credits (1 credit = Rs 1). If an account deletes its profile and later signs up again with the same mobile number or email address, it cannot use another referral code. You also earn 1% of the item total on every order (excluding delivery charges and tips—for example, Rs 1 on a Rs 100 item total even if the payable total is Rs 150). Both referral credits and order points can be redeemed together on any order with no minimum order required.",
  },
  {
    question: "How do I get help with an order or delete my account?",
    answer:
      "You can contact our support team by phone or email anytime during support hours, or request permanent account deletion through our online form at /delete_account.",
  },
];

export const HomeFAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="py-14 md:py-20 bg-white border-b border-slate-100"
      id="faq"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
            Common questions
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Quick answers about ordering, payments, and delivery.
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
