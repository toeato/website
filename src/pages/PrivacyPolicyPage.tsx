import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Lock,
  FileText,
  CheckCircle2,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Calendar,
  AlertCircle,
  HelpCircle,
  Trash2,
  RefreshCw,
  Users,
  ChevronRight,
} from "lucide-react";
import { ScrollReveal } from "../components/ScrollReveal";
import { TOEATO_INFO } from "../data/mockData";

interface TocItem {
  id: string;
  label: string;
}

const TOC_ITEMS: TocItem[] = [
  { id: "scope", label: "Scope" },
  { id: "who", label: "Who we are" },
  { id: "collection", label: "Collection & sharing" },
  { id: "snapshot", label: "Data safety" },
  { id: "security", label: "Security" },
  { id: "deletion", label: "Deletion" },
  { id: "retention", label: "Retention" },
  { id: "third", label: "Third parties" },
  { id: "rights", label: "Your rights" },
  { id: "children", label: "Children" },
  { id: "updates", label: "Updates" },
  { id: "contact", label: "Contact" },
];

export const PrivacyPolicyPage: React.FC = () => {
  const [activeId, setActiveId] = useState<string>("scope");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;

      for (let i = TOC_ITEMS.length - 1; i >= 0; i--) {
        const item = TOC_ITEMS[i];
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          if (scrollPosition >= top) {
            setActiveId(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -100;
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      history.replaceState(null, "", `#${id}`);
      setActiveId(id);
    }
  };

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen" id="privacy-policy-page">
      {/* Hero Section */}
      <section className="py-14 sm:py-18 bg-white border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-slate-500 mb-6 font-medium"
          >
            <Link to="/" className="hover:text-slate-900 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-400">Legal</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#fe3c5b] font-semibold">Privacy Policy</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-[#fe3c5b] text-xs font-bold uppercase tracking-wider mb-3.5 border border-rose-200/60">
              <ShieldCheck className="w-3.5 h-3.5 fill-[#fe3c5b]" />
              Legal & Data Safety
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-display mb-4">
              Privacy policy
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-4">
              Toeato Pvt. Ltd. is committed to protecting your privacy. This
              page describes our data-safety commitments for the{" "}
              <strong className="text-slate-900">Toeato: Food Delivery</strong>{" "}
              app.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
              <Calendar className="w-3.5 h-3.5 text-[#fe3c5b]" />
              <span>Last updated: April 1, 2026</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Container with Sticky TOC & Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Mobile Horizontal Quick-Jump Nav */}
        <div className="lg:hidden mb-8 p-3 rounded-2xl bg-white border border-slate-200 shadow-xs">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 font-mono px-1">
            Jump to section:
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 text-xs">
            {TOC_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-medium transition-all shrink-0 ${
                  activeId === item.id
                    ? "bg-[#fe3c5b] text-white shadow-xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Desktop Sticky Table of Contents */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-28">
            <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-sm space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-slate-100 text-slate-900 font-bold text-xs uppercase tracking-wider font-mono">
                <FileText className="w-4 h-4 text-[#fe3c5b]" />
                <span>On this page</span>
              </div>
              <nav
                className="space-y-1 text-xs"
                aria-label="Policy table of contents"
              >
                {TOC_ITEMS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl transition-all flex items-center justify-between font-medium ${
                        isActive
                          ? "bg-rose-50 text-[#fe3c5b] font-bold shadow-2xs"
                          : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#fe3c5b]" />
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Need Help Box */}
              <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 space-y-2">
                <span className="font-semibold text-slate-700 block">
                  Questions?
                </span>
                <p className="text-[11px] leading-relaxed">
                  Our privacy team responds to all data requests promptly.
                </p>
                <a
                  href={`mailto:${TOEATO_INFO.email}`}
                  className="inline-flex items-center gap-1.5 text-[#fe3c5b] font-semibold hover:underline text-[11px]"
                >
                  <Mail className="w-3 h-3" />
                  <span>{TOEATO_INFO.email}</span>
                </a>
              </div>
            </div>
          </aside>

          {/* Right Column: Policy Document Articles */}
          <main className="lg:col-span-9 space-y-8">
            <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-sm divide-y divide-slate-100 space-y-8 text-sm text-slate-600 leading-relaxed">
              {/* 1. Scope */}
              <section id="scope" className="scroll-mt-28 space-y-3 pt-0">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    Scope
                  </h2>
                </div>
                <p>
                  This policy applies to the Toeato Android app listed on Google
                  Play as{" "}
                  <a
                    href="https://play.google.com/store/apps/details?id=com.toeato.toeato"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono font-semibold text-[#fe3c5b] hover:underline"
                  >
                    <span>com.toeato.toeato</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>{" "}
                  and explains how we handle user data for that app experience.
                </p>
                <p>
                  By using our app and related services, you agree to the terms
                  described in this policy.
                </p>
              </section>

              {/* 2. Who we are */}
              <section id="who" className="scroll-mt-28 pt-8 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    Who we are
                  </h2>
                </div>
                <p>
                  <strong>Toeato Pvt. Ltd.</strong> operates the Toeato platform,
                  which connects users with restaurants and food delivery
                  services across Nepal, headquartered at{" "}
                  <strong>{TOEATO_INFO.headquarters}</strong>.
                </p>
              </section>

              {/* 3. Data collection and sharing */}
              <section id="collection" className="scroll-mt-28 pt-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    Data collection and sharing
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-emerald-900 font-medium">
                      We do not collect personal data from users through the
                      app.
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs text-emerald-900 font-medium">
                      We do not share user data with third parties.
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-500 pt-1">
                  If this changes in future app versions, we will update this
                  policy before the new data practice becomes effective.
                </p>
              </section>

              {/* 4. Data safety snapshot */}
              <section id="snapshot" className="scroll-mt-28 pt-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    Data safety snapshot
                  </h2>
                </div>
                <p>
                  Here is our official Google Play Data Safety summary
                  commitments:
                </p>
                <div className="space-y-2.5">
                  {[
                    "No user data is collected.",
                    "No user data is shared with third parties.",
                    "Data is encrypted in transit.",
                    "Users can request account data deletion.",
                    "We are committed to following the Google Play Families Policy.",
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80"
                    >
                      <div className="w-6 h-6 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-semibold text-slate-800 text-xs sm:text-sm">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5. Data security */}
              <section id="security" className="scroll-mt-28 pt-8 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    Data security
                  </h2>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <Lock className="w-5 h-5 text-[#fe3c5b] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-700">
                    Communication between the app and our services is encrypted
                    in transit (HTTPS / TLS 1.3) to help protect information
                    during transmission.
                  </p>
                </div>
              </section>

              {/* 6. Data deletion requests */}
              <section id="deletion" className="scroll-mt-28 pt-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    Data deletion requests
                  </h2>
                </div>
                <p>
                  Users can request account and associated data deletion. Submit
                  a request via our{" "}
                  <Link
                    to="/delete_account"
                    className="font-semibold text-[#fe3c5b] hover:underline"
                  >
                    Delete account page
                  </Link>{" "}
                  or contact support.
                </p>
                <div className="p-5 rounded-2xl bg-rose-50/60 border border-rose-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-bold text-slate-900 text-xs sm:text-sm block">
                      Need your data or account removed?
                    </span>
                    <p className="text-xs text-slate-600">
                      Submit an online deletion request or contact our support
                      desk with your registered details.
                    </p>
                  </div>
                  <Link
                    to="/delete_account"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#fe3c5b] hover:bg-[#e02847] text-white text-xs font-bold transition-all shadow-xs shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete Account Form</span>
                  </Link>
                </div>
              </section>

              {/* 7. Data retention */}
              <section id="retention" className="scroll-mt-28 pt-8 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    Data retention
                  </h2>
                </div>
                <p>
                  We retain account-related records only as long as needed to
                  process service requests, resolve support issues, comply with
                  legal obligations, and maintain service integrity. Deletion
                  requests are processed within a reasonable period after
                  verification.
                </p>
              </section>

              {/* 8. Third-party services */}
              <section id="third" className="scroll-mt-28 pt-8 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    Third-party services
                  </h2>
                </div>
                <p>
                  We may rely on infrastructure or communication providers to
                  operate the app. Providers are expected to process data only
                  as needed to deliver their services and in line with
                  applicable privacy and security obligations.
                </p>
              </section>

              {/* 9. Your rights and choices */}
              <section id="rights" className="scroll-mt-28 pt-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    Your rights and choices
                  </h2>
                </div>
                <ul className="space-y-2.5">
                  {[
                    "Request deletion of your account and associated data.",
                    "Contact us for privacy-related questions or concerns.",
                    "Review this page for the latest policy updates.",
                  ].map((right, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#fe3c5b] shrink-0 mt-0.5" />
                      <span>{right}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 10. Children's privacy */}
              <section id="children" className="scroll-mt-28 pt-8 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    Children's privacy
                  </h2>
                </div>
                <p>
                  Our service is not directed to children under 13, and we do
                  not knowingly collect personal information from children.
                </p>
              </section>

              {/* 11. Policy updates */}
              <section id="updates" className="scroll-mt-28 pt-8 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    Policy updates
                  </h2>
                </div>
                <p>
                  We may update this Privacy Policy periodically. Updates will
                  be posted on this page with the latest revision date.
                </p>
                <p className="text-slate-500 text-xs">
                  Data privacy and security practices may vary by app version,
                  region, and legal requirements. We keep this page updated to
                  reflect the latest applicable policy.
                </p>
              </section>

              {/* 12. Contact us */}
              <section id="contact" className="scroll-mt-28 pt-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    Contact us
                  </h2>
                </div>
                <p>
                  If you have questions about this Privacy Policy or your data,
                  please contact our team:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div className="w-8 h-8 rounded-lg bg-rose-50 text-[#fe3c5b] flex items-center justify-center mb-2">
                      <Mail className="w-4 h-4" />
                    </div>
                    <strong className="block text-slate-900 text-xs uppercase tracking-wider font-mono">
                      Email
                    </strong>
                    <a
                      href={`mailto:${TOEATO_INFO.email}`}
                      className="text-xs text-[#fe3c5b] hover:underline font-medium break-all"
                    >
                      {TOEATO_INFO.email}
                    </a>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div className="w-8 h-8 rounded-lg bg-rose-50 text-[#fe3c5b] flex items-center justify-center mb-2">
                      <Phone className="w-4 h-4" />
                    </div>
                    <strong className="block text-slate-900 text-xs uppercase tracking-wider font-mono">
                      Phone
                    </strong>
                    <a
                      href={`tel:${TOEATO_INFO.phone}`}
                      className="text-xs text-slate-700 hover:text-slate-900 font-medium"
                    >
                      {TOEATO_INFO.phone}
                    </a>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div className="w-8 h-8 rounded-lg bg-rose-50 text-[#fe3c5b] flex items-center justify-center mb-2">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <strong className="block text-slate-900 text-xs uppercase tracking-wider font-mono">
                      Postal Address
                    </strong>
                    <span className="text-xs text-slate-600">
                      {TOEATO_INFO.headquarters}
                    </span>
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

