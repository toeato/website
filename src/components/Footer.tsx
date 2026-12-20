import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Phone, Mail, MapPin } from "lucide-react";
import { CONTACT_INFO } from "../config/contactInfo";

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
                  width="32"
                  height="32"
                  loading="lazy"
                  decoding="async"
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
                <span>{CONTACT_INFO.headquarters}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#fe3c5b] shrink-0" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-slate-900 transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#fe3c5b] shrink-0" />
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="hover:text-slate-900 transition-colors"
                >
                  {CONTACT_INFO.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3.5 font-display">
              Platform
            </p>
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
            <p className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3.5 font-display">
              Partners
            </p>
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
                  <div className="flex flex-wrap items-center gap-2 text-slate-600">
                    <a
                      href={CONTACT_INFO.customerWeb}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-[#fe3c5b] font-semibold hover:text-[#e02847] transition-colors"
                    >
                      <span>Web ({CONTACT_INFO.customerWeb.replace(/^https?:\/\//, "")})</span>
                      <ArrowUpRight className="w-3 h-3 text-[#fe3c5b]" />
                    </a>
                    <span className="text-slate-400">•</span>
                    <a
                      href={CONTACT_INFO.apps.userAndroid}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 hover:text-slate-900 transition-colors"
                    >
                      <span>Google Play</span>
                      <ArrowUpRight className="w-3 h-3 text-slate-500" />
                    </a>
                    <span className="text-slate-400">•</span>
                    <a
                      href={CONTACT_INFO.apps.userIOS}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 hover:text-slate-900 transition-colors"
                    >
                      <span>App Store</span>
                      <ArrowUpRight className="w-3 h-3 text-slate-500" />
                    </a>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          {/* Legal & Trust */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3.5 font-display">
              Trust & Legal
            </p>
            <ul className="space-y-2.5 text-xs text-slate-600">
              <li>
                <Link
                  to={CONTACT_INFO.privacyPolicy}
                  className="hover:text-slate-900 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to={CONTACT_INFO.deleteAccount}
                  className="hover:text-slate-900 transition-colors"
                >
                  Delete Account
                </Link>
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
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <p id="footer-copyright-notice">
            © {currentYear} {CONTACT_INFO.company} All rights reserved.{" "}
            {CONTACT_INFO.address.city}, {CONTACT_INFO.address.country}.
          </p>
          <div className="flex items-center gap-2 text-slate-600 text-[11px]">
            <span>
              Customer App available for <strong>Android & iOS</strong>
            </span>
            <span>•</span>
            <span>
              Rated <strong>4.5+ ★ (500+ Reviews)</strong>
            </span>
            <span>•</span>
            <span>Engineered in {CONTACT_INFO.address.country}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
