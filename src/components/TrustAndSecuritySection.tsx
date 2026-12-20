import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_INFO } from "../config/contactInfo";

export const TrustAndSecuritySection: React.FC = () => {
  return (
    <section
      className="py-20 md:py-28 bg-slate-50/60 border-b border-slate-100"
      id="trust-security"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#fe3c5b] mb-3">
            Trust &amp; Privacy
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-display text-balance">
            Built on clear policies and honest local support.
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            We publish straightforward privacy commitments, offer simple account
            deletion, and remain reachable directly from our office in{" "}
            {CONTACT_INFO.address.city}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-10 border-t border-slate-200/80 mb-14">
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Account &amp; Data Deletion
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Users can request permanent deletion of their account, saved
              addresses, and profile details at any time through our online
              request form.
            </p>
            <Link
              to={CONTACT_INFO.deleteAccount}
              className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 hover:text-[#fe3c5b] transition-colors pt-1"
            >
              <span>Request account deletion</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Privacy Protection
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Phone numbers are masked during delivery calls. Order and location
              details are used only to fulfill deliveries and are never sold to
              advertisers.
            </p>
            <Link
              to={CONTACT_INFO.privacyPolicy}
              className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 hover:text-[#fe3c5b] transition-colors pt-1"
            >
              <span>Read privacy policy</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Registered Company
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Operated by <strong>{CONTACT_INFO.company}</strong>, registered in{" "}
              {CONTACT_INFO.address.country} and headquartered at{" "}
              {CONTACT_INFO.headquarters}.
            </p>
            <p className="text-sm text-slate-500 pt-1">
              {CONTACT_INFO.email} · {CONTACT_INFO.phone}
            </p>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Need help or have a partnership question?
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Our team in {CONTACT_INFO.address.city} responds within 24 hours.{" "}
              {CONTACT_INFO.responseSLA}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-sm font-semibold transition-colors"
            >
              {CONTACT_INFO.email}
            </a>
            <a
              href={`tel:${CONTACT_INFO.phoneRaw}`}
              className="px-4 py-2.5 border border-slate-300 hover:border-slate-900 text-slate-800 rounded-lg text-sm font-semibold transition-colors tabular-nums"
            >
              {CONTACT_INFO.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
