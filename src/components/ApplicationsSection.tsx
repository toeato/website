import React from "react";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_INFO } from "../config/contactInfo";
import { AppStoreBadges } from "./AppStoreBadges";

export const ApplicationsSection: React.FC = () => {
  return (
    <section
      className="py-14 md:py-20 bg-white border-b border-slate-100"
      id="applications"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
            Customer App
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            Order directly in your browser or install the Toeato app on Android
            and iOS.
          </p>
        </div>

        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-100 text-sm text-slate-600">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Included Features
              </p>
              <ul className="space-y-1.5">
                <li>English and Nepali interface</li>
                <li>Pure vegetarian and cuisine filters</li>
                <li>Saved home, office, and other addresses</li>
                <li>Order in browser without installing an app</li>
              </ul>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Accepted Payments
              </p>
              <ul className="space-y-1.5">
                <li>Cash on Delivery (COD)</li>
                <li>eSewa and Khalti</li>
                <li>ConnectIPS and Fonepay</li>
              </ul>
            </div>
          </div>

          {/* Minimal Play Store & App Store Redirect Container */}
          <div
            id="customer-store-redirect-container"
            className="p-5 sm:p-6 rounded-xl bg-slate-50/70 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
          >
            <div className="space-y-1">
              <p className="text-sm font-semibold text-slate-900">
                Download Toeato for Android or iOS
              </p>
              <p className="text-xs text-slate-600">
                4.5+ rating (500+ reviews) · Redirects to Google Play or the App
                Store.
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-2.5 shrink-0">
              <AppStoreBadges idPrefix="section-customer" showExternalHint />
              <a
                href={CONTACT_INFO.customerWeb}
                target="_blank"
                rel="noopener noreferrer"
                id="section-customer-web-btn"
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 hover:text-[#fe3c5b] transition-colors"
              >
                <span>Or open web ordering at app.toeato.com</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
