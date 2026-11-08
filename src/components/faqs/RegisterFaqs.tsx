import { RIDER_FAQS, RESTAURANT_FAQS } from "../../config/faqs";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface Props {
  activeRole: string;
}

export const RegisterFaqs: React.FC<Props> = ({ activeRole }) => {
  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return (
    <section
      className="mt-16 pt-12 border-t border-slate-200/90"
      id="partner-faq-section"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <span className="text-xs font-mono uppercase tracking-wider text-[#fe3c5b] font-bold">
            Clear Answers
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1 font-display">
            Frequently Asked Questions for{" "}
            {activeRole === "rider" ? "Couriers" : "Restaurants"}
          </h2>
        </div>

        <div className="space-y-3">
          {(activeRole === "rider" ? RIDER_FAQS : RESTAURANT_FAQS).map(
            (faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors"
                  >
                    <span className="pr-4">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#fe3c5b]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            },
          )}
        </div>
      </div>
    </section>
  );
};
