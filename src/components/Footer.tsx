import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Phone, Mail, MapPin } from "lucide-react";
import { TOEATO_INFO } from "../data/mockData";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-slate-50 text-slate-600 pt-12 pb-8 border-t border-slate-200"
      id="main-footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation & Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-10 border-b border-slate-200">
          {/* Brand & Contact */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-8 h-8 overflow-hidden rounded-xl bg-white shadow-xs ring-1 ring-slate-200 group-hover:scale-105 transition-transform shrink-0">
                <img
                  src="/logo.png"
                  alt="Toeato"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-extrabold text-lg tracking-tight text-slate-900 font-display">
                  Toeato
                </span>
                <span
                  className="text-[10px] font-semibold"
                  style={{ lineHeight: 1 }}
                >
                  TO EAT, ORDER US
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              Nepal’s modern food delivery and restaurant management platform.{" "}
              <em>To Eat, Order Us</em> — empowering local eateries, couriers,
              and diners.
            </p>

            <div className="space-y-1.5 text-xs text-slate-500 pt-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#fe3c5b] shrink-0" />
                <span>{TOEATO_INFO.headquarters}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#fe3c5b] shrink-0" />
                <a
                  href={`mailto:${TOEATO_INFO.email}`}
                  className="hover:text-slate-900 transition-colors"
                >
                  {TOEATO_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#fe3c5b] shrink-0" />
                <a
                  href={`tel:${TOEATO_INFO.phone}`}
                  className="hover:text-slate-900 transition-colors"
                >
                  {TOEATO_INFO.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3.5 font-display">
              Platform
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li>
                <Link
                  to="/product"
                  className="hover:text-slate-900 transition-colors"
                >
                  Product Overview
                </Link>
              </li>
              <li>
                <Link
                  to="/solutions"
                  className="hover:text-slate-900 transition-colors"
                >
                  Solutions & Audiences
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-slate-900 transition-colors"
                >
                  About Toeato
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-slate-900 transition-colors"
                >
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Partner Onboarding */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3.5 font-display">
              Partners
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li>
                <Link
                  to="/register?role=restaurant"
                  className="hover:text-slate-900 transition-colors"
                >
                  Restaurant Onboarding
                </Link>
              </li>
              <li>
                <Link
                  to="/register?role=rider"
                  className="hover:text-slate-900 transition-colors"
                >
                  Rider Partner Signup
                </Link>
              </li>
              <li>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-slate-700 font-medium">
                      Customer (App & Web)
                    </span>
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 text-[10px] font-bold border border-amber-200">
                      ★ 4.5+ (500+)
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-slate-500">
                    <a
                      href={TOEATO_INFO.customerWeb}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-[#fe3c5b] font-semibold hover:text-[#e02847] transition-colors"
                    >
                      <span>Web (app.toeato.com)</span>
                      <ArrowUpRight className="w-3 h-3 text-[#fe3c5b]" />
                    </a>
                    <span className="text-slate-300">•</span>
                    <a
                      href={TOEATO_INFO.apps.userAndroid}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 hover:text-slate-900 transition-colors"
                    >
                      <span>Google Play</span>
                      <ArrowUpRight className="w-3 h-3 text-slate-400" />
                    </a>
                    <span className="text-slate-300">•</span>
                    <a
                      href={TOEATO_INFO.apps.userIOS}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 hover:text-slate-900 transition-colors"
                    >
                      <span>App Store</span>
                      <ArrowUpRight className="w-3 h-3 text-slate-400" />
                    </a>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          {/* Legal & Trust */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3.5 font-display">
              Trust & Legal
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li>
                <a
                  href={TOEATO_INFO.privacyPolicy}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors"
                >
                  <span>Privacy Policy</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-400" />
                </a>
              </li>
              <li>
                <a
                  href={TOEATO_INFO.deleteAccount}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors"
                >
                  <span>Delete Account</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-400" />
                </a>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-slate-900 transition-colors"
                >
                  Data Safety & Security
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar with dynamic copyright year */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p id="footer-copyright-notice">
            © {currentYear} Toeato Pvt. Ltd. All rights reserved. Birgunj,
            Nepal.
          </p>
          <div className="flex items-center gap-2 text-slate-400 text-[11px]">
            <span>
              Customer App available for <strong>Android & iOS</strong>
            </span>
            <span>•</span>
            <span>
              Rated <strong>4.5+ ★ (500+ Reviews)</strong>
            </span>
            <span>•</span>
            <span>Engineered in Nepal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
