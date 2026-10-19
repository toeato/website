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
  Database,
  Smartphone,
  Eye,
  Key,
  Globe,
  Compass,
  Bell,
  Scale,
  CreditCard,
  Building,
} from "lucide-react";
import { ScrollReveal } from "../components/ScrollReveal";
import { TOEATO_INFO } from "../data/mockData";

interface TocItem {
  id: string;
  label: string;
}

const TOC_ITEMS: TocItem[] = [
  { id: "scope", label: "Scope & Applicability" },
  { id: "who", label: "Who We Are" },
  { id: "information-collected", label: "Information We Collect" },
  { id: "how-we-use", label: "How We Use Data" },
  { id: "permissions", label: "Device Permissions" },
  { id: "collection", label: "Data Sharing & Third Parties" },
  { id: "snapshot", label: "Data Safety Snapshot" },
  { id: "security", label: "Security & Encryption" },
  { id: "retention", label: "Data Retention" },
  { id: "deletion", label: "Account Deletion" },
  { id: "rights", label: "Your Legal Rights" },
  { id: "cookies", label: "Cookies & Storage" },
  { id: "children", label: "Children's Privacy" },
  { id: "compliance", label: "Nepal Law Compliance" },
  { id: "updates", label: "Policy Updates" },
  { id: "contact", label: "Contact Us" },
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
    <div
      className="pt-24 pb-20 bg-slate-50 min-h-screen text-slate-900"
      id="privacy-policy-page"
    >
      {/* 1. Hero Section */}
      <ScrollReveal direction="up" distance={30}>
        <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-200/80 text-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb Navigation */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center justify-center gap-2 text-xs text-slate-500 mb-6 font-medium"
            >
              <Link to="/" className="hover:text-slate-900 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-400">Legal</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-[#fe3c5b] font-semibold">Privacy Policy</span>
            </nav>

            <div className="max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fe3c5b]/10 text-[#fe3c5b] text-xs font-bold uppercase tracking-wider mb-4 border border-[#fe3c5b]/20">
                <ShieldCheck className="w-3.5 h-3.5 fill-[#fe3c5b]" />
                Legal & Data Safety
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight font-display mb-4">
                Privacy policy
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed mb-4">
                Toeato Pvt. Ltd. is committed to protecting your privacy and
                handling personal data transparently. This comprehensive policy
                describes our data collection, security safeguards, and privacy
                rights across our platform.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-500 font-mono">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#fe3c5b]" />
                  <span>Last Updated: April 1, 2026</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Governing Law: Federal Democratic Republic of Nepal</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* 2. Main Container with Sticky TOC & Content */}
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
                      <span className="truncate">{item.label}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#fe3c5b] shrink-0 ml-1.5" />
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Account Deletion Quick Link Box */}
              <div className="mt-4 pt-4 border-t border-slate-100 p-3 rounded-xl bg-slate-50 border border-slate-200/60 space-y-2 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-slate-900">
                  <Trash2 className="w-3.5 h-3.5 text-[#fe3c5b]" />
                  <span>Looking to Delete?</span>
                </div>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  You can submit an instant account deletion request anytime.
                </p>
                <Link
                  to="/delete_account"
                  className="block text-center py-1.5 px-3 rounded-lg bg-[#fe3c5b] text-white font-bold text-[11px] hover:bg-[#e02847] transition-colors"
                >
                  Delete Account Form
                </Link>
              </div>

              {/* Questions Box */}
              <div className="pt-2 text-xs text-slate-500 space-y-1.5">
                <span className="font-semibold text-slate-700 block">
                  Privacy Inquiries?
                </span>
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
              {/* 1. Scope & Applicability */}
              <section id="scope" className="scroll-mt-28 space-y-3 pt-0">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    1. Scope & Applicability
                  </h2>
                </div>
                <p>
                  This Privacy Policy applies to all digital properties, mobile
                  applications, and services operated by <strong>Toeato Pvt. Ltd.</strong>,
                  including:
                </p>
                <ul className="space-y-1.5 pl-4 list-disc text-slate-700">
                  <li>
                    The Toeato Customer Android Mobile App published on Google
                    Play as{" "}
                    <a
                      href="https://play.google.com/store/apps/details?id=com.toeato.toeato"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono font-semibold text-[#fe3c5b] hover:underline"
                    >
                      <span>com.toeato.toeato</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>.
                  </li>
                  <li>The Toeato iOS Customer Mobile App distributed via the Apple App Store.</li>
                  <li>The Web Ordering Application hosted at <strong>app.toeato.com</strong>.</li>
                  <li>Our corporate and documentation portals at <strong>toeato.com</strong>.</li>
                  <li>
                    The Kitchen Order Ticketing (KOT) OS and Courier Delivery
                    Dispatch interfaces.
                  </li>
                </ul>
                <p>
                  By creating an account, browsing restaurants, or placing an order,
                  you acknowledge that you have read and understood the practices
                  described in this policy.
                </p>
              </section>

              {/* 2. Who We Are */}
              <section id="who" className="scroll-mt-28 pt-8 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    2. Who We Are
                  </h2>
                </div>
                <p>
                  <strong>Toeato Pvt. Ltd.</strong> is a technology and logistics
                  company legally registered under the laws of Nepal (Company
                  Registration No. registered in Parsa District, Nepal), with our
                  central operations headquarters located at:
                </p>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                  <Building className="w-5 h-5 text-[#fe3c5b] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900 font-semibold">
                      Toeato Pvt. Ltd. Headquarters
                    </strong>
                    <span className="text-slate-600 text-xs">
                      {TOEATO_INFO.headquarters} (Postal Code: 44300)
                    </span>
                    <div className="mt-1 flex items-center gap-4 text-xs text-slate-500">
                      <span>Phone: {TOEATO_INFO.phone}</span>
                      <span>Email: {TOEATO_INFO.email}</span>
                    </div>
                  </div>
                </div>
                <p>
                  For the purposes of applicable data protection legislation in
                  Nepal, Toeato Pvt. Ltd. is the Data Controller responsible for your
                  personal data.
                </p>
              </section>

              {/* 3. Information We Collect */}
              <section id="information-collected" className="scroll-mt-28 pt-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    3. Information We Collect
                  </h2>
                </div>
                <p>
                  We collect information necessary to fulfill food orders, coordinate
                  delivery couriers, provide customer support, and maintain platform
                  safety. The categories of information include:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <div className="flex items-center gap-2 font-bold text-slate-900 text-xs uppercase tracking-wider font-mono">
                      <Users className="w-4 h-4 text-[#fe3c5b]" />
                      <span>A. Identity & Contact Details</span>
                    </div>
                    <ul className="space-y-1 text-xs text-slate-600">
                      <li>• Full legal name and preferred nickname</li>
                      <li>• Verified mobile phone number (used for SMS OTP login)</li>
                      <li>• Email address (for electronic VAT invoices & account notices)</li>
                      <li>• Profile photograph (optional)</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <div className="flex items-center gap-2 font-bold text-slate-900 text-xs uppercase tracking-wider font-mono">
                      <Compass className="w-4 h-4 text-[#fe3c5b]" />
                      <span>B. Delivery & Location Data</span>
                    </div>
                    <ul className="space-y-1 text-xs text-slate-600">
                      <li>• Saved delivery addresses (Home, Office, Other)</li>
                      <li>• Doorstep instructions (e.g. gate code, floor number)</li>
                      <li>• Precise GPS coordinates during active order transit</li>
                      <li>• City and neighborhood selection</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <div className="flex items-center gap-2 font-bold text-slate-900 text-xs uppercase tracking-wider font-mono">
                      <CreditCard className="w-4 h-4 text-[#fe3c5b]" />
                      <span>C. Transaction & Order Details</span>
                    </div>
                    <ul className="space-y-1 text-xs text-slate-600">
                      <li>• Dishes ordered, spice level, and cooking notes</li>
                      <li>• Payment mode (Cash on Delivery, eSewa, Khalti, Fonepay)</li>
                      <li>• Order reference IDs, item prices, VAT breakdown, delivery fee</li>
                      <li>• Transaction status and digital receipt records</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                    <div className="flex items-center gap-2 font-bold text-slate-900 text-xs uppercase tracking-wider font-mono">
                      <Smartphone className="w-4 h-4 text-[#fe3c5b]" />
                      <span>D. Technical Telemetry</span>
                    </div>
                    <ul className="space-y-1 text-xs text-slate-600">
                      <li>• Device manufacturer, model, and operating system</li>
                      <li>• App version, network status, and IP address</li>
                      <li>• Firebase Cloud Messaging (FCM) push notification tokens</li>
                      <li>• Crash logs and performance diagnostics</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* 4. How We Use Your Data */}
              <section id="how-we-use" className="scroll-mt-28 pt-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    4. How We Use Information
                  </h2>
                </div>
                <p>
                  We utilize your data strictly for legitimate operational purposes:
                </p>

                <div className="space-y-3">
                  {[
                    {
                      title: "Fulfilling Food Deliveries",
                      desc: "Transmitting order line-items to restaurant kitchens and dispatching the nearest courier to pick up and deliver the hot meal directly to your address.",
                    },
                    {
                      title: "Real-Time Order Telemetry & Alerts",
                      desc: "Sending acoustic push notifications and SMS updates regarding order confirmation, kitchen preparation dials (15m, 20m, 35m), and rider arrival.",
                    },
                    {
                      title: "Customer Support & Grievance Resolution",
                      desc: "Investigating missing items, late deliveries, address corrections, or payment refunds when you contact our local support desk.",
                    },
                    {
                      title: "Fraud Prevention & Platform Security",
                      desc: "Detecting duplicate accounts, fake orders, abusive cancellations, or unauthorized payment chargebacks to protect merchants and couriers.",
                    },
                    {
                      title: "Nepal Statutory & Tax Compliance",
                      desc: "Maintaining audited VAT sales books and commercial records in accordance with the regulations of the Inland Revenue Department of Nepal.",
                    },
                  ].map((purpose, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-slate-900 text-xs sm:text-sm font-semibold">
                          {purpose.title}
                        </strong>
                        <span className="text-xs text-slate-600">
                          {purpose.desc}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5. Device Permissions */}
              <section id="permissions" className="scroll-mt-28 pt-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    5. Device Permissions & Sensor Access
                  </h2>
                </div>
                <p>
                  Our mobile application may request the following platform
                  permissions. You retain complete control to grant or revoke
                  these permissions in your device settings:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1">
                    <div className="flex items-center gap-2 font-bold text-slate-900">
                      <Compass className="w-4 h-4 text-[#fe3c5b]" />
                      <span>ACCESS_FINE_LOCATION</span>
                    </div>
                    <p className="text-slate-600">
                      Used only while the app is active to automatically populate
                      your delivery location and display nearby open restaurants.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1">
                    <div className="flex items-center gap-2 font-bold text-slate-900">
                      <Bell className="w-4 h-4 text-[#fe3c5b]" />
                      <span>POST_NOTIFICATIONS</span>
                    </div>
                    <p className="text-slate-600">
                      Used on Android 13+ and iOS to deliver essential notifications
                      when your order status changes or the rider is approaching.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1">
                    <div className="flex items-center gap-2 font-bold text-slate-900">
                      <Phone className="w-4 h-4 text-[#fe3c5b]" />
                      <span>CALL_PHONE (Optional)</span>
                    </div>
                    <p className="text-slate-600">
                      Enables one-tap dialing to the assigned courier or local
                      support hotline directly from the in-app tracking screen.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1">
                    <div className="flex items-center gap-2 font-bold text-slate-900">
                      <Lock className="w-4 h-4 text-[#fe3c5b]" />
                      <span>No Background Mic/Camera</span>
                    </div>
                    <p className="text-slate-600">
                      Toeato never accesses your camera, microphone, or photo library
                      without explicit contextual action from you.
                    </p>
                  </div>
                </div>
              </section>

              {/* 6. Data Sharing & Third Parties */}
              <section id="collection" className="scroll-mt-28 pt-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    6. Data Sharing & Third Parties
                  </h2>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-xs text-emerald-950 space-y-1">
                    <strong className="block font-semibold">
                      We Never Sell Your Data
                    </strong>
                    <p>
                      Toeato does not sell, rent, or trade your personal data or
                      phone numbers to third-party advertisers, data brokers, or
                      telemarketers under any circumstances.
                    </p>
                  </div>
                </div>

                <p>
                  We share personal information strictly on a need-to-know basis
                  with the following authorized operational partners:
                </p>

                <ul className="space-y-2 text-xs text-slate-600 pl-1">
                  <li className="flex items-start gap-2">
                    <strong className="text-slate-900 shrink-0">• Restaurant Partners:</strong>
                    <span>
                      Receive dish items, customer first name, and order instructions
                      necessary to prepare and pack the meal.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <strong className="text-slate-900 shrink-0">• Delivery Couriers:</strong>
                    <span>
                      Receive delivery address, customer phone number (for doorstep
                      handover coordination), and order total amount.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <strong className="text-slate-900 shrink-0">• Payment Gateways:</strong>
                    <span>
                      Digital wallet handoffs (eSewa, Khalti, Fonepay) process payments
                      within their secure encrypted environments.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <strong className="text-slate-900 shrink-0">• Cloud Infrastructure:</strong>
                    <span>
                      Hosted on Google Cloud Platform (Firebase Firestore, Cloud Storage)
                      with ISO 27001, SOC 2, and enterprise security certifications.
                    </span>
                  </li>
                </ul>
              </section>

              {/* 7. Google Play Data Safety Snapshot */}
              <section id="snapshot" className="scroll-mt-28 pt-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    7. Google Play Data Safety Snapshot
                  </h2>
                </div>
                <p>
                  Here is our official Google Play Data Safety declaration summary
                  for transparency:
                </p>
                <div className="space-y-2.5">
                  {[
                    "Data is encrypted in transit via industry-standard TLS 1.3 protocols.",
                    "Users can submit permanent account and data deletion requests anytime.",
                    "No personal user data is sold to advertising exchanges or data brokers.",
                    "Location data is collected strictly for proximity routing during active deliveries.",
                    "We are fully committed to complying with Google Play Families Policy standards.",
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80"
                    >
                      <div className="w-5 h-5 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-semibold text-slate-800 text-xs sm:text-sm">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* 8. Technical & Organizational Security */}
              <section id="security" className="scroll-mt-28 pt-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    8. Security & Encryption Safeguards
                  </h2>
                </div>
                <p>
                  We implement robust technical and operational measures to protect
                  your personal data against unauthorized access, loss, or misuse:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="flex items-center gap-2 text-slate-900 font-bold">
                      <Lock className="w-4 h-4 text-[#fe3c5b]" />
                      <span>Encryption in Transit</span>
                    </div>
                    <p className="text-slate-600">
                      All communication between the mobile app, web platform, and
                      backend servers is strictly encrypted with TLS 1.3 (HTTPS).
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="flex items-center gap-2 text-slate-900 font-bold">
                      <Database className="w-4 h-4 text-[#fe3c5b]" />
                      <span>Encrypted Storage at Rest</span>
                    </div>
                    <p className="text-slate-600">
                      Customer data is stored in enterprise Firestore clusters with
                      AES-256 automated hardware-level disk encryption.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="flex items-center gap-2 text-slate-900 font-bold">
                      <Key className="w-4 h-4 text-[#fe3c5b]" />
                      <span>Role-Based Access Control</span>
                    </div>
                    <p className="text-slate-600">
                      Only authorized operational staff in Birgunj with 2FA
                      credentials can access customer support tickets.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                    <div className="flex items-center gap-2 text-slate-900 font-bold">
                      <Eye className="w-4 h-4 text-[#fe3c5b]" />
                      <span>Audit Trails & Monitoring</span>
                    </div>
                    <p className="text-slate-600">
                      All database queries, admin logins, and sensitive status
                      modifications are logged into immutable audit journals.
                    </p>
                  </div>
                </div>
              </section>

              {/* 9. Data Retention Policy */}
              <section id="retention" className="scroll-mt-28 pt-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    9. Data Retention Policy
                  </h2>
                </div>
                <p>
                  We retain personal data only for as long as is strictly necessary
                  to provide our ordering services and meet legal obligations:
                </p>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border border-slate-200 rounded-xl overflow-hidden">
                    <thead className="bg-slate-100 text-slate-800 font-bold font-mono uppercase text-[11px]">
                      <tr>
                        <th className="p-3 border-b border-slate-200">Data Category</th>
                        <th className="p-3 border-b border-slate-200">Retention Period</th>
                        <th className="p-3 border-b border-slate-200">Legal / Operational Justification</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-slate-600">
                      <tr>
                        <td className="p-3 font-semibold text-slate-900">Active Profile & Saved Addresses</td>
                        <td className="p-3">Duration of active account</td>
                        <td className="p-3">Erased immediately upon approved account deletion request.</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-slate-900">Completed Order Invoices & VAT Bills</td>
                        <td className="p-3">5 to 7 years</td>
                        <td className="p-3">Mandatory compliance with Nepal Value Added Tax (VAT) & commercial tax laws.</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-slate-900">Support Chat & Voice Call Logs</td>
                        <td className="p-3">90 to 180 days</td>
                        <td className="p-3">Quality assurance, training, and dispute resolution.</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-slate-900">Device Push Tokens & FCM Keys</td>
                        <td className="p-3">Until app uninstall or logout</td>
                        <td className="p-3">Invalidated immediately upon account deletion.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 10. Account Deletion & Erasure */}
              <section id="deletion" className="scroll-mt-28 pt-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    10. Account Deletion & Data Erasure
                  </h2>
                </div>
                <p>
                  You have the unequivocal right to request permanent deletion of
                  your Toeato account and all associated personal data.
                </p>

                <div className="p-5 rounded-2xl bg-rose-50/60 border border-rose-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-bold text-slate-900 text-xs sm:text-sm block">
                      Ready to delete your account?
                    </span>
                    <p className="text-xs text-slate-600">
                      Submit an online deletion request via our dedicated portal.
                      Requests are typically processed within 3 to 7 business days.
                    </p>
                  </div>
                  <Link
                    to="/delete_account"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#fe3c5b] hover:bg-[#e02847] text-white text-xs font-bold transition-all shadow-xs shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Go to Delete Account Form</span>
                  </Link>
                </div>

                <p className="text-xs text-slate-500">
                  Upon completion of the deletion process, your name, telephone
                  number, email address, password hashes, and saved addresses are
                  permanently purged from our active operational databases.
                </p>
              </section>

              {/* 11. Your Legal Rights & Choices */}
              <section id="rights" className="scroll-mt-28 pt-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    11. Your Legal Rights & Choices
                  </h2>
                </div>
                <p>
                  As a Toeato user, you hold the following rights regarding your
                  personal data:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                    <strong className="block text-slate-900 font-semibold">
                      1. Right of Access & Portability
                    </strong>
                    <span className="text-slate-600">
                      You can request an electronic summary of your past orders,
                      spending history, and profile data anytime.
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                    <strong className="block text-slate-900 font-semibold">
                      2. Right to Rectification
                    </strong>
                    <span className="text-slate-600">
                      You can update or correct your name, delivery addresses, and
                      contact details directly inside the mobile app settings.
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                    <strong className="block text-slate-900 font-semibold">
                      3. Right to Erasure ("Right to be Forgotten")
                    </strong>
                    <span className="text-slate-600">
                      Request permanent erasure of your account and personal details
                      via our deletion portal.
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                    <strong className="block text-slate-900 font-semibold">
                      4. Right to Opt-Out of Marketing
                    </strong>
                    <span className="text-slate-600">
                      Unsubscribe from promotional SMS discounts or push notifications
                      with one tap in your profile settings.
                    </span>
                  </div>
                </div>
              </section>

              {/* 12. Cookies & Local Storage */}
              <section id="cookies" className="scroll-mt-28 pt-8 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    12. Cookies & Local Storage
                  </h2>
                </div>
                <p>
                  When you access Toeato via web browser (e.g., at app.toeato.com),
                  we use functional cookies and local storage tokens strictly to:
                </p>
                <ul className="space-y-1 pl-4 list-disc text-xs text-slate-600">
                  <li>Maintain your login session without forcing repetitive logins.</li>
                  <li>Remember your selected delivery address and active food cart items.</li>
                  <li>Track app performance and render times for debugging.</li>
                </ul>
                <p className="text-xs text-slate-500">
                  We do not use invasive third-party cross-site advertising cookies.
                </p>
              </section>

              {/* 13. Children's Privacy */}
              <section id="children" className="scroll-mt-28 pt-8 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    13. Children's Privacy
                  </h2>
                </div>
                <p>
                  Our services are designed for general audiences and are not
                  directed towards children under 13 years of age. We do not
                  knowingly collect or solicit personal information from children
                  under 13.
                </p>
                <p className="text-xs text-slate-500">
                  If we learn that we have inadvertently collected personal data from
                  a child under 13 without verified parental consent, we will
                  promptly purge such data from our servers.
                </p>
              </section>

              {/* 14. Nepal Law & Regulatory Compliance */}
              <section id="compliance" className="scroll-mt-28 pt-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    14. Compliance with Nepal Legal Framework
                  </h2>
                </div>
                <p>
                  Toeato operations and data handling procedures are strictly aligned
                  with the statutory laws of Nepal, including:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <Scale className="w-4 h-4 text-[#fe3c5b] mb-1.5" />
                    <strong className="block text-slate-900 font-semibold mb-0.5">
                      Individual Privacy Act, 2075
                    </strong>
                    <span className="text-slate-500">
                      Respecting rights to personal privacy, confidentiality, and data protection.
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <Scale className="w-4 h-4 text-[#fe3c5b] mb-1.5" />
                    <strong className="block text-slate-900 font-semibold mb-0.5">
                      Electronic Transactions Act, 2063
                    </strong>
                    <span className="text-slate-500">
                      Governing digital signatures, electronic authentication, and network security.
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <Scale className="w-4 h-4 text-[#fe3c5b] mb-1.5" />
                    <strong className="block text-slate-900 font-semibold mb-0.5">
                      Consumer Protection Act, 2075
                    </strong>
                    <span className="text-slate-500">
                      Ensuring transparent billing, fair terms of service, and dispute remedies.
                    </span>
                  </div>
                </div>
              </section>

              {/* 15. Policy Updates */}
              <section id="updates" className="scroll-mt-28 pt-8 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    15. Policy Updates
                  </h2>
                </div>
                <p>
                  We may periodically revise this Privacy Policy to reflect changes in
                  our service offerings, technological advancements, or updated legal
                  mandates. Whenever changes are made, we will update the "Last Updated"
                  date at the top of this page.
                </p>
                <p className="text-slate-500 text-xs">
                  For substantial changes that alter how we handle your personal data,
                  we will provide prominent notice via in-app banner or SMS before the
                  new practices take effect.
                </p>
              </section>

              {/* 16. Contact Us */}
              <section id="contact" className="scroll-mt-28 pt-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#fe3c5b]" />
                  <h2 className="text-xl font-bold text-slate-900 font-display">
                    16. Contact Our Privacy & Grievance Desk
                  </h2>
                </div>
                <p>
                  If you have questions, inquiries, feedback, or grievance claims
                  regarding this Privacy Policy or your data, please contact our
                  dedicated privacy officer:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div className="w-8 h-8 rounded-lg bg-rose-50 text-[#fe3c5b] flex items-center justify-center mb-2">
                      <Mail className="w-4 h-4" />
                    </div>
                    <strong className="block text-slate-900 text-xs uppercase tracking-wider font-mono">
                      Privacy Inquiries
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
                      Hub Hotline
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
                      Registered Address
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
