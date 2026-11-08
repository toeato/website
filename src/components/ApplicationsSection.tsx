import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  Smartphone,
  Store,
  Bike,
  Apple,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Globe,
} from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { TOEATO_INFO } from "../data/mockData";

export const ApplicationsSection: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<
    "customer" | "restaurant" | "delivery"
  >("customer");

  return (
    <section
      className="py-20 md:py-28 bg-slate-50 border-t border-slate-200/80 relative"
      id="applications"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 text-[#FE3C5B] text-xs font-bold uppercase tracking-wider mb-4 border border-rose-500/20">
            <Layers className="w-3.5 h-3.5" />
            <span>Multi-Platform Software Ecosystem</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#35485d] tracking-tight font-display">
            Toeato Applications
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Engineered specifically for each stakeholder. Select your role below
            to download the native application or launch the web terminal.
          </p>
        </div>

        {/* Interactive Application Container */}
        <div className="max-w-7xl mx-auto bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-200/90 overflow-hidden">
          {/* Role Navigation Bar */}
          <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50/70 p-2 gap-2" role="tablist" aria-label="Toeato Applications Suites">
            <button
              type="button"
              onClick={() => setSelectedRole("customer")}
              role="tab"
              aria-selected={selectedRole === "customer"}
              aria-label="Customer Suite: Android, iOS, and Web ordering applications"
              className={`py-3.5 px-3 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                selectedRole === "customer"
                  ? "bg-white text-[#FE3C5B] shadow-sm ring-1 ring-slate-200"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
              }`}
              id="app-role-customer-tab"
            >
              <Smartphone className="w-6 h-6 shrink-0" />
              <div className="flex flex-col items-start">
                <span className="truncate">Customer Suite</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-50 text-[#FE3C5B] border border-rose-100 hidden sm:inline-block">
                  Android, iOS & Web
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole("restaurant")}
              role="tab"
              aria-selected={selectedRole === "restaurant"}
              aria-label="Restaurant Suite: Web dashboard and Android KOT tablets"
              className={`py-3.5 px-3 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                selectedRole === "restaurant"
                  ? "bg-white text-amber-700 shadow-sm ring-1 ring-slate-200"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
              }`}
              id="app-role-restaurant-tab"
            >
              <Store className="w-6 h-6 shrink-0" />
              <div className="flex flex-col">
                <span className="truncate">Restaurant Suite</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 hidden sm:inline-block">
                  Web & Android
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole("delivery")}
              role="tab"
              aria-selected={selectedRole === "delivery"}
              aria-label="Rider Fleet: Android courier app and navigation"
              className={`py-3.5 px-3 rounded-2xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                selectedRole === "delivery"
                  ? "bg-white text-emerald-700 shadow-sm ring-1 ring-slate-200"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
              }`}
              id="app-role-delivery-tab"
            >
              <Bike className="w-6 h-6 shrink-0" />
              <div className="flex flex-col">
                <span className="truncate">Rider Fleet</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 hidden sm:inline-block">
                  Android
                </span>
              </div>
            </button>
          </div>

          {/* Active Role Content */}
          <div className="p-6 sm:p-10">
            {selectedRole === "customer" && (
              <motion.div
                key="customer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-rose-50/70 border border-rose-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white text-[#FE3C5B] shadow-xs flex items-center justify-center shrink-0">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        Toeato for Customers & Diners
                      </h3>
                      <p className="text-xs text-slate-600">
                        Available on{" "}
                        <strong>Android, iOS & Web (app.toeato.com)</strong>{" "}
                        across Nepal
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-rose-500/15 text-[#FE3C5B]">
                      v2.4 Live
                    </span>
                    <a
                      href={TOEATO_INFO.customerWeb}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded-full text-xs font-bold font-mono bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1 hover:bg-emerald-100 transition-colors"
                    >
                      <Globe className="w-3 h-3 text-emerald-600" />
                      <span>app.toeato.com</span>
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-600 leading-relaxed">
                  <div className="space-y-2.5">
                    <p className="font-semibold text-slate-800 text-xs uppercase tracking-wider">
                      Features & Capabilities:
                    </p>
                    <ul className="space-y-2 text-xs">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>
                          High-accuracy courier GPS telemetry with
                          second-by-second live ETA.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>
                          Bilingual interface with full support for Nepali and
                          English languages.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>
                          Filter strictly for 100% Pure Veg (Shuddha Shakahari)
                          and Halal kitchens.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>
                          <strong>Web Ordering Portal</strong>: Instant ordering
                          on desktop and mobile browsers at{" "}
                          <strong>app.toeato.com</strong> with zero app download
                          required.
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <p className="font-semibold text-slate-800 text-xs uppercase tracking-wider">
                      Payment & Ordering:
                    </p>
                    <ul className="space-y-2 text-xs">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>
                          Cash on Delivery (COD), eSewa, Khalti, ConnectIPS, and
                          Fonepay.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>
                          Optimized for rapid performance on 3G, 4G, and
                          broadband WiFi networks.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                        <span>
                          Reorder favorite meals with one tap and save
                          customized delivery addresses.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Direct Action Buttons */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <MagneticButton
                    href={TOEATO_INFO.customerWeb}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-[#FE3C5B] to-rose-600 hover:from-[#E02847] hover:to-rose-700 text-white rounded-xl font-bold text-xs shadow-md shadow-rose-600/25 transition-all"
                    id="section-customer-web-btn"
                  >
                    <Globe className="w-4 h-4" />
                    <span>Order on Web (app.toeato.com)</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </MagneticButton>

                  <MagneticButton
                    href={TOEATO_INFO.apps.userAndroid}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs shadow-md transition-all"
                    id="section-customer-android-btn"
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>Download on Android</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </MagneticButton>

                  <MagneticButton
                    href={TOEATO_INFO.apps.userIOS}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold text-xs shadow-md transition-all"
                    id="section-customer-ios-btn"
                  >
                    <Apple className="w-4 h-4" />
                    <span>Download on iOS</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                  </MagneticButton>
                </div>
              </motion.div>
            )}

            {selectedRole === "restaurant" && (
              <motion.div
                key="restaurant"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-amber-50/70 border border-amber-200/80">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white text-amber-700 shadow-xs flex items-center justify-center shrink-0">
                      <Store className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        Toeato Restaurant & Kitchen Suite
                      </h3>
                      <p className="text-xs text-slate-600">
                        Available on <strong>Web Portal</strong> and dedicated{" "}
                        <strong>Android Tablets</strong>
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-amber-200/60 text-amber-900">
                    Kitchen Terminal
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-600 leading-relaxed">
                  <div className="space-y-2.5">
                    <p className="font-semibold text-slate-800 text-xs uppercase tracking-wider">
                      Kitchen Order Ticketing (KOT):
                    </p>
                    <ul className="space-y-2 text-xs">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>
                          Acoustic alert loops that wake the terminal even in
                          standby mode.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>
                          One-tap preparation intervals (15m, 25m, 35m) feeding
                          directly into dispatch algorithms.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>
                          Instant 86/sold-out item toggle to halt orders when
                          ingredients deplete.
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <p className="font-semibold text-slate-800 text-xs uppercase tracking-wider">
                      Business & Settlements:
                    </p>
                    <ul className="space-y-2 text-xs">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>
                          Daily itemized sales audits and automated weekly bank
                          payouts.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>
                          Create flash discounts, promo codes, and loyalty
                          vouchers anytime.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>
                          Zero proprietary hardware lock-in — runs on standard
                          Android tablets.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Direct Action Buttons */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <MagneticButton
                    href={TOEATO_INFO.apps.restaurant}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-3 bg-[#FE3C5B] hover:bg-[#E02847] text-white rounded-xl font-bold text-xs shadow-md shadow-rose-600/25 transition-all"
                    id="section-rider-android-btn"
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>Download Restaurant App</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </MagneticButton>
                  <Link
                    to="/register?role=restaurant"
                    className="flex items-center gap-2 px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs shadow-md transition-all"
                    id="section-restaurant-register-btn"
                  >
                    <Store className="w-4 h-4 text-amber-400" />
                    <span>Register Restaurant Kitchen</span>
                  </Link>

                  <Link
                    to="/contact?role=restaurant"
                    className="flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-colors ml-auto"
                  >
                    <span>Request Tablet APK</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                  </Link>
                </div>
              </motion.div>
            )}

            {selectedRole === "delivery" && (
              <motion.div
                key="delivery"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white text-emerald-700 shadow-xs flex items-center justify-center shrink-0">
                      <Bike className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        Toeato Delivery Courier Fleet App
                      </h3>
                      <p className="text-xs text-slate-600">
                        Available for <strong>Android</strong> couriers across
                        Nepal
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-emerald-200/60 text-emerald-900">
                    Rider App
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-600 leading-relaxed">
                  <div className="space-y-2.5">
                    <p className="font-semibold text-slate-800 text-xs uppercase tracking-wider">
                      Fleet Features:
                    </p>
                    <ul className="space-y-2 text-xs">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>
                          Automated proximity dispatch matching stove timers
                          with rider coordinates.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>
                          Ultra low battery consumption designed for long
                          outdoor delivery shifts.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>
                          Virtual phone call masking to protect customer and
                          courier privacy.
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-2.5">
                    <p className="font-semibold text-slate-800 text-xs uppercase tracking-wider">
                      Earnings & Settlement:
                    </p>
                    <ul className="space-y-2 text-xs">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>
                          Transparent per-kilometer pay scale plus peak-hour
                          surge incentives.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>
                          Automatic Cash on Delivery (COD) balance auditing with
                          zero disputes.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>
                          100% tip pass-through directly credited to courier
                          accounts.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Direct Action Buttons */}
                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                  <MagneticButton
                    href={TOEATO_INFO.apps.delivery}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-3 bg-[#FE3C5B] hover:bg-[#E02847] text-white rounded-xl font-bold text-xs shadow-md shadow-rose-600/25 transition-all"
                    id="section-rider-android-btn"
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>Download Rider App</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </MagneticButton>

                  <Link
                    to="/register?role=rider"
                    className="flex items-center gap-2 px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs shadow-md transition-all"
                    id="section-rider-register-btn"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Apply as Delivery Partner</span>
                  </Link>

                  <Link
                    to="/contact?role=delivery"
                    className="flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-colors ml-auto"
                  >
                    <span>Rider Support</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                  </Link>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
