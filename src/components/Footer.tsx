import React from "react";
import { Link } from "react-router-dom";
import { CONTACT_INFO } from "../config/contactInfo";
import { AppStoreBadges } from "./AppStoreBadges";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-slate-50 text-slate-600 pt-10 pb-8 border-t border-slate-200"
      id="main-footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-slate-200">
          {/* Brand & Contact */}
          <div className="sm:col-span-2 lg:col-span-6 space-y-3">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 overflow-hidden rounded-lg bg-white ring-1 ring-slate-200 shrink-0">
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
              <span className="font-extrabold text-lg tracking-tight text-slate-900 font-display">
                Toeato
              </span>
            </Link>

            <p className="text-sm text-slate-600 max-w-sm leading-relaxed">
              Online food delivery across Nepal — <em>To Eat, Order Us.</em>
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 pt-1">
              <span>{CONTACT_INFO.headquarters}</span>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="hover:text-slate-900 transition-colors"
              >
                {CONTACT_INFO.email}
              </a>
              <a
                href={`tel:${CONTACT_INFO.phoneRaw}`}
                className="hover:text-slate-900 transition-colors tabular-nums"
              >
                {CONTACT_INFO.phone}
              </a>
            </div>

            <AppStoreBadges idPrefix="footer" className="pt-2" />
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3 font-display">
              Links
            </p>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <Link
                  to="/product"
                  className="hover:text-slate-900 transition-colors"
                >
                  Product
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-slate-900 transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-slate-900 transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="hover:text-slate-900 transition-colors"
                >
                  Partner Registration
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3 font-display">
              Legal
            </p>
            <ul className="space-y-2 text-xs text-slate-600">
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
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p id="footer-copyright-notice">
            © {currentYear} {CONTACT_INFO.company} All rights reserved.
          </p>
          <p>
            {CONTACT_INFO.address.city}, {CONTACT_INFO.address.country}
          </p>
        </div>
      </div>
    </footer>
  );
};
