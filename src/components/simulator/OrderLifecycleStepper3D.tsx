import React from "react";
import { OrderStage } from "../../data/orderSimulatorData";
import {
  Clock,
  ChefHat,
  Bike,
  CheckCircle2,
  Sparkles,
  CloudRain,
  Sun,
  CloudLightning,
  ChevronRight,
} from "lucide-react";

export type WeatherCondition = "clear" | "rain" | "storm";

interface OrderLifecycleStepper3DProps {
  currentStage: OrderStage;
  onStageSelect: (stage: OrderStage) => void;
  riderProgress: number;
  weather: WeatherCondition;
  etaMins: number;
  remainingKm: number;
}

interface LifecycleStepDef {
  id: "pending" | "preparing" | "out_for_delivery" | "delivered";
  targetStage: OrderStage;
  label: string;
  subLabel: string;
  icon: React.FC<{ className?: string }>;
  accentColor: string;
  stageKeys: OrderStage[];
}

const LIFECYCLE_STEPS: LifecycleStepDef[] = [
  {
    id: "pending",
    targetStage: "order",
    label: "Pending",
    subLabel: "Order Placed & Queued",
    icon: Clock,
    accentColor: "#fe3c5b",
    stageKeys: ["order"],
  },
  {
    id: "preparing",
    targetStage: "confirm",
    label: "Preparing",
    subLabel: "Live Kitchen KOT Cooking",
    icon: ChefHat,
    accentColor: "#f59e0b",
    stageKeys: ["confirm"],
  },
  {
    id: "out_for_delivery",
    targetStage: "pick",
    label: "Out for Delivery",
    subLabel: "Courier In Transit (GPS)",
    icon: Bike,
    accentColor: "#0284c7",
    stageKeys: ["accept", "pick"],
  },
  {
    id: "delivered",
    targetStage: "deliver",
    label: "Delivered",
    subLabel: "Doorstep Handover",
    icon: CheckCircle2,
    accentColor: "#10b981",
    stageKeys: ["deliver"],
  },
];

export const OrderLifecycleStepper3D: React.FC<
  OrderLifecycleStepper3DProps
> = ({
  currentStage,
  onStageSelect,
  riderProgress,
  weather,
  etaMins,
  remainingKm,
}) => {
  // Map current technical stage to 4-step lifecycle index (0..3)
  const getStepStatus = (step: LifecycleStepDef, index: number) => {
    const stageOrder: OrderStage[] = [
      "order",
      "confirm",
      "accept",
      "pick",
      "deliver",
    ];
    const currentIdx = stageOrder.indexOf(currentStage);

    if (step.id === "pending") {
      if (currentStage === "order") return "active";
      return "completed";
    }
    if (step.id === "preparing") {
      if (currentStage === "confirm") return "active";
      if (currentIdx > stageOrder.indexOf("confirm")) return "completed";
      return "upcoming";
    }
    if (step.id === "out_for_delivery") {
      if (currentStage === "accept" || currentStage === "pick") return "active";
      if (currentIdx > stageOrder.indexOf("pick")) return "completed";
      return "upcoming";
    }
    if (step.id === "delivered") {
      if (currentStage === "deliver") return "active";
      return "upcoming";
    }
    return "upcoming";
  };

  // Overall lifecycle percentage (0 to 100)
  const getOverallProgress = () => {
    switch (currentStage) {
      case "order":
        return 12;
      case "confirm":
        return 38;
      case "accept":
        return 58;
      case "pick":
        return 65 + riderProgress * 30; // 65% to 95%
      case "deliver":
        return 100;
      default:
        return 0;
    }
  };

  const progressPercent = Math.min(100, Math.round(getOverallProgress()));

  return (
    <div
      className="w-full rounded-3xl bg-white/95 backdrop-blur-md border border-slate-200/90 p-5 sm:p-6 shadow-[0_16px_36px_-10px_rgba(15,23,42,0.08)] relative overflow-hidden"
      id="persistent-3d-progress-stepper"
    >
      {/* Subtle 3D Depth Top Gradient Accent */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-500 opacity-90" />

      {/* Stepper Header with Real-Time Phase & Weather Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-md shadow-slate-900/20">
            <Sparkles className="w-4 h-4 text-rose-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 font-display">
                Order Lifecycle Pipeline
              </h3>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200/80">
                Interactive 3D Stepper
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Click any milestone to trigger stage simulation & map animations
            </p>
          </div>
        </div>

        {/* Live Status Indicators */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* Weather Status Chip */}
          <div
            className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold border transition-all ${
              weather === "clear"
                ? "bg-amber-50 text-amber-800 border-amber-200"
                : weather === "rain"
                  ? "bg-blue-50 text-blue-800 border-blue-300 ring-2 ring-blue-100 animate-pulse"
                  : "bg-purple-50 text-purple-800 border-purple-300 ring-2 ring-purple-100 animate-pulse"
            }`}
          >
            {weather === "clear" ? (
              <Sun className="w-3.5 h-3.5 text-amber-500" />
            ) : weather === "rain" ? (
              <CloudRain className="w-3.5 h-3.5 text-blue-600" />
            ) : (
              <CloudLightning className="w-3.5 h-3.5 text-purple-600" />
            )}
            <span className="font-bold">
              {weather === "clear"
                ? "Clear (Dry Roads • 1.0x)"
                : weather === "rain"
                  ? "Rain (-35% Speed • +4m)"
                  : "Storm (-50% Speed • +8m)"}
            </span>
          </div>

          {/* Dynamic ETA Pill */}
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-900 text-white font-mono text-xs shadow-xs">
            <Clock className="w-3.5 h-3.5 text-rose-400" />
            <span>ETA:</span>
            <span className="font-bold text-emerald-400">
              {currentStage === "deliver"
                ? "Arrived"
                : currentStage === "pick"
                  ? `${etaMins} mins (~${remainingKm.toFixed(2)} km)`
                  : currentStage === "accept"
                    ? `${etaMins + 4} mins`
                    : "18–25 mins"}
            </span>
          </div>
        </div>
      </div>

      {/* 3D Stepper Track and Interactive Nodes */}
      <div className="pt-6 pb-2">
        <div className="relative">
          {/* 3D Cylindrical Track Tube (Background) */}
          <div className="absolute top-7 inset-x-8 sm:inset-x-12 h-2.5 bg-slate-200/90 rounded-full stepper-3d-tube -translate-y-1/2 z-0 overflow-hidden">
            {/* Active Glowing Flow Tube */}
            <div
              className="h-full bg-gradient-to-r from-rose-500 via-amber-500 to-emerald-500 rounded-full transition-all duration-500 relative"
              style={{ width: `${progressPercent}%` }}
            >
              <div className="absolute inset-0 bg-white/25 animate-pulse" />
            </div>
          </div>

          {/* 4 Interactive 3D Step Cards */}
          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {LIFECYCLE_STEPS.map((step, idx) => {
              const status = getStepStatus(step, idx);
              const isActive = status === "active";
              const isCompleted = status === "completed";
              const IconComp = step.icon;

              return (
                <button
                  key={step.id}
                  onClick={() => onStageSelect(step.targetStage)}
                  className={`relative flex flex-col p-3.5 sm:p-4 rounded-2xl text-left transition-all duration-300 group cursor-pointer stepper-3d-node ${
                    isActive
                      ? "bg-white border-2 border-rose-500 stepper-3d-active ring-4 ring-rose-500/15"
                      : isCompleted
                        ? "bg-emerald-50/70 border border-emerald-300 stepper-3d-past hover:bg-emerald-50"
                        : "bg-slate-50/80 border border-slate-200/80 hover:bg-white hover:border-slate-300"
                  }`}
                  id={`stepper-3d-step-${step.id}`}
                  title={`Jump to ${step.label} stage and play animations`}
                >
                  {/* Top Row: 3D Icon Badge + Step Number */}
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    {/* 3D Icon Orb */}
                    <div
                      className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-br from-rose-500 to-rose-600 text-white shadow-lg shadow-rose-500/30 scale-105"
                          : isCompleted
                            ? "bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-md shadow-emerald-500/20"
                            : "bg-white border border-slate-200 text-slate-400 group-hover:text-slate-600 shadow-xs"
                      }`}
                    >
                      {/* Active Radar Beacon Ring */}
                      {isActive && (
                        <span className="absolute -inset-1.5 rounded-2xl border-2 border-rose-400 animate-ping opacity-60 pointer-events-none" />
                      )}

                      {isCompleted ? (
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      ) : (
                        <IconComp className="w-5 h-5" />
                      )}
                    </div>

                    {/* Step State Badge */}
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] font-mono text-slate-400 font-semibold">
                        0{idx + 1} / 04
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md mt-0.5 ${
                          isActive
                            ? "bg-rose-500 text-white"
                            : isCompleted
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-slate-200/80 text-slate-600"
                        }`}
                      >
                        {isActive
                          ? "Active"
                          : isCompleted
                            ? "Passed"
                            : "Upcoming"}
                      </span>
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <div>
                    <h4
                      className={`font-bold text-xs sm:text-sm transition-colors flex items-center gap-1 ${
                        isActive
                          ? "text-rose-600 font-display"
                          : isCompleted
                            ? "text-slate-800 font-display"
                            : "text-slate-500 group-hover:text-slate-700"
                      }`}
                    >
                      <span>{step.label}</span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                      {step.subLabel}
                    </p>
                  </div>

                  {/* Dynamic Step Detail Footer */}
                  <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px]">
                    {step.id === "out_for_delivery" && isActive ? (
                      <span className="font-mono font-bold text-rose-600">
                        {Math.round(riderProgress * 100)}% route done
                      </span>
                    ) : (
                      <span className="font-mono text-slate-400">
                        {step.id === "pending"
                          ? "Received"
                          : step.id === "preparing"
                            ? "Kitchen Prep"
                            : step.id === "out_for_delivery"
                              ? "In Transit"
                              : "Completed"}
                      </span>
                    )}
                    <span className="text-slate-400 font-medium group-hover:text-slate-700 transition-colors">
                      Trigger ➔
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
