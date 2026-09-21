import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  BarChart3,
  TrendingUp,
  Store,
  Bike,
  Clock,
  CheckCircle2,
  ExternalLink,
  Zap,
  Info,
  ShoppingBag,
  Users,
  MapPin,
  ShieldCheck
} from 'lucide-react';
import { DynamicCounter } from './DynamicCounter';
import { MagneticButton } from './MagneticButton';
import { TOEATO_INFO, PLATFORM_STATS } from '../data/mockData';

export const AnalyticsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'efficiency' | 'financial'>('overview');

  return (
    <section className="py-20 md:py-28 bg-slate-50 border-y border-slate-200/90 text-slate-900 relative overflow-hidden" id="analytics-section">
      {/* Background soft glow accents */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-rose-500/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[400px] h-[400px] bg-blue-500/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-100/70 text-[#FE3C5B] text-xs font-bold uppercase tracking-wider mb-4 border border-rose-200 font-mono">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Platform Telemetry & Operational Analytics</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 font-display">
            High-velocity logistics backed by real-time data streams.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            From acoustic kitchen chimes to doorstep cash reconciliation, our event-driven architecture tracks every millisecond of the food delivery journey.
          </p>

          {/* Illustrative Data Notice */}
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
            <Info className="w-4 h-4 shrink-0 text-amber-600" />
            <span>
              <strong>Platform Notice:</strong> Live statistics aggregated across our primary regional hubs and deployment operations.
            </span>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {[
            { id: 'overview', label: 'Platform Scale Highlights' },
            { id: 'efficiency', label: 'Kitchen & Dispatch Speed' },
            { id: 'financial', label: 'COD & Payment Reliability' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-[#FE3C5B] text-white shadow-md shadow-rose-600/25'
                  : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200 shadow-sm'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Primary Highlight Metric Cards (Total Orders, Users, Restaurants, Cities) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          
          {/* Metric 1: Total Orders Processed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm relative overflow-hidden group hover:border-rose-300 hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
              <span className="font-semibold">{PLATFORM_STATS.totalOrders.label}</span>
              <div className="w-7 h-7 rounded-lg bg-rose-50 text-[#fe3c5b] flex items-center justify-center">
                <ShoppingBag className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2 font-display">
              <DynamicCounter value={PLATFORM_STATS.totalOrders.count} suffix={PLATFORM_STATS.totalOrders.suffix} duration={2.4} />
            </div>

            <p className="text-xs text-slate-500 leading-relaxed mb-3">
              Completed food deliveries coordinated through automated stove-to-doorstep dispatch.
            </p>

            <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 font-semibold">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{PLATFORM_STATS.totalOrders.growth}</span>
            </div>
          </motion.div>

          {/* Metric 2: Registered Diners & Active Users */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm relative overflow-hidden group hover:border-blue-300 hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
              <span className="font-semibold">{PLATFORM_STATS.activeUsers.label}</span>
              <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <Users className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2 font-display">
              <DynamicCounter value={PLATFORM_STATS.activeUsers.count} suffix={PLATFORM_STATS.activeUsers.suffix} duration={2.2} />
            </div>

            <p className="text-xs text-slate-500 leading-relaxed mb-3">
              Engaged food lovers ordering meals across mobile apps (Android, iOS) and Web.
            </p>

            <div className="flex items-center gap-1.5 text-[11px] text-blue-600 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{PLATFORM_STATS.activeUsers.growth}</span>
            </div>
          </motion.div>

          {/* Metric 3: Cities in Nepal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm relative overflow-hidden group hover:border-emerald-300 hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
              <span className="font-semibold">{PLATFORM_STATS.citiesServed.label}</span>
              <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <MapPin className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2 font-display">
              <DynamicCounter value={PLATFORM_STATS.citiesServed.count} suffix={PLATFORM_STATS.citiesServed.suffix} duration={1.8} />
            </div>

            <p className="text-xs text-slate-500 leading-relaxed mb-3">
              Active operational hubs in Birgunj and Kalaiya with connected regional delivery networks.
            </p>

            <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 font-semibold">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{PLATFORM_STATS.citiesServed.growth}</span>
            </div>
          </motion.div>

          {/* Metric 4: Restaurants Onboarded */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="p-6 rounded-3xl bg-white border border-slate-200/90 shadow-sm relative overflow-hidden group hover:border-amber-300 hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
              <span className="font-semibold">{PLATFORM_STATS.partnerRestaurants.label}</span>
              <div className="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                <Store className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-2 font-display">
              <DynamicCounter value={PLATFORM_STATS.partnerRestaurants.count} suffix={PLATFORM_STATS.partnerRestaurants.suffix} duration={2.0} />
            </div>

            <p className="text-xs text-slate-500 leading-relaxed mb-3">
              Independent kitchens, momo hubs, and multi-outlet chains operating kitchen terminals.
            </p>

            <div className="flex items-center gap-1.5 text-[11px] text-amber-700 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{PLATFORM_STATS.partnerRestaurants.growth}</span>
            </div>
          </motion.div>

        </div>

        {/* Secondary Operational Telemetry Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          
          {/* Active Couriers */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span>{PLATFORM_STATS.activeRiders.label}</span>
              <Bike className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-bold text-slate-900 font-display">
              <DynamicCounter value={PLATFORM_STATS.activeRiders.count} suffix={PLATFORM_STATS.activeRiders.suffix} duration={2.0} />
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Dedicated delivery fleet with GPS routing</p>
          </div>

          {/* Average Delivery Time */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span>{PLATFORM_STATS.avgDeliveryMinutes.label}</span>
              <Clock className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-slate-900 font-display">
              <DynamicCounter value={PLATFORM_STATS.avgDeliveryMinutes.count} decimals={1} suffix={PLATFORM_STATS.avgDeliveryMinutes.suffix} duration={2.0} />
            </div>
            <p className="text-[11px] text-slate-500 mt-1">From wok confirmation to doorstep handover</p>
          </div>

          {/* Order Accuracy SLA */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span>Order Accuracy SLA</span>
              <span className="font-bold text-emerald-600 font-mono">99.4%</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden my-2">
              <div className="bg-emerald-500 h-full rounded-full w-[99.4%]" />
            </div>
            <p className="text-[11px] text-slate-500">Acoustic KOT alerts prevent missed tickets</p>
          </div>

          {/* COD Cash Reconciliation */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span>COD Cash Reconciliation</span>
              <span className="font-bold text-[#FE3C5B] font-mono">100%</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden my-2">
              <div className="bg-[#FE3C5B] h-full rounded-full w-full" />
            </div>
            <p className="text-[11px] text-slate-500">Every rupee audited with zero discrepancy</p>
          </div>

        </div>

        {/* Live Admin Dashboard Link with Light Theme Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base sm:text-lg font-bold text-slate-900 font-display">
              Want to see real-time dispatch telemetry in action?
            </h4>
            <p className="text-xs sm:text-sm text-slate-600">
              Log into our operations console at <code className="text-[#FE3C5B] font-mono font-semibold">dashboard.toeato.com</code> to view active orders, fleet locations, and financial audits.
            </p>
          </div>

          <MagneticButton
            href={TOEATO_INFO.dashboard}
            target="_blank"
            rel="noopener noreferrer"
            id="analytics-open-dashboard-btn"
            className="flex items-center gap-2 px-6 py-3 bg-[#FE3C5B] hover:bg-[#E84545] text-white rounded-xl text-xs font-bold shadow-md shadow-rose-600/20 transition-colors shrink-0"
          >
            <span>Launch Live Dashboard</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </MagneticButton>
        </div>

      </div>
    </section>
  );
};
