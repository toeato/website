import React from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Smartphone,
  Store,
  Bike,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Flame,
  ShoppingBag,
  Users,
  TrendingUp,
  Star,
} from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { DynamicCounter } from "./DynamicCounter";
import { PLATFORM_STATS } from "../data/mockData";

export const HeroSection: React.FC = () => {

  return (
    <section
      className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-gradient-to-b from-white via-[#fffbfa] to-white"
      id="hero-section"
    >
      {/* Subtle geometric and curved background patterns */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#fe3c5b]/10 via-[#ff6b7d]/5 to-transparent rounded-full blur-3xl pointer-events-none -mr-32 -mt-32" />
      <div className="absolute bottom-10 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#35485d]/5 to-transparent rounded-full blur-3xl pointer-events-none -ml-20" />

      {/* SVG Background Map Grid Lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="grid-pattern"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centered Hero Content */}
        <div className="max-w-4xl mx-auto space-y-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#fe3c5b]/10 border border-[#fe3c5b]/20 text-[#fe3c5b] text-xs font-bold tracking-wide"
            >
              <Flame className="w-3.5 h-3.5 fill-[#fe3c5b]" />
              <span>Toeato — To Eat, Order Us</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.12] sm:leading-[1.08] font-display text-balance"
            >
              Everything you need to power{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fe3c5b] to-[#e02847]">
                modern food delivery.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto font-normal"
            >
              Toeato (<em>To Eat, Order Us</em>) connects hungry diners,
              high-volume commercial kitchens, and real-time delivery fleets
              through an integrated platform of consumer apps, partner tablets,
              dispatch algorithms, and operations telemetry.
            </motion.p>

            {/* Action Buttons with Framer Motion Magnetic Hover Effect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2"
            >
              <MagneticButton
                href="#applications"
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#fe3c5b] hover:bg-[#e02847] text-white rounded-xl font-bold text-sm shadow-lg shadow-[#fe3c5b]/25 hover:shadow-xl hover:shadow-[#fe3c5b]/35 transition-all duration-200 group"
                id="hero-get-app-btn"
              >
                <span>Get Customer App & Web</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </MagneticButton>
            </motion.div>

            {/* Play & App Store Rating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="flex items-center justify-center"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 border border-slate-200/90 shadow-xs text-xs">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <span className="font-bold text-slate-900">4.5+ Rating</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-600 font-medium">
                  Google Play & App Store (500+ Reviews)
                </span>
              </div>
            </motion.div>

            {/* Platform Availability Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap items-center justify-center gap-2 pt-1 text-[11px]"
            >
              <span className="px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200/70 text-[#FE3C5B] font-medium flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5" />
                <span>
                  Customer: <strong>Android & iOS</strong>
                </span>
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200/70 text-emerald-800 font-medium flex items-center gap-1.5">
                <Bike className="w-3.5 h-3.5" />
                <span>
                  Rider: <strong>Android</strong>
                </span>
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200/70 text-amber-900 font-medium flex items-center gap-1.5">
                <Store className="w-3.5 h-3.5" />
                <span>
                  Kitchen: <strong>Web & Android</strong>
                </span>
              </span>
            </motion.div>

            {/* Trust highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-2 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-slate-500"
            >
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className="font-medium text-slate-700">
                  Cash on Delivery (COD) Verified
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className="font-medium text-slate-700">
                  Live GPS Order Tracking
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span className="font-medium text-slate-700">
                  Multi-Role Admin RBAC
                </span>
              </div>
            </motion.div>
        </div>



        {/* Highlighted Platform Metrics Grid (Total Orders, Users, Cities, Restaurants) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-14 pt-8 border-t border-slate-200/90"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
            {/* Stat 1: Total Orders */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white/90 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-rose-300 transition-all duration-300 group">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-500">
                  {PLATFORM_STATS.totalOrders.label}
                </span>
                <div className="w-8 h-8 rounded-xl bg-rose-50 text-[#fe3c5b] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ShoppingBag className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-display mb-1">
                <DynamicCounter
                  value={PLATFORM_STATS.totalOrders.count}
                  suffix={PLATFORM_STATS.totalOrders.suffix}
                  duration={2.2}
                />
              </div>
              <p className="text-[11px] text-slate-500 leading-tight">
                Doorstep orders delivered across active kitchen hubs
              </p>
              <div className="mt-2.5 flex items-center gap-1 text-[11px] text-emerald-600 font-semibold">
                <TrendingUp className="w-3 h-3" />
                <span>{PLATFORM_STATS.totalOrders.growth}</span>
              </div>
            </div>

            {/* Stat 2: Active Users */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white/90 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300 group">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-500">
                  {PLATFORM_STATS.activeUsers.label}
                </span>
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Users className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-display mb-1">
                <DynamicCounter
                  value={PLATFORM_STATS.activeUsers.count}
                  suffix={PLATFORM_STATS.activeUsers.suffix}
                  duration={2.0}
                />
              </div>
              <p className="text-[11px] text-slate-500 leading-tight">
                Active food lovers ordering on Android, iOS & Web
              </p>
              <div className="mt-2.5 flex items-center gap-1 text-[11px] text-blue-600 font-semibold">
                <CheckCircle2 className="w-3 h-3" />
                <span>{PLATFORM_STATS.activeUsers.growth}</span>
              </div>
            </div>

            {/* Stat 3: Cities in Nepal */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white/90 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all duration-300 group">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-500">
                  {PLATFORM_STATS.citiesServed.label}
                </span>
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MapPin className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-display mb-1">
                <DynamicCounter
                  value={PLATFORM_STATS.citiesServed.count}
                  suffix={PLATFORM_STATS.citiesServed.suffix}
                  duration={1.5}
                />
              </div>
              <p className="text-[11px] text-slate-500 leading-tight">
                2 active cities (expanding across Nepal)
              </p>
              <div className="mt-2.5 flex items-center gap-1 text-[11px] text-emerald-600 font-semibold">
                <TrendingUp className="w-3 h-3" />
                <span>{PLATFORM_STATS.citiesServed.growth}</span>
              </div>
            </div>

            {/* Stat 4: Partner Restaurants */}
            <div className="p-4 sm:p-5 rounded-2xl bg-white/90 border border-slate-200/90 shadow-sm hover:shadow-md hover:border-amber-300 transition-all duration-300 group">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-500">
                  {PLATFORM_STATS.partnerRestaurants.label}
                </span>
                <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Store className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight font-display mb-1">
                <DynamicCounter
                  value={PLATFORM_STATS.partnerRestaurants.count}
                  suffix={PLATFORM_STATS.partnerRestaurants.suffix}
                  duration={1.8}
                />
              </div>
              <p className="text-[11px] text-slate-500 leading-tight">
                Verified cloud kitchens, momo hubs & dining outlets
              </p>
              <div className="mt-2.5 flex items-center gap-1 text-[11px] text-amber-600 font-semibold">
                <CheckCircle2 className="w-3 h-3" />
                <span>{PLATFORM_STATS.partnerRestaurants.growth}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
