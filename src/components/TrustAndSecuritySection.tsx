import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  ShieldCheck,
  UserX,
  Lock,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { CONTACT_INFO } from "../config/contactInfo";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export const TrustAndSecuritySection: React.FC = () => {
  return (
    <section
      className="py-20 md:py-28 bg-slate-50 relative overflow-hidden"
      id="trust-security"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-500/20">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Trust, Privacy & Regulatory Compliance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 font-display">
            Built on transparency, diner safety, and data sovereignty.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            We treat user privacy, verified business registration, and partner
            food hygiene as core product tenets, with published policies and
            direct support channels.
          </p>
        </div>

        {/* 3 Core Pillars Staggered Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {/* Card 1: User Account Deletion & Right to be Forgotten */}
          <motion.div
            variants={cardVariants}
            className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4 hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <UserX className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              One-Click Account & Data Deletion
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              In full compliance with Google Play Store data safety standards
              and consumer protection, users can request complete erasure of
              their account, saved addresses, and profile data anytime.
            </p>
            <Link
              to={CONTACT_INFO.deleteAccount}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#fe3c5b] hover:text-[#e02847] transition-colors"
            >
              <span>Visit Account Deletion Portal</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>

          {/* Card 2: Transit Encryption & Telemetry Privacy */}
          <motion.div
            variants={cardVariants}
            className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4 hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Encrypted Telemetry & Phone Masking
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Customer mobile numbers are masked during rider phone calls.
              Location telemetry is only gathered during active order delivery
              cycles and never sold or shared with third-party advertisers.
            </p>
            <Link
              to={CONTACT_INFO.privacyPolicy}
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors"
            >
              <span>Read Official Privacy Policy</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>

          {/* Card 3: Registered Office & Verified Legal Entity */}
          <motion.div
            variants={cardVariants}
            className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4 hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              {CONTACT_INFO.company} Registered Entity
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Incorporated and registered in {CONTACT_INFO.address.country},
              operating with full merchant tax compliance, transparent kitchen
              commissions, and verified delivery rider fair-wage compensation.
            </p>
            <div className="pt-1 text-xs text-slate-500 space-y-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#fe3c5b]" />
                <span>{CONTACT_INFO.headquarters}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#fe3c5b]" />
                <span>{CONTACT_INFO.email}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Real Support Bar */}
        <div className="rounded-3xl bg-slate-900 text-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-lg font-bold">
              Have a legal, partnership, or technical inquiry?
            </h4>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Our core operations team in {CONTACT_INFO.address.city} responds to
              partner restaurant and rider inquiries within 24 hours.{" "}
              {CONTACT_INFO.responseSLA}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#fe3c5b] hover:bg-[#e02847] text-white rounded-xl text-xs font-bold transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>{CONTACT_INFO.email}</span>
            </a>

            <a
              href={`tel:${CONTACT_INFO.phoneRaw}`}
              className="flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition-colors"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>{CONTACT_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
