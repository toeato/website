import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  OrderStage,
  SimulationScenario,
  STAGES_CONFIG,
} from "../../data/orderSimulatorData";
import { WeatherCondition } from "./OrderLifecycleStepper3D";
import {
  CheckCircle2,
  Clock,
  Flame,
  ShoppingBag,
  Bike,
  Sparkles,
  Award,
  Radio,
  Navigation,
  CloudRain,
} from "lucide-react";

interface OrderVectorStageAnimationProps {
  stage: OrderStage;
  scenario: SimulationScenario;
  riderProgress: number;
  weather?: WeatherCondition;
}

export const OrderVectorStageAnimation: React.FC<
  OrderVectorStageAnimationProps
> = ({ stage, scenario, riderProgress, weather = "clear" }) => {
  const config = STAGES_CONFIG[stage];

  // Weather-dependent animation timings and speeds
  const animationDuration =
    weather === "clear" ? 0.6 : weather === "rain" ? 1.05 : 1.45;
  const currentSpeedKmH =
    weather === "clear" ? 32 : weather === "rain" ? 18 : 12;
  const speedLabel =
    weather === "clear"
      ? "Express Pace (Dry)"
      : weather === "rain"
        ? "Caution (Wet Road)"
        : "Hazard (Severe Storm)";

  return (
    <div className="relative w-full rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-6 sm:p-8 text-white shadow-2xl border border-slate-700/80 overflow-hidden flex flex-col justify-between min-h-[460px] sm:min-h-[520px]">
      {/* Background Matrix Grid */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#38bdf8 1px, transparent 1px), linear-gradient(to right, #334155 1px, transparent 1px), linear-gradient(to bottom, #334155 1px, transparent 1px)",
          backgroundSize: "24px 24px, 48px 48px, 48px 48px",
        }}
      />

      {/* Top Header & Stage Title Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-slate-700/60 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-bold font-mono uppercase tracking-wider ${
                stage === "order"
                  ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                  : stage === "confirm"
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                    : stage === "accept"
                      ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                      : stage === "pick"
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        : "bg-green-500/20 text-green-300 border border-green-500/30"
              }`}
            >
              <Radio className="w-3 h-3 animate-pulse" />
              <span>
                Stage {config.stepNumber} of 5: {config.badge}
              </span>
            </span>
          </div>

          <h3 className="text-xl sm:text-2xl font-black font-display tracking-tight text-white flex items-center gap-3">
            <span>{config.label}</span>
            <span className="text-xs font-mono text-slate-400 bg-slate-800/80 px-2.5 py-0.5 rounded-md border border-slate-700">
              {stage === "order"
                ? "TRANSMITTING"
                : stage === "confirm"
                  ? "KITCHEN_PREP"
                  : stage === "accept"
                    ? "DISPATCH_LINKED"
                    : stage === "pick"
                      ? "LIVE_TRANSIT"
                      : "FULFILLED"}
            </span>
          </h3>
        </div>

        {/* Telemetry Counter Pill */}
        <div className="flex items-center gap-3 text-xs font-mono bg-slate-800/90 border border-slate-700 px-3.5 py-2 rounded-xl">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400">ORDER NUMBER</span>
            <span className="font-bold text-white">#TOE-8924</span>
          </div>
          <div className="w-px h-6 bg-slate-700"></div>
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-400">TOTAL BILL</span>
            <span className="font-bold text-emerald-400">
              NPR {scenario.orderTotal}
            </span>
          </div>
        </div>
      </div>

      {/* Main Animated 3D/Vector Stage Visualizer Canvas */}
      <div className="relative z-10 flex-1 flex items-center justify-center my-4 py-2 min-h-[250px]">
        <AnimatePresence mode="wait">
          {/* 1. STAGE: ORDER (Diner App & Cart Checkout) */}
          {stage === "order" && (
            <motion.div
              key="stage-order"
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full flex flex-col items-center justify-center text-center"
            >
              <div className="relative w-64 sm:w-72 h-56 flex items-center justify-center">
                {/* 3D Smartphone Container */}
                <div className="relative w-40 h-52 bg-slate-900 rounded-[28px] border-4 border-slate-700 shadow-2xl p-2.5 flex flex-col justify-between overflow-hidden">
                  {/* Phone Speaker Notch */}
                  <div className="w-12 h-2 bg-slate-800 rounded-full mx-auto mb-1"></div>

                  {/* App UI Simulation */}
                  <div className="bg-slate-950 rounded-xl p-2 flex-1 flex flex-col justify-between border border-slate-800">
                    <div className="flex items-center justify-between text-[9px] text-slate-400 border-b border-slate-800 pb-1">
                      <span className="font-bold text-[#fe3c5b]">
                        Toeato Diner
                      </span>
                      <span>Just now</span>
                    </div>

                    {/* Floating Item Pills */}
                    <div className="space-y-1 my-1">
                      <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="bg-slate-800/90 rounded-md p-1 flex items-center gap-1.5 text-[9px] text-slate-200"
                      >
                        <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                        <span className="truncate">
                          {scenario.items[0]?.name}
                        </span>
                      </motion.div>
                      <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.35 }}
                        className="bg-slate-800/90 rounded-md p-1 flex items-center gap-1.5 text-[9px] text-slate-200"
                      >
                        <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                        <span className="truncate">
                          {scenario.items[1]?.name}
                        </span>
                      </motion.div>
                    </div>

                    {/* Animated Checkout Bar */}
                    <motion.div
                      animate={{ scale: [1, 1.03, 1] }}
                      transition={{ repeat: Infinity, duration: 1.8 }}
                      className="w-full py-1 rounded-md bg-[#fe3c5b] text-white text-[10px] font-bold text-center shadow-lg"
                    >
                      Order Placed ✓
                    </motion.div>
                  </div>
                </div>

                {/* Floating 3D Vector Cart Items Orbiting */}
                <motion.div
                  animate={{ y: [-6, 6, -6], rotate: [-4, 4, -4] }}
                  transition={{
                    repeat: Infinity,
                    duration: 3,
                    ease: "easeInOut",
                  }}
                  className="absolute -left-6 top-6 p-3 rounded-2xl bg-gradient-to-br from-rose-500 to-rose-700 shadow-xl border border-rose-300/40 text-white"
                >
                  <ShoppingBag className="w-7 h-7" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white text-rose-700 text-[10px] font-bold flex items-center justify-center">
                    {scenario.items.length}
                  </span>
                </motion.div>

                {/* Radio Pulse Waves Outward */}
                <div className="absolute -right-4 bottom-8 flex flex-col items-center gap-1 bg-slate-800/90 border border-slate-700 px-3 py-2 rounded-xl shadow-lg">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-mono">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    <span>Cloud Sync</span>
                  </div>
                  <span className="text-[10px] text-slate-400">
                    Broadcasting KOT
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {/* 2. STAGE: CONFIRM (Kitchen KOT & Steam Wok) */}
          {stage === "confirm" && (
            <motion.div
              key="stage-confirm"
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full flex flex-col items-center justify-center text-center"
            >
              <div className="relative w-72 sm:w-80 h-56 flex items-center justify-center">
                {/* 3D Steaming Pot / Wok Vector */}
                <div className="relative flex flex-col items-center">
                  {/* Animated Rising Steam SVG Ripples */}
                  <div className="flex gap-2 mb-1">
                    <motion.div
                      animate={{ y: [-10, -25], opacity: [0.8, 0] }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.6,
                        ease: "easeOut",
                      }}
                      className="w-1.5 h-6 rounded-full bg-slate-400 blur-xs"
                    />
                    <motion.div
                      animate={{ y: [-10, -28], opacity: [0.9, 0] }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.8,
                        delay: 0.3,
                        ease: "easeOut",
                      }}
                      className="w-1.5 h-7 rounded-full bg-amber-300 blur-xs"
                    />
                    <motion.div
                      animate={{ y: [-10, -24], opacity: [0.8, 0] }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.5,
                        delay: 0.6,
                        ease: "easeOut",
                      }}
                      className="w-1.5 h-5 rounded-full bg-slate-400 blur-xs"
                    />
                  </div>

                  {/* Cooking Pan & Burner SVG */}
                  <div className="relative w-36 h-20 bg-gradient-to-b from-slate-700 to-slate-900 rounded-b-3xl border-2 border-slate-600 shadow-2xl flex items-center justify-center">
                    <div className="absolute -left-6 top-2 w-7 h-3 bg-slate-600 rounded-l-md border border-slate-500"></div>
                    <Flame className="w-8 h-8 text-amber-500 animate-pulse fill-amber-500/60" />
                  </div>

                  {/* Flame Burner Base */}
                  <div className="w-24 h-2 bg-gradient-to-r from-amber-500 via-rose-500 to-amber-500 rounded-full blur-xs mt-1"></div>
                </div>

                {/* Animated Printed KOT Receipt Slide Out */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="absolute right-0 top-3 bg-white text-slate-900 p-3 rounded-xl shadow-2xl border-2 border-amber-300 w-36 text-left font-mono text-[10px]"
                >
                  <div className="flex items-center justify-between border-b border-dashed border-slate-300 pb-1 mb-1 font-bold text-amber-800">
                    <span>KOT #491</span>
                    <span>19:35</span>
                  </div>
                  <div className="text-[9px] text-slate-600 truncate">
                    {scenario.items[0]?.name}
                  </div>
                  <div className="text-[9px] text-slate-600 truncate">
                    {scenario.items[1]?.name}
                  </div>
                  <div className="mt-1 pt-1 border-t border-slate-200 text-emerald-700 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Prep: 12m</span>
                  </div>
                </motion.div>

                {/* Chef Prep Clock */}
                <div className="absolute left-2 bottom-4 flex items-center gap-2 bg-slate-800/90 border border-slate-700 px-3 py-1.5 rounded-xl shadow-lg text-xs">
                  <Clock className="w-4 h-4 text-amber-400 animate-spin" />
                  <span className="font-semibold text-white">Live Cooking</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* 3. STAGE: ACCEPT (Rider Dispatch & Radar Matching) */}
          {stage === "accept" && (
            <motion.div
              key="stage-accept"
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full flex flex-col items-center justify-center text-center"
            >
              <div className="relative w-72 sm:w-80 h-56 flex items-center justify-center">
                {/* 3D Dispatch Radar Sweep Circle */}
                <div className="relative w-44 h-44 rounded-full border-2 border-blue-500/30 flex items-center justify-center bg-blue-950/40">
                  <div className="absolute inset-4 rounded-full border border-blue-500/20"></div>
                  <div className="absolute inset-10 rounded-full border border-blue-500/10"></div>

                  {/* Rotating Radar Scanner Line */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      repeat: Infinity,
                      duration: 4,
                      ease: "linear",
                    }}
                    className="absolute inset-0 origin-center flex items-center justify-center"
                  >
                    <div className="w-1/2 h-1/2 bg-gradient-to-tr from-transparent via-blue-500/20 to-blue-400/50 rounded-tl-full"></div>
                  </motion.div>

                  {/* Centered Dispatch Ping */}
                  <div className="relative z-10 w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg border-2 border-blue-300">
                    <Bike className="w-6 h-6" />
                  </div>
                </div>

                {/* Matched Courier Card Fly-In */}
                <motion.div
                  initial={{ x: 30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="absolute -right-2 top-4 bg-slate-800/95 border border-blue-400/80 p-3 rounded-2xl shadow-xl w-44 text-left"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-7 h-7 rounded-full bg-blue-500/30 text-blue-300 flex items-center justify-center font-bold text-xs">
                      BT
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white leading-tight">
                        {scenario.rider.name}
                      </div>
                      <div className="text-[10px] text-blue-400">
                        ★ {scenario.rider.rating} Rating
                      </div>
                    </div>
                  </div>
                  <div className="bg-blue-600/30 rounded-lg p-1.5 text-[10px] font-mono text-blue-200 border border-blue-500/30">
                    <div>Vehicle: {scenario.rider.plateNumber}</div>
                    <div className="font-bold text-emerald-400 mt-0.5">
                      Status: Order Accepted ✓
                    </div>
                  </div>
                </motion.div>

                {/* Telemetry Indicator */}
                <div className="absolute -left-2 bottom-3 flex items-center gap-2 bg-slate-800/90 border border-slate-700 px-3 py-1.5 rounded-xl shadow-lg text-xs font-mono">
                  <Navigation className="w-3.5 h-3.5 text-blue-400" />
                  <span className="text-slate-300">GPS Ping: Active</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* 4. STAGE: PICK (Scooter in Transit with Dynamic Wheels) */}
          {stage === "pick" && (
            <motion.div
              key="stage-pick"
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full flex flex-col items-center justify-center text-center"
            >
              <div className="relative w-80 h-56 flex flex-col items-center justify-center">
                {/* 3D Delivery Scooter Vector with Rotating Wheels & Motion Blur */}
                <div className="relative flex flex-col items-center">
                  <motion.div
                    animate={{ y: [-2, 2, -2] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.6,
                      ease: "easeInOut",
                    }}
                    className="relative"
                  >
                    {/* Scooter Chassis & Thermal Box SVG */}
                    <svg
                      className="w-48 h-28 text-white filter drop-shadow-xl"
                      viewBox="0 0 160 90"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* Thermal Backpack with Toeato Branding */}
                      <rect
                        x="25"
                        y="15"
                        width="28"
                        height="32"
                        rx="4"
                        fill="#fe3c5b"
                        stroke="#ffffff"
                        strokeWidth="2"
                      />
                      <path
                        d="M30 22h18m-18 6h18m-18 6h12"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />

                      {/* Scooter Body */}
                      <path
                        d="M48 45 L75 45 L95 28 L112 30 L115 42 L130 55 L135 68 L115 68 L105 60 L65 60 L45 68 L30 68 Z"
                        fill="#0284c7"
                        stroke="#ffffff"
                        strokeWidth="2"
                      />

                      {/* Headlight Beam */}
                      <polygon
                        points="120,40 160,30 160,55 120,46"
                        fill="url(#headlightGradient)"
                        opacity="0.6"
                      />
                      <defs>
                        <linearGradient
                          id="headlightGradient"
                          x1="0"
                          y1="0"
                          x2="1"
                          y2="0"
                        >
                          <stop
                            offset="0%"
                            stopColor="#38bdf8"
                            stopOpacity="0.8"
                          />
                          <stop
                            offset="100%"
                            stopColor="#38bdf8"
                            stopOpacity="0"
                          />
                        </linearGradient>
                      </defs>

                      {/* Rider Silhouette */}
                      <circle
                        cx="82"
                        cy="18"
                        r="8"
                        fill="#e2e8f0"
                        stroke="#0f172a"
                        strokeWidth="2"
                      />
                      <path d="M74 26 L90 26 L88 45 L70 45 Z" fill="#334155" />

                      {/* Left Wheel */}
                      <motion.g
                        className="origin-[38px_68px]"
                        animate={{ rotate: 360 }}
                        transition={{
                          repeat: Infinity,
                          duration: animationDuration,
                          ease: "linear",
                        }}
                      >
                        <circle
                          cx="38"
                          cy="68"
                          r="14"
                          fill="#0f172a"
                          stroke="#94a3b8"
                          strokeWidth="3"
                        />
                        <line
                          x1="38"
                          y1="54"
                          x2="38"
                          y2="82"
                          stroke="#64748b"
                          strokeWidth="1.5"
                        />
                        <line
                          x1="24"
                          y1="68"
                          x2="52"
                          y2="68"
                          stroke="#64748b"
                          strokeWidth="1.5"
                        />
                        <circle cx="38" cy="68" r="4" fill="#e2e8f0" />
                      </motion.g>

                      {/* Right Wheel */}
                      <motion.g
                        className="origin-[125px_68px]"
                        animate={{ rotate: 360 }}
                        transition={{
                          repeat: Infinity,
                          duration: animationDuration,
                          ease: "linear",
                        }}
                      >
                        <circle
                          cx="125"
                          cy="68"
                          r="14"
                          fill="#0f172a"
                          stroke="#94a3b8"
                          strokeWidth="3"
                        />
                        <line
                          x1="125"
                          y1="54"
                          x2="125"
                          y2="82"
                          stroke="#64748b"
                          strokeWidth="1.5"
                        />
                        <line
                          x1="111"
                          y1="68"
                          x2="139"
                          y2="68"
                          stroke="#64748b"
                          strokeWidth="1.5"
                        />
                        <circle cx="125" cy="68" r="4" fill="#e2e8f0" />
                      </motion.g>
                    </svg>

                    {/* Weather Rain Overlay on Stage if active */}
                    {weather !== "clear" && (
                      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
                        {Array.from({ length: 8 }).map((_, i) => (
                          <motion.div
                            key={i}
                            className="absolute w-0.5 h-6 bg-blue-300/60 rounded-full"
                            style={{
                              left: `${15 + i * 11}%`,
                              top: "-20px",
                            }}
                            animate={{
                              y: [0, 160],
                              x: [-4, 8],
                              opacity: [0.8, 0],
                            }}
                            transition={{
                              repeat: Infinity,
                              duration: weather === "storm" ? 0.35 : 0.55,
                              delay: (i * 0.08) % 0.4,
                              ease: "linear",
                            }}
                          />
                        ))}
                      </div>
                    )}

                    {/* Heat/Steam Vent from Bag */}
                    <motion.div
                      animate={{ y: [-4, -14], opacity: [0.8, 0] }}
                      transition={{ repeat: Infinity, duration: 1.2 }}
                      className="absolute left-8 top-1 flex items-center gap-1 text-[9px] font-mono text-rose-300 bg-rose-950/80 px-1.5 py-0.5 rounded border border-rose-500/40"
                    >
                      <Flame className="w-2.5 h-2.5 text-amber-400" />
                      <span>68°C Sealed</span>
                    </motion.div>
                  </motion.div>

                  {/* Animated Road Dash Lines Under Scooter */}
                  <div className="w-64 h-1.5 bg-slate-800 rounded-full overflow-hidden relative mt-1">
                    <motion.div
                      animate={{ x: [0, -48] }}
                      transition={{
                        repeat: Infinity,
                        duration: animationDuration,
                        ease: "linear",
                      }}
                      className="w-[300%] h-full flex gap-3"
                    >
                      {Array.from({ length: 15 }).map((_, i) => (
                        <div
                          key={i}
                          className="w-8 h-full bg-emerald-400/80 rounded-full shrink-0"
                        ></div>
                      ))}
                    </motion.div>
                  </div>
                </div>

                {/* Dynamic Speedometer & Progress Bar */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 bg-slate-800/90 border border-slate-700 px-4 py-2 rounded-2xl text-xs">
                  <div className="flex items-center gap-2">
                    <div
                      className={`flex items-center gap-1.5 font-mono font-bold ${
                        weather === "clear"
                          ? "text-emerald-400"
                          : weather === "rain"
                            ? "text-amber-400"
                            : "text-purple-400"
                      }`}
                    >
                      <span>{currentSpeedKmH} km/h</span>
                      <span className="text-[10px] text-slate-400 font-normal">
                        ({speedLabel})
                      </span>
                    </div>
                    {weather !== "clear" && (
                      <span className="px-1.5 py-0.5 rounded bg-blue-900/60 text-blue-300 text-[10px] flex items-center gap-1 border border-blue-700/50">
                        <CloudRain className="w-2.5 h-2.5" />
                        <span>Rain Governed</span>
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-300">
                    Route Progress:{" "}
                    <strong className="text-white font-mono">
                      {Math.round(riderProgress * 100)}%
                    </strong>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* 5. STAGE: DELIVER (Customer Doorstep & Handover) */}
          {stage === "deliver" && (
            <motion.div
              key="stage-deliver"
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full flex flex-col items-center justify-center text-center"
            >
              <div className="relative w-80 h-56 flex items-center justify-center">
                {/* 3D Doorway House Vector */}
                <div className="relative w-48 h-44 bg-gradient-to-b from-slate-800 to-slate-900 rounded-t-3xl border-2 border-emerald-400/80 shadow-2xl p-4 flex flex-col items-center justify-end overflow-hidden">
                  {/* Porch Warm Glow */}
                  <div className="absolute top-2 w-12 h-3 bg-amber-300 rounded-full blur-xs"></div>

                  {/* House Roof Accent */}
                  <div className="absolute top-0 inset-x-0 h-2 bg-emerald-500"></div>

                  {/* Delivered Meal Pack on Table */}
                  <motion.div
                    initial={{ y: 20, scale: 0.8 }}
                    animate={{ y: 0, scale: 1 }}
                    transition={{ type: "spring", damping: 12 }}
                    className="relative z-10 bg-white text-slate-900 px-4 py-3 rounded-2xl shadow-xl border-2 border-emerald-500 flex flex-col items-center"
                  >
                    <CheckCircle2 className="w-8 h-8 text-emerald-600 mb-1" />
                    <span className="text-xs font-black font-display text-slate-900">
                      Handover Complete!
                    </span>
                    <span className="text-[10px] font-mono text-emerald-700">
                      Hot & Fresh • Doorstep
                    </span>
                  </motion.div>
                </div>

                {/* Floating 5-Star Rating Vector */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring" }}
                  className="absolute -right-2 top-3 bg-slate-800 border border-amber-400/80 px-3 py-2 rounded-2xl shadow-xl text-center"
                >
                  <div className="flex items-center gap-1 text-amber-400 mb-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Sparkles
                        key={i}
                        className="w-3.5 h-3.5 fill-amber-400"
                      />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-white">
                    5.0 Star Rating
                  </span>
                </motion.div>

                {/* Delivery Time Badge */}
                <div className="absolute -left-2 bottom-3 flex items-center gap-1.5 bg-emerald-950/90 border border-emerald-500/80 px-3 py-1.5 rounded-xl shadow-lg text-xs text-emerald-200">
                  <Award className="w-4 h-4 text-emerald-400" />
                  <span>SLA Met: 18.2 mins</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Live System Telemetry Strip */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 pt-4 border-t border-slate-700/60 text-xs">
        <div className="bg-slate-800/80 rounded-xl p-2.5 border border-slate-700/70">
          <div className="text-[10px] text-slate-400 font-mono">DINER VIEW</div>
          <div className="font-semibold text-slate-200 truncate mt-0.5">
            {config.dinerView}
          </div>
        </div>

        <div className="bg-slate-800/80 rounded-xl p-2.5 border border-slate-700/70">
          <div className="text-[10px] text-slate-400 font-mono">
            KITCHEN TERMINAL
          </div>
          <div className="font-semibold text-slate-200 truncate mt-0.5">
            {config.kitchenView}
          </div>
        </div>

        <div className="bg-slate-800/80 rounded-xl p-2.5 border border-slate-700/70">
          <div className="text-[10px] text-slate-400 font-mono">
            COURIER DISPATCH
          </div>
          <div className="font-semibold text-slate-200 truncate mt-0.5">
            {config.riderView}
          </div>
        </div>
      </div>
    </div>
  );
};
