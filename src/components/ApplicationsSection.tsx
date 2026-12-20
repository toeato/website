import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_INFO } from "../config/contactInfo";

type AppRole = "customer" | "restaurant" | "delivery";

const ROLE_TABS: { id: AppRole; label: string; platform: string }[] = [
  { id: "customer", label: "Customer", platform: "Android, iOS & Web" },
  { id: "restaurant", label: "Restaurant", platform: "Web & Android" },
  { id: "delivery", label: "Delivery Rider", platform: "Android" },
];

export const ApplicationsSection: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<AppRole>("customer");

  return (
    <section
      className="py-20 md:py-28 bg-white border-b border-slate-100"
      id="applications"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fe3c5b] mb-3">
            Apps &amp; Access
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
            Get the right Toeato app
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Choose your role below to open the web portal, download the mobile
            app, or start partner onboarding.
          </p>
        </div>

        {/* Clean underline tabs */}
        <div
          className="flex flex-wrap gap-6 sm:gap-10 border-b border-slate-200 mb-10"
          role="tablist"
          aria-label="Toeato Applications"
        >
          {ROLE_TABS.map((tab) => {
            const isActive = selectedRole === tab.id;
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

        {selectedRole === "customer" && (
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900 font-display">
                Toeato for Customers
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Browse menus from local restaurants across 2 active cities,
                choose delivery or reorder favorites, and pay conveniently at
                your doorstep or online.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-100 text-sm text-slate-700">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Ordering Experience
                </p>
                <ul className="space-y-2">
                  <li>Available in both English and Nepali</li>
                  <li>Filter for pure vegetarian and local cuisine options</li>
                  <li>Save home, office, and other delivery addresses</li>
                  <li>
                    Order directly in your browser without downloading an app
                  </li>
                </ul>
              </div>
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Payment Methods
                </p>
                <ul className="space-y-2">
                  <li>Cash on Delivery (COD)</li>
                  <li>eSewa and Khalti digital wallets</li>
                  <li>ConnectIPS and Fonepay</li>
                  <li>Works smoothly on everyday mobile data connections</li>
                </ul>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-3">
              <a
                href={CONTACT_INFO.customerWeb}
                target="_blank"
                rel="noopener noreferrer"
                id="section-customer-web-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#fe3c5b] hover:bg-[#e02847] text-white rounded-lg font-semibold text-sm transition-colors"
              >
                <span>Order on Web</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={CONTACT_INFO.apps.userAndroid}
                target="_blank"
                rel="noopener noreferrer"
                id="section-customer-android-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-slate-300 hover:border-slate-900 text-slate-800 rounded-lg font-semibold text-sm transition-colors"
              >
                <span>Google Play (Android)</span>
                <ArrowUpRight className="w-4 h-4 text-slate-500" />
              </a>
              <a
                href={CONTACT_INFO.apps.userIOS}
                target="_blank"
                rel="noopener noreferrer"
                id="section-customer-ios-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-slate-300 hover:border-slate-900 text-slate-800 rounded-lg font-semibold text-sm transition-colors"
              >
                <span>App Store (iOS)</span>
                <ArrowUpRight className="w-4 h-4 text-slate-500" />
              </a>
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
                  <li>Dedicated local onboarding and support team</li>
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
                  <li>Insulated thermal bag and local team support</li>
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
