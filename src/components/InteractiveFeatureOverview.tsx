import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Store,
  Bike,
  LayoutDashboard,
  Smartphone,
  SlidersHorizontal,
  CreditCard,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Sparkles,
  Eye,
  Activity,
} from "lucide-react";
import { TOEATO_INFO } from "../data/mockData";

// Generated module preview images
import kotPreviewImg from "../assets/images/kot_system_preview_1788858110845.jpg";
import dispatchPreviewImg from "../assets/images/dispatch_matrix_preview_1788858135613.jpg";
import adminPreviewImg from "../assets/images/admin_analytics_preview_1788858159103.jpg";
import customerPreviewImg from "../assets/images/customer_app_preview_1788858180371.jpg";

export interface DashboardFeatureItem {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  role: string;
  roleColor: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  image: string;
  imageAlt: string;
  tagline: string;
  description: string;
  highlights: string[];
  metrics: { label: string; value: string };
  ctaText: string;
  ctaLink: string;
  isExternal?: boolean;
}

export const DASHBOARD_FEATURES: DashboardFeatureItem[] = [
  {
    id: "kot-system",
    name: "KOT System (Kitchen Order Ticketing)",
    shortName: "KOT System",
    badge: "Tablet OS • High Decibel Alert",
    role: "Restaurant Suite",
    roleColor: "bg-amber-50 text-amber-700 border-amber-200",
    icon: Store,
    iconColor: "text-amber-600",
    iconBg: "bg-amber-50",
    image: kotPreviewImg,
    imageAlt: "Kitchen Order Ticketing Tablet Display Module",
    tagline: "Acoustic chime alerts with 15m/20m/35m prep countdown timers.",
    description:
      "Engineered for hot, loud commercial kitchens. Incoming chits wake the tablet screen with piercing chimes, allowing chefs to instantly tap preparation intervals and manage cooking queues.",
    highlights: [
      "Piercing acoustic chime loops that bypass Android sleep state",
      "One-touch prep dials (15m, 20m, 35m) syncing live with dispatch",
      "Sub-450ms websocket synchronization with zero missed tickets",
      "Instant item 86 (sold out) toggle to halt orders in < 300ms",
    ],
    metrics: {
      label: "Order Sync Latency",
      value: "< 450ms",
    },
    ctaText: "Explore Kitchen Suite",
    ctaLink: "#restaurant-platform",
  },
  {
    id: "dispatch-matrix",
    name: "Live Dispatch Matrix",
    shortName: "Live Dispatch",
    badge: "Real-Time GPS • Smart Dispatch",
    role: "Logistics Fleet",
    roleColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    icon: Bike,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50",
    image: dispatchPreviewImg,
    imageAlt: "Real-Time Geospatial Courier Dispatch Matrix",
    tagline:
      "Algorithmic proximity matching synchronized with stove readiness.",
    description:
      "Continuous geospatial dispatch routes couriers right as meals leave the pan, eliminating cold food dwell time on the pickup counter and maximizing daily courier earnings.",
    highlights: [
      "Street-level distance and traffic-weighted proximity routing",
      "Second-by-second rider GPS coordinates and route telemetry",
      "Zero cold food dwell time at kitchen pick-up counters",
      "Transparent trip fare calculation with 100% tip pass-through",
    ],
    metrics: {
      label: "Avg Doorstep Handover",
      value: "21.4 mins",
    },
    ctaText: "Explore Logistics Fleet",
    ctaLink: "#delivery-experience",
  },
  // {
  //   id: "admin-telemetry",
  //   name: "Admin Operations Telemetry",
  //   shortName: "Admin Telemetry",
  //   badge: "Central Governance • RBAC",
  //   role: "Central Governance",
  //   roleColor: "bg-blue-50 text-blue-700 border-blue-200",
  //   icon: LayoutDashboard,
  //   iconColor: "text-blue-600",
  //   iconBg: "bg-blue-50",
  //   image: adminPreviewImg,
  //   imageAlt: "Toeato Central Operations & Analytics Console",
  //   tagline:
  //     "Citywide order triage, COD reconciliation, and automated payouts.",
  //   description:
  //     "Role-based control center providing high-velocity order reassignment, Cash on Delivery (COD) threshold auditing, ACH/ConnectIPS merchant bank payouts, and city heatmaps.",
  //   highlights: [
  //     "Multi-role RBAC for Finance, Dispatch, and Support agents",
  //     "Real-time cash-in-hand safety thresholds and COD reconciliation",
  //     "Automated merchant bank deposit batches via ConnectIPS/ACH",
  //     "Citywide delivery heatmap analytics across Birgunj & beyond",
  //   ],
  //   metrics: {
  //     label: "System Uptime SLA",
  //     value: "99.98%",
  //   },
  //   ctaText: "Open Dashboard",
  //   ctaLink: TOEATO_INFO.dashboard,
  //   isExternal: true,
  // },
  {
    id: "customer-app",
    name: "Customer Discovery App",
    shortName: "Customer App",
    badge: "Android & iOS • Dual Platform",
    role: "Consumer Experience",
    roleColor: "bg-rose-50 text-[#fe3c5b] border-rose-200",
    icon: Smartphone,
    iconColor: "text-[#fe3c5b]",
    iconBg: "bg-rose-50",
    image: customerPreviewImg,
    imageAlt: "Customer Food Discovery App for Android and iOS",
    tagline:
      "High-performance Flutter ordering with live map courier tracking.",
    description:
      "Designed to load instantly even on patchy 3G cellular signals. Features localized dietary filters (100% Pure Veg, Halal, Jain), live map courier telemetry, and multiple payment options.",
    highlights: [
      "Second-by-second live delivery rider GPS map and ETA countdown",
      "Localized dietary filters: 100% Pure Veg, Halal, Jain, and spicy",
      "Cash on Delivery (COD), eSewa, Khalti & ConnectIPS payments",
      "Verified kitchen hygiene ratings and photo community reviews",
    ],
    metrics: {
      label: "Active Users",
      value: "15,000+",
    },
    ctaText: "Explore Consumer App",
    ctaLink: "#customer-experience",
  },
  {
    id: "menu-86-controls",
    name: "Instant 86 & Menu Inventory",
    shortName: "Menu 86 Controls",
    badge: "Instant Stock Sync",
    role: "Kitchen Operations",
    roleColor: "bg-purple-50 text-purple-700 border-purple-200",
    icon: SlidersHorizontal,
    iconColor: "text-purple-600",
    iconBg: "bg-purple-50",
    image: kotPreviewImg,
    imageAlt: "Instant 86 and Menu Out of Stock Controller",
    tagline: "One-tap sold-out toggle halting orders site-wide in under 300ms.",
    description:
      "Chefs can tap an out-of-stock dish directly from the kitchen tablet. The item is instantly delisted from all consumer apps without needing to call call-center support, avoiding order cancellations.",
    highlights: [
      "Instant 1-tap pause prevents embarrassing order cancellations",
      "Propagates across all customer Android and iOS devices in < 300ms",
      "Schedule automated next-day breakfast or lunch stock resets",
      "Category and modifier level availability overrides",
    ],
    metrics: {
      label: "Delist Speed",
      value: "< 300ms",
    },
    ctaText: "Register Restaurant",
    ctaLink: "/register?role=restaurant",
  },
  {
    id: "earnings-ledger",
    name: "Earnings & Automated Payouts",
    shortName: "Payout Ledger",
    badge: "0% Tip Fee • Weekly ACH",
    role: "Financial Core",
    roleColor: "bg-teal-50 text-teal-700 border-teal-200",
    icon: CreditCard,
    iconColor: "text-teal-600",
    iconBg: "bg-teal-50",
    image: adminPreviewImg,
    imageAlt: "Automated Courier and Merchant Payout Ledger",
    tagline: "100% tip pass-through with direct weekly bank settlements.",
    description:
      "Transparent accounting engine tracking distance allowances, base trip fares, and merchant sales with zero hidden deductions. Automated Friday transfers directly to bank or wallet.",
    highlights: [
      "100% of customer tips passed through with zero platform cuts",
      "Automated weekly direct deposit to eSewa, Khalti, or Bank accounts",
      "Complete itemized financial breakdown available for download",
      "Transparent dispute resolution and COD reconciliation logs",
    ],
    metrics: {
      label: "Courier Tip Fee",
      value: "0% (100% to Rider)",
    },
    ctaText: "Become a Rider",
    ctaLink: "/register?role=rider",
  },
];

export const InteractiveFeatureOverview: React.FC = () => {
  const [activeFeatureId, setActiveFeatureId] = useState<string>("kot-system");

  const activeFeature =
    DASHBOARD_FEATURES.find((f) => f.id === activeFeatureId) ||
    DASHBOARD_FEATURES[0];

  const IconComponent = activeFeature.icon;

  return (
    <section
      className="py-16 md:py-24 bg-slate-50/70 border-b border-slate-200/90 relative overflow-hidden"
      id="interactive-feature-overview"
    >
      {/* Subtle background ambient radial gradient */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#fe3c5b]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fe3c5b]/10 text-[#fe3c5b] text-xs font-bold uppercase tracking-wider mb-4 border border-[#fe3c5b]/20">
            <Sparkles className="w-3.5 h-3.5 fill-[#fe3c5b]" />
            <span>Interactive Module Inspector</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-display">
            Hover a feature to preview its live dashboard module.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Move your cursor over any component below—such as the{" "}
            <strong className="text-slate-900 font-semibold underline decoration-[#fe3c5b] decoration-2 underline-offset-4">
              KOT System
            </strong>
            ,{" "}
            <strong className="text-slate-900 font-semibold">
              Live Dispatch Matrix
            </strong>
            , or{" "}
            <strong className="text-slate-900 font-semibold">
              Admin Telemetry
            </strong>
            —to inspect its real-time operating interface.
          </p>

          <div className="inline-flex items-center gap-2 mt-4 px-3 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-2xs">
            <Eye className="w-3.5 h-3.5 text-[#fe3c5b] animate-pulse" />
            <span>Interactive Live Preview Active</span>
          </div>
        </div>

        {/* 2-Column Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Feature List (5 Cols) */}
          <div className="lg:col-span-5 space-y-2.5" id="feature-hover-list">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono px-3 mb-2 flex items-center justify-between">
              <span>Platform Feature Modules</span>
              <span className="text-[10px] text-slate-500 lowercase font-normal">
                Hover to preview
              </span>
            </div>

            {DASHBOARD_FEATURES.map((feature) => {
              const isSelected = feature.id === activeFeatureId;
              const FeatureIcon = feature.icon;

              return (
                <div
                  key={feature.id}
                  onMouseEnter={() => setActiveFeatureId(feature.id)}
                  onClick={() => setActiveFeatureId(feature.id)}
                  className={`w-full text-left p-4 rounded-2xl transition-all duration-200 cursor-pointer border relative overflow-hidden group ${
                    isSelected
                      ? "bg-white border-[#fe3c5b] shadow-lg shadow-[#fe3c5b]/5 ring-1 ring-[#fe3c5b]/20 scale-[1.01]"
                      : "bg-white/80 hover:bg-white border-slate-200/80 hover:border-slate-300 shadow-2xs"
                  }`}
                  id={`feature-item-${feature.id}`}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      setActiveFeatureId(feature.id);
                    }
                  }}
                >
                  {/* Left Accent indicator strip when active */}
                  {isSelected && (
                    <motion.div
                      layoutId="activeFeatureIndicator"
                      className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#fe3c5b]"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}

                  <div className="flex items-start gap-3.5 pl-1">
                    {/* Icon */}
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        feature.iconBg
                      } ${feature.iconColor} ${
                        isSelected
                          ? "scale-110 shadow-xs"
                          : "group-hover:scale-105"
                      }`}
                    >
                      <FeatureIcon className="w-5 h-5" />
                    </div>

                    {/* Text Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3
                          className={`text-sm font-bold truncate transition-colors ${
                            isSelected
                              ? "text-[#fe3c5b]"
                              : "text-slate-900 group-hover:text-slate-900"
                          }`}
                        >
                          {feature.name}
                        </h3>

                        <span
                          className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border shrink-0 ${feature.roleColor}`}
                        >
                          {feature.role}
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {feature.tagline}
                      </p>

                      {/* Small Bottom Status & Metric */}
                      <div className="flex items-center justify-between pt-2 mt-2 border-t border-slate-100 text-[11px]">
                        <span className="text-slate-500 font-medium">
                          {feature.metrics.label}:
                        </span>
                        <span className="font-mono font-bold text-slate-800">
                          {feature.metrics.value}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Live Module Preview Display (7 Cols) */}
          <div
            className="lg:col-span-7 sticky top-28"
            id="feature-preview-display"
          >
            <div className="rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden text-white">
              {/* Preview Window Chrome / Header */}
              <div className="flex items-center justify-between px-5 py-3.5 bg-slate-950 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-[11px] font-mono text-slate-400 ml-2 truncate">
                    toeato-os://modules/{activeFeature.id}.internal
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-mono font-bold border border-emerald-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    LIVE MODULE
                  </span>
                </div>
              </div>

              {/* Animated Image Preview Canvas */}
              <div className="relative aspect-video bg-slate-950 overflow-hidden group">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFeature.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="w-full h-full relative"
                  >
                    <img
                      src={activeFeature.image}
                      alt={activeFeature.imageAlt}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />

                    {/* Gradient Overlay for Text Readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent pointer-events-none" />

                    {/* Floating HUD Badge on Preview Image */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4 pointer-events-none">
                      <div className="bg-slate-900/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-700/80 shadow-lg">
                        <div className="flex items-center gap-2">
                          <IconComponent
                            className={`w-4 h-4 ${activeFeature.iconColor}`}
                          />
                          <span className="text-xs font-bold text-white font-display">
                            {activeFeature.name}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-300 font-mono mt-0.5">
                          {activeFeature.badge}
                        </p>
                      </div>

                      <div className="bg-slate-900/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-700/80 shadow-lg text-right shrink-0">
                        <span className="text-[10px] uppercase font-mono text-slate-400 block">
                          {activeFeature.metrics.label}
                        </span>
                        <span className="text-xs font-mono font-black text-emerald-400">
                          {activeFeature.metrics.value}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Detailed Module Inspector Description */}
              <div className="p-6 bg-slate-900 border-t border-slate-800 space-y-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`details-${activeFeature.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div>
                      <h4 className="text-base font-bold text-white font-display flex items-center gap-2">
                        <span>{activeFeature.tagline}</span>
                      </h4>
                      <p className="text-xs text-slate-300 leading-relaxed mt-1.5 font-normal">
                        {activeFeature.description}
                      </p>
                    </div>

                    {/* Highlight Bullets Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-800">
                      {activeFeature.highlights.map((bullet, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 text-xs text-slate-300"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="leading-snug">{bullet}</span>
                        </div>
                      ))}
                    </div>

                    {/* Action Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <Activity className="w-3.5 h-3.5 text-[#fe3c5b]" />
                        <span>
                          Sub-second state synchronization across all nodes
                        </span>
                      </div>

                      {activeFeature.isExternal ? (
                        <a
                          href={activeFeature.ctaLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#fe3c5b] hover:bg-[#e02847] text-white text-xs font-bold transition-all shadow-md shadow-[#fe3c5b]/25"
                        >
                          <span>{activeFeature.ctaText}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <a
                          href={activeFeature.ctaLink}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-all border border-slate-700"
                        >
                          <span>{activeFeature.ctaText}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
