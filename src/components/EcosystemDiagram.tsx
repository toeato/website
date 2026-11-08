import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Smartphone,
  Store,
  FileText,
  CreditCard,
  Bike,
  Navigation,
  CheckCircle2,
  Star,
  BarChart3,
  Zap,
  Info,
} from "lucide-react";

interface EcosystemStep {
  id: string;
  name: string;
  category: "Consumer" | "Kitchen" | "Core" | "Logistics" | "Insights";
  icon: React.ElementType;
  description: string;
  technicalDetails: string[];
  latency: string;
  badge: string;
}

const ECOSYSTEM_FLOW: EcosystemStep[] = [
  {
    id: "customer",
    name: "1. Customer Discovery",
    category: "Consumer",
    icon: Smartphone,
    description:
      "Diners discover nearby verified restaurants, apply Veg/Non-veg dietary filters, customize spicy levels, and configure multi-stop addresses.",
    technicalDetails: [
      "Built in Flutter with client-side cached menus for low-bandwidth cellular reception in Nepal, native on Android & iOS.",
      "Reverse-geocoding via client coordinates with radial restaurant bounding.",
      "Live cart synchronization with item modifier payloads (portions, extras).",
    ],
    latency: "< 150ms catalog query",
    badge: "Android & iOS / Web",
  },
  {
    id: "restaurant",
    name: "2. Restaurant KOT",
    category: "Kitchen",
    icon: Store,
    description:
      "The kitchen receives instant acoustic sound alerts on the merchant tablet, reviews modifications, and locks in preparation time.",
    technicalDetails: [
      "Acoustic alert loops bypass device sleep mode to prevent missed orders.",
      "One-touch prep timer presets (15m, 20m, 30m) feeding into rider dispatch algorithms.",
      "Real-time 86/out-of-stock toggle directly disabling unavailable items site-wide.",
    ],
    latency: "Sub-second tablet sync",
    badge: "Kitchen Display (KOT)",
  },
  {
    id: "order",
    name: "3. Order State Machine",
    category: "Core",
    icon: FileText,
    description:
      "Centralized state machine validates stock, calculates delivery distance fee, generates unique order hashes, and initiates audit logs.",
    technicalDetails: [
      "Strict state transition enforcement: Placed → Confirmed → Assigned → Picked Up → Delivered.",
      "Atomically serialized transaction guarantees to prevent duplicate charge attempts.",
      "Emits internal pub/sub events for dispatcher, SMS gateway, and analytics pipelines.",
    ],
    latency: "< 45ms state lock",
    badge: "Core State Machine",
  },
  {
    id: "payment",
    name: "4. Payment & COD Ledger",
    category: "Core",
    icon: CreditCard,
    description:
      "Reconciles digital transactions and Cash on Delivery (COD) cash receipts, calculating merchant payouts and rider allowances.",
    technicalDetails: [
      "Cash on Delivery ledgering with rider cash-in-hand safety thresholds.",
      "Dynamic voucher engine supporting percentage deductions and flat NPR discounts.",
      "Automated net merchant earnings calculation after platform commission.",
    ],
    latency: "Real-time ledger audit",
    badge: "Escrow & Financial Ledger",
  },
  {
    id: "delivery",
    name: "5. Rider Dispatch Engine",
    category: "Logistics",
    icon: Bike,
    description:
      "Matches incoming orders with the closest available delivery rider based on distance, traffic bottlenecks, and kitchen readiness.",
    technicalDetails: [
      "Calculates arrival exactly as the chef packages the food to eliminate cold meal dwell time.",
      "Battery-efficient background GPS polling on Android delivery fleet devices.",
      "Automated fallback re-dispatch if initial rider does not acknowledge in 45 seconds.",
    ],
    latency: "< 45s dispatch match",
    badge: "Dispatch Algorithm",
  },
  {
    id: "tracking",
    name: "6. Real-Time Telemetry",
    category: "Logistics",
    icon: Navigation,
    description:
      "Rider location streams dynamically to the customer and dispatch managers with turn-by-turn routing and minute countdowns.",
    technicalDetails: [
      "Lightweight Server-Sent Events (SSE) telemetry avoiding heavy WebGL overhead.",
      "Masked phone proxy connecting diners and riders without revealing personal mobile numbers.",
      "Geofence triggers when rider is within 300 meters of customer delivery dropoff.",
    ],
    latency: "Live 1-second GPS stream",
    badge: "Live Map Telemetry",
  },
  {
    id: "completion",
    name: "7. Delivery Verification",
    category: "Consumer",
    icon: CheckCircle2,
    description:
      "Contactless handover or cash collection confirmed with one-tap digital signature or receipt acknowledge.",
    technicalDetails: [
      "Immediate delivery timestamp logged in central audit database.",
      "Instant settlement credit to rider earnings and restaurant balance.",
      "Automated push receipt notification sent to customer email & app.",
    ],
    latency: "Instant reconciliation",
    badge: "Proof of Delivery",
  },
  {
    id: "reviews",
    name: "8. Verified Reviews",
    category: "Insights",
    icon: Star,
    description:
      "Only diners who actually received their order can rate the restaurant food quality, taste, and delivery speed.",
    technicalDetails: [
      "Authentic rating system eliminating fake or manipulated competitor reviews.",
      "Kitchen hygiene and portion feedback provided directly to restaurant managers.",
      "Weighted Bayesian average updating restaurant search ranking.",
    ],
    latency: "Verified customer only",
    badge: "Reputation System",
  },
  {
    id: "analytics",
    name: "9. Business Intelligence",
    category: "Insights",
    icon: BarChart3,
    description:
      "Hourly demand curves, cuisine demand gaps, and fleet efficiency data streamed into dashboard.toeato.com for operations.",
    technicalDetails: [
      "Hourly order volume charts for lunch and dinner peak forecasting.",
      "SalaryPaymentsPage aggregation for transparent delivery rider payroll.",
      "City expansion heatmaps guiding expansion across Birgunj and new regions.",
    ],
    latency: "Live operational BI",
    badge: "Admin Dashboard",
  },
];

export const EcosystemDiagram: React.FC = () => {
  const [selectedStep, setSelectedStep] = useState<EcosystemStep>(
    ECOSYSTEM_FLOW[0],
  );

  return (
    <section
      className="py-20 md:py-28 bg-white border-y border-slate-200/90 text-slate-900 relative overflow-hidden"
      id="ecosystem-section"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-rose-500/5 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/5 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 text-[#fe3c5b] text-xs font-bold uppercase tracking-wider mb-3 border border-rose-200">
            <Zap className="w-3.5 h-3.5" />
            <span>Toeato Interconnected Ecosystem</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 font-display">
            How Toeato connects every node in modern food delivery.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            From the initial crave on a smartphone to kitchen confirmation,
            smart fleet dispatch, and automated settlement—explore each stage of
            our 9-step connected pipeline.
          </p>
        </div>

        {/* 9-Node Interactive Horizontal Pipeline */}
        <div className="mb-12">
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2 sm:gap-3">
            {ECOSYSTEM_FLOW.map((step, idx) => {
              const Icon = step.icon;
              const isSelected = selectedStep.id === step.id;
              return (
                <button
                  type="button"
                  key={step.id}
                  onClick={() => setSelectedStep(step)}
                  aria-label={`Step ${idx + 1}: ${step.name}`}
                  aria-pressed={isSelected}
                  className={`flex flex-col items-center text-center p-3 rounded-2xl transition-all duration-200 group relative ${
                    isSelected
                      ? "bg-[#fe3c5b] text-white shadow-lg shadow-rose-600/25 scale-105 z-10"
                      : "bg-slate-50 hover:bg-white text-slate-700 border border-slate-200 shadow-xs"
                  }`}
                  id={`ecosystem-node-${step.id}`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center mb-2 transition-transform group-hover:scale-110 ${
                      isSelected
                        ? "bg-white text-[#fe3c5b]"
                        : "bg-white text-slate-700 shadow-xs"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold leading-tight line-clamp-2">
                    {step.name.split(".")[1]}
                  </span>
                  <span
                    className={`text-[9px] mt-1 font-mono uppercase tracking-wider ${
                      isSelected ? "text-white/80" : "text-slate-400"
                    }`}
                  >
                    Step 0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Node Detailed Breakdown Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedStep.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="rounded-3xl bg-slate-50/90 border border-slate-200/90 p-6 sm:p-10 shadow-lg backdrop-blur-md"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Summary & Description */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-md bg-rose-100 text-[#fe3c5b] text-xs font-mono font-bold border border-rose-200">
                    {selectedStep.badge}
                  </span>
                  <span className="text-xs text-slate-500 font-mono flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-500" />
                    Benchmark: {selectedStep.latency}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display">
                  {selectedStep.name}
                </h3>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {selectedStep.description}
                </p>

                <div className="pt-2 flex items-center gap-2 text-xs text-slate-500">
                  <Info className="w-4 h-4 text-[#fe3c5b]" />
                  <span>
                    Click any step in the pipeline above to see its technical
                    architecture.
                  </span>
                </div>
              </div>

              {/* Right Column: Technical Architecture Details */}
              <div className="lg:col-span-6 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-xs space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono mb-3">
                  Platform Architectural Implementation:
                </h4>
                {selectedStep.technicalDetails.map((detail, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 text-xs sm:text-sm text-slate-700"
                  >
                    <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <p className="leading-relaxed">{detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
