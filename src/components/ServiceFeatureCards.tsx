import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  Smartphone,
  Store,
  Bike,
  LayoutDashboard,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { TOEATO_INFO } from "../data/mockData";

export interface ServiceFeatureCard {
  id: string;
  category: string;
  badge: string;
  badgeColor: string;
  title: string;
  tagline: string;
  description: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  accentBorder: string;
  features: string[];
  metrics: {
    label: string;
    value: string;
  };
  ctaText: string;
  ctaLink: string;
  isExternal?: boolean;
}

export const SERVICE_FEATURE_CARDS: ServiceFeatureCard[] = [
  {
    id: "consumer-app",
    category: "Consumer Experience",
    badge: "Android & iOS • Web",
    badgeColor: "bg-rose-50 text-[#fe3c5b] border-rose-200",
    title: "Customer Food Discovery",
    tagline: "Lightning-fast ordering with live GPS route tracking.",
    description:
      "Engineered in Flutter for instant response even on low-bandwidth 3G/4G cellular networks across Nepal with localized dietary filters.",
    icon: Smartphone,
    iconColor: "text-[#fe3c5b]",
    iconBg: "bg-rose-50",
    accentBorder: "hover:border-rose-300 hover:shadow-rose-100/50",
    features: [
      "Live map courier location with second-by-second ETA",
      "Veg/Non-veg & Halal filters with spice level options",
      "Cash on Delivery (COD) & digital wallet checkouts",
      "Verified kitchen hygiene ratings and photo reviews",
    ],
    metrics: {
      label: "Avg Handover Time",
      value: "21.4 mins",
    },
    ctaText: "Explore Consumer App",
    ctaLink: "/product#customer",
  },
  {
    id: "kitchen-kot",
    category: "Kitchen Merchant Suite",
    badge: "KOT Display • Tablet",
    badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
    title: "Kitchen Order Ticketing (KOT)",
    tagline: "Zero lost paper tickets with acoustic prep alerts.",
    description:
      "High-decibel order chimes wake up kitchen tablets, while one-tap prep dials (15m, 20m, 35m) feed directly into courier dispatch algorithms.",
    icon: Store,
    iconColor: "text-amber-600",
    iconBg: "bg-amber-50",
    accentBorder: "hover:border-amber-300 hover:shadow-amber-100/50",
    features: [
      "High-volume acoustic chime alarms for busy chefs",
      "Instant 86/sold-out ingredient toggle to halt orders",
      "Automated voucher campaigns & loyalty promotions",
      "Daily itemized sales reports & weekly bank settlements",
    ],
    metrics: {
      label: "Order Sync Latency",
      value: "< 450ms",
    },
    ctaText: "Register Restaurant",
    ctaLink: "/register?role=restaurant",
  },
  {
    id: "courier-fleet",
    category: "Logistics Fleet",
    badge: "Smart Dispatch • Driver App",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    title: "Courier Logistics & Dispatch",
    tagline: "Proximity matching synced with stove readiness.",
    description:
      "Automated geospatial dispatch routes couriers right as meals leave the wok, eliminating cold food dwell time and maximizing daily trips.",
    icon: Bike,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50",
    accentBorder: "hover:border-emerald-300 hover:shadow-emerald-100/50",
    features: [
      "Automated order assignment based on real-time street proximity",
      "Transparent earnings: base trip fee + distance + 100% tips",
      "Doorstep COD reconciliation with safety thresholds",
      "Weekly automated payouts to eSewa, Khalti, or Bank",
    ],
    metrics: {
      label: "Rider Satisfaction",
      value: "98.4%",
    },
    ctaText: "Become a Rider",
    ctaLink: "/register?role=rider",
  },
  {
    id: "operations-admin",
    category: "Central Governance",
    badge: "RBAC • Telemetry",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    title: "Operations & Settlement Admin",
    tagline: "Unified oversight of orders, riders, and merchant accounts.",
    description:
      "Role-based console (Super Admin, Finance, Dispatch, Support) with real-time audit logs, salary approval queues, and citywide heatmap analytics.",
    icon: LayoutDashboard,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
    accentBorder: "hover:border-blue-300 hover:shadow-blue-100/50",
    features: [
      "Multi-role RBAC with granular administrative permissions",
      "Real-time COD cash-in-hand safety reconciliation",
      "Direct merchant bank deposit generator (ACH/ConnectIPS)",
      "Acoustic ticket triage and order reassignment desk",
    ],
    metrics: {
      label: "System Uptime SLA",
      value: "99.98%",
    },
    ctaText: "Open Dashboard",
    ctaLink: TOEATO_INFO.dashboard,
    isExternal: true,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 28,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export const ServiceFeatureCards: React.FC = () => {
  return (
    <section
      className="py-20 md:py-28 bg-slate-50/80 border-b border-slate-200/90 relative overflow-hidden"
      id="platform-services"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-64 bg-radial from-rose-500/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-[#fe3c5b] text-xs font-bold uppercase tracking-wider mb-4 font-mono"
          >
            <Sparkles className="w-3.5 h-3.5 fill-[#fe3c5b]" />
            <span>Integrated Platform Architecture</span>
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight font-display"
          >
            Four specialized services, one synchronized ecosystem.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal"
          >
            Every stakeholder in Nepal's food delivery chain receives a
            purpose-built software application tailored to their work
            environment—from busy street couriers to commercial kitchens.
          </motion.p>
        </div>

        {/* Staggered Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1, margin: "-40px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          id="services-stagger-grid"
        >
          {SERVICE_FEATURE_CARDS.map((card) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.id}
                variants={cardVariants}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.25, ease: "easeOut" },
                }}
                className={`flex flex-col justify-between p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 ${card.accentBorder} group`}
                id={`service-card-${card.id}`}
              >
                <div>
                  {/* Top Header: Badge and Icon */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold border font-mono ${card.badgeColor}`}
                    >
                      {card.badge}
                    </span>
                    <div
                      className={`w-11 h-11 rounded-2xl ${card.iconBg} ${card.iconColor} flex items-center justify-center shrink-0 shadow-xs group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#fe3c5b] transition-colors leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 mt-1 mb-3">
                    {card.tagline}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed mb-5 font-normal">
                    {card.description}
                  </p>

                  {/* Bullet features */}
                  <div className="space-y-2.5 pt-4 border-t border-slate-100 mb-6">
                    {card.features.map((feat, fIdx) => (
                      <div
                        key={fIdx}
                        className="flex items-start gap-2 text-xs text-slate-700"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Card Footer: Metric & Action CTA */}
                <div className="pt-4 border-t border-slate-100 mt-auto">
                  <div className="flex items-center justify-between mb-4 px-3 py-2 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-[11px] text-slate-500 font-medium font-mono">
                      {card.metrics.label}
                    </span>
                    <span className="text-xs font-black text-slate-900 font-mono">
                      {card.metrics.value}
                    </span>
                  </div>

                  {card.isExternal ? (
                    <a
                      href={card.ctaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-xs group/btn"
                    >
                      <span>{card.ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                    </a>
                  ) : (
                    <Link
                      to={card.ctaLink}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-[#fe3c5b] text-slate-800 text-xs font-bold transition-all border border-slate-200/80 group/btn"
                    >
                      <span>{card.ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
