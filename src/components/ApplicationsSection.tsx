import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_INFO } from "../config/contactInfo";
import { AppStoreBadges } from "./AppStoreBadges";

type AppRole = "customer" | "restaurant" | "delivery";

const ROLE_TABS: { id: AppRole; label: string; platform: string }[] = [
  { id: "customer", label: "Customer", platform: "Android, iOS & Web" },
  { id: "restaurant", label: "Restaurant", platform: "Web & Android" },
  { id: "delivery", label: "Delivery Rider", platform: "Android" },
];

interface ApplicationsSectionProps {
  showPartnerApps?: boolean;
}

export const ApplicationsSection: React.FC<ApplicationsSectionProps> = ({
  showPartnerApps = false,
}) => {
  const [selectedRole, setSelectedRole] = useState<AppRole>("customer");
  const activeRole: AppRole = showPartnerApps ? selectedRole : "customer";

  return (
    <section
      className="py-14 md:py-20 bg-white border-b border-slate-100"
      id="applications"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          {showPartnerApps && (
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500 mb-2">
              Apps &amp; Access
            </p>
          )}
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight font-display">
            {showPartnerApps ? "Get the right Toeato app" : "Customer App"}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
            {showPartnerApps
              ? "Choose your role below to open the web portal, download the mobile app, or start partner onboarding."
              : "Order directly in your browser or install the Toeato app on Android and iOS."}
          </p>
        </div>

        {/* Clean underline tabs (only shown on Product page) */}
        {showPartnerApps && (
          <div
            className="flex flex-wrap gap-6 sm:gap-10 border-b border-slate-200 mb-10"
            role="tablist"
            aria-label="Toeato Applications"
          >
            {ROLE_TABS.map((tab) => {
              const isActive = activeRole === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`app-role-${tab.id}-tab`}
                  aria-selected={isActive}
                  onClick={() => setSelectedRole(tab.id)}
                  className={`pb-4 text-left transition-colors border-b-2 -mb-px ${
                    isActive
                      ? "border-[#fe3c5b] text-slate-900"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <span className="block text-sm sm:text-base font-bold font-display">
                    {tab.label}
                  </span>
                  <span className="block text-xs text-slate-500 mt-0.5">
                    {tab.platform}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {activeRole === "customer" && (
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
                  4.5+ rating (500+ reviews) · Redirects to Google Play or the
                  App Store.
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
        )}

        {selectedRole === "restaurant" && (
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900 font-display">
                Toeato for Restaurant Partners
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Receive incoming food orders on any standard Android phone,
                tablet, or web browser. Keep your menu updated and receive
                regular bank payouts with clear statements.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-100 text-sm text-slate-700">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Day-to-Day Use
                </p>
                <ul className="space-y-2">
                  <li>
                    Accept new orders and share estimated preparation times
                  </li>
                  <li>Mark items unavailable whenever ingredients run out</li>
                  <li>Runs on everyday phones, tablets, or laptops</li>
                  <li>Dedicated onboarding and support team</li>
                </ul>
              </div>
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Onboarding &amp; Payouts
                </p>
                <ul className="space-y-2">
                  <li>Free signup with zero listing fee</li>
                  <li>Complimentary help digitizing your printed menu</li>
                  <li>Offer discounts and special promotions anytime</li>
                  <li>Weekly bank settlements with clear sales summaries</li>
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-3">
              <a
                href={CONTACT_INFO.apps.restaurant}
                target="_blank"
                rel="noopener noreferrer"
                id="section-restaurant-android-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#fe3c5b] hover:bg-[#e02847] text-white rounded-lg font-semibold text-sm transition-colors"
              >
                <span>Download Restaurant App</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link
                to="/register?role=restaurant"
                id="section-restaurant-register-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-slate-300 hover:border-slate-900 text-slate-800 rounded-lg font-semibold text-sm transition-colors"
              >
                <span>Register Restaurant</span>
              </Link>
              <Link
                to="/contact?role=restaurant"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                <span>Contact Partner Support</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

        {selectedRole === "delivery" && (
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900 font-display">
                Toeato for Delivery Riders
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Pick flexible shifts, deliver meals across your neighborhood,
                and receive transparent weekly earnings directly to your digital
                wallet or bank account.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-100 text-sm text-slate-700">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Rider Essentials
                </p>
                <ul className="space-y-2">
                  <li>Clear pickup and drop-off details on every trip</li>
                  <li>Low battery usage for longer shifts</li>
                  <li>Phone number privacy during customer calls</li>
                  <li>Insulated thermal bag and rider support team</li>
                </ul>
              </div>
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Earnings &amp; Payouts
                </p>
                <ul className="space-y-2">
                  <li>Base trip allowance plus per-kilometer pay</li>
                  <li>100% of customer tips go to the rider</li>
                  <li>Clear Cash on Delivery balance tracking</li>
                  <li>Weekly payouts via eSewa, Khalti, or bank transfer</li>
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-3">
              <a
                href={CONTACT_INFO.apps.delivery}
                target="_blank"
                rel="noopener noreferrer"
                id="section-rider-android-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#fe3c5b] hover:bg-[#e02847] text-white rounded-lg font-semibold text-sm transition-colors"
              >
                <span>Download Rider App</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link
                to="/register?role=rider"
                id="section-rider-register-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-slate-300 hover:border-slate-900 text-slate-800 rounded-lg font-semibold text-sm transition-colors"
              >
                <span>Apply as Delivery Partner</span>
              </Link>
              <Link
                to="/contact?role=delivery"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                <span>Rider Support</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
