import React, { useState, useEffect, useRef } from "react";
import {
  SIMULATION_SCENARIOS,
  SimulationScenario,
  OrderStage,
  ORDER_STAGES,
  STAGES_CONFIG,
} from "../../data/orderSimulatorData";
import { OrderSimulationMap } from "./OrderSimulationMap";
import { OrderVectorStageAnimation } from "./OrderVectorStageAnimation";
import {
  OrderLifecycleStepper3D,
  WeatherCondition,
} from "./OrderLifecycleStepper3D";
import {
  Play,
  Pause,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  FastForward,
  MapPin,
  Store,
  Bike,
  Activity,
  Sun,
  CloudRain,
  CloudLightning,
  AlertTriangle,
} from "lucide-react";

export const OrderSimulator: React.FC = () => {
  const [selectedScenarioIndex, setSelectedScenarioIndex] = useState(0);
  const scenario: SimulationScenario =
    SIMULATION_SCENARIOS[selectedScenarioIndex];

  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const currentStage: OrderStage = ORDER_STAGES[currentStageIndex];

  const [isPlaying, setIsPlaying] = useState(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<1 | 2 | 4>(1);
  const [weather, setWeather] = useState<WeatherCondition>("clear");
  const [riderProgress, setRiderProgress] = useState(0);
  const [viewMode, setViewMode] = useState<"split" | "map" | "animation">(
    "split",
  );

  // Event stream log
  const [eventLogs, setEventLogs] = useState<
    Array<{ id: string; time: string; text: string; type: OrderStage }>
  >([
    {
      id: "log-1",
      time: "19:34:10",
      text: "Order #TOE-8924 authorized by customer via Toeato Diner App.",
      type: "order",
    },
  ]);

  // Route metrics and dynamic ETA calculation
  const totalDeliveryKm = (() => {
    let sum = 0;
    const pts = scenario.restaurantToCustomerWaypoints;
    for (let i = 0; i < pts.length - 1; i++) {
      const [lat1, lon1] = pts[i];
      const [lat2, lon2] = pts[i + 1];
      const R = 6371;
      const dLat = ((lat2 - lat1) * Math.PI) / 180;
      const dLon = ((lon2 - lon1) * Math.PI) / 180;
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
          Math.cos((lat2 * Math.PI) / 180) *
          Math.sin(dLon / 2) *
          Math.sin(dLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      sum += R * c;
    }
    return sum;
  })();

  const remainingDistanceKm =
    currentStage === "pick"
      ? Math.max(0.04, totalDeliveryKm * (1 - riderProgress))
      : currentStage === "deliver"
        ? 0
        : totalDeliveryKm;

  // Weather-adjusted speed: clear (22 km/h), rain (14 km/h), storm (11 km/h)
  const weatherSpeedMultiplier =
    weather === "rain" ? 0.65 : weather === "storm" ? 0.5 : 1.0;
  const effectiveSpeedKmH = Math.max(
    8,
    Math.round(22 * weatherSpeedMultiplier),
  );
  const weatherDelayMins = weather === "rain" ? 4 : weather === "storm" ? 8 : 0;

  // Dynamic real-time Estimated Arrival Time in minutes
  const etaMins =
    currentStage === "deliver"
      ? 0
      : currentStage === "pick"
        ? Math.max(1, Math.ceil((remainingDistanceKm / effectiveSpeedKmH) * 60))
        : currentStage === "accept"
          ? Math.ceil((totalDeliveryKm / effectiveSpeedKmH) * 60) +
            3 +
            weatherDelayMins
          : Math.ceil((totalDeliveryKm / effectiveSpeedKmH) * 60) +
            12 +
            weatherDelayMins;

  // Simulation timer loop
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  // Auto-run simulation ticker with weather speed modulation
  useEffect(() => {
    if (!isPlaying) return;

    const tick = (now: number) => {
      const delta = (now - lastTimeRef.current) / 1000;
      lastTimeRef.current = now;

      // Weather speed factor modulates simulation progress in real time
      const weatherFactor =
        weather === "rain" ? 0.65 : weather === "storm" ? 0.5 : 1.0;

      // When in transit stages ('accept' or 'pick'), smoothly advance riderProgress
      if (currentStage === "accept" || currentStage === "pick") {
        const stepRate = 0.22 * speedMultiplier * weatherFactor;
        setRiderProgress((prev) => {
          const next = prev + delta * stepRate;
          if (next >= 1) {
            // Advance to next stage automatically
            if (currentStageIndex < ORDER_STAGES.length - 1) {
              setCurrentStageIndex((idx) => idx + 1);
            } else {
              setIsPlaying(false);
            }
            return 0;
          }
          return next;
        });
      } else {
        // In static stages ('order', 'confirm'), linger for 2.8s then advance
        const lingerRate = 0.35 * speedMultiplier;
        setRiderProgress((prev) => {
          const next = prev + delta * lingerRate;
          if (next >= 1) {
            if (currentStageIndex < ORDER_STAGES.length - 1) {
              setCurrentStageIndex((idx) => idx + 1);
            } else {
              setIsPlaying(false);
            }
            return 0;
          }
          return next;
        });
      }

      animFrameRef.current = requestAnimationFrame(tick);
    };

    lastTimeRef.current = performance.now();
    animFrameRef.current = requestAnimationFrame(tick);

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, currentStage, currentStageIndex, speedMultiplier, weather]);

  // Append new log when stage changes
  useEffect(() => {
    const timestamp = new Date().toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    const messages: Record<OrderStage, string> = {
      order: `Order placed for ${scenario.items.length} items at ${scenario.restaurant.name}. Payload sent to cloud queue.`,
      confirm: `Kitchen acknowledged KOT ticket #491. Live chef cooking started at ${scenario.restaurant.coord.label}.`,
      accept: `Courier ${scenario.rider.name} (${scenario.rider.vehicle}) accepted dispatch task. GPS navigation active.`,
      pick: `Courier arrived at kitchen, collected sealed meal pack, departed toward ${scenario.customer.name}'s doorstep.`,
      deliver: `Courier arrived at doorstep (${scenario.customer.address}). Contactless handover verified!`,
    };

    setEventLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        time: timestamp,
        text: messages[currentStage],
        type: currentStage,
      },
      ...prev.slice(0, 7),
    ]);
  }, [currentStage, scenario]);

  const handleStepClick = (index: number) => {
    setCurrentStageIndex(index);
    setRiderProgress(0);
  };

  const handleNext = () => {
    if (currentStageIndex < ORDER_STAGES.length - 1) {
      setCurrentStageIndex((prev) => prev + 1);
      setRiderProgress(0);
    }
  };

  const handlePrev = () => {
    if (currentStageIndex > 0) {
      setCurrentStageIndex((prev) => prev - 1);
      setRiderProgress(0);
    }
  };

  const handleReset = () => {
    setCurrentStageIndex(0);
    setRiderProgress(0);
    setIsPlaying(true);
  };

  const currentConfig = STAGES_CONFIG[currentStage];

  return (
    <div className="w-full space-y-6" id="order-simulator-container">
      {/* Simulation Master Controller Card */}
      <div className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-7 shadow-sm">
        {/* Top Controls Row: Scenario Preset + View Mode + Play/Pause Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-slate-200/80">
          {/* Scenario Preset Selector */}
          <div className="space-y-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider font-mono">
              SIMULATION SCENARIO
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {SIMULATION_SCENARIOS.map((sc, idx) => (
                <button
                  key={sc.id}
                  onClick={() => {
                    setSelectedScenarioIndex(idx);
                    setCurrentStageIndex(0);
                    setRiderProgress(0);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedScenarioIndex === idx
                      ? "bg-slate-900 text-white shadow-sm ring-2 ring-slate-900/20"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200/80"
                  }`}
                >
                  {sc.title.split(":")[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Player Controls */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* View Mode Toggle */}
            <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200 text-xs font-semibold">
              <button
                onClick={() => setViewMode("split")}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  viewMode === "split"
                    ? "bg-white text-slate-900 shadow-xs font-bold"
                    : "text-slate-500"
                }`}
              >
                Split View
              </button>
              <button
                onClick={() => setViewMode("map")}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  viewMode === "map"
                    ? "bg-white text-slate-900 shadow-xs font-bold"
                    : "text-slate-500"
                }`}
              >
                Leaflet Map
              </button>
              <button
                onClick={() => setViewMode("animation")}
                className={`px-3 py-1 rounded-lg transition-colors ${
                  viewMode === "animation"
                    ? "bg-white text-slate-900 shadow-xs font-bold"
                    : "text-slate-500"
                }`}
              >
                3D Process
              </button>
            </div>

            {/* Play/Pause Button */}
            <button
              onClick={() => setIsPlaying((p) => !p)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white transition-all shadow-sm active:scale-95 ${
                isPlaying
                  ? "bg-amber-600 hover:bg-amber-700"
                  : "bg-[#fe3c5b] hover:bg-[#e84545]"
              }`}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-white" />
              ) : (
                <Play className="w-4 h-4 fill-white" />
              )}
              <span>{isPlaying ? "Pause" : "Auto Play"}</span>
            </button>

            {/* Step Controls */}
            <div className="flex items-center gap-1">
              <button
                onClick={handlePrev}
                disabled={currentStageIndex === 0}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 disabled:opacity-40 transition-colors"
                title="Previous Stage"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                disabled={currentStageIndex === ORDER_STAGES.length - 1}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 disabled:opacity-40 transition-colors"
                title="Next Stage"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={handleReset}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 transition-colors"
                title="Reset Simulation"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Speed Multiplier Button */}
            <button
              onClick={() => {
                setSpeedMultiplier((curr) =>
                  curr === 1 ? 2 : curr === 2 ? 4 : 1,
                );
              }}
              className="flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-xs font-mono font-bold transition-colors"
              title="Toggle Speed"
            >
              <FastForward className="w-3.5 h-3.5 text-slate-500" />
              <span>{speedMultiplier}x Speed</span>
            </button>

            {/* Simulation Weather Conditions Toggle */}
            <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200">
              <span className="text-[11px] font-bold text-slate-500 px-1.5 hidden sm:inline">
                Weather:
              </span>
              <button
                onClick={() => setWeather("clear")}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  weather === "clear"
                    ? "bg-white text-amber-600 shadow-xs font-bold ring-1 ring-amber-200"
                    : "text-slate-500 hover:text-slate-800"
                }`}
                title="Clear Weather (100% Speed)"
              >
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span>Clear</span>
              </button>
              <button
                onClick={() => setWeather("rain")}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  weather === "rain"
                    ? "bg-blue-600 text-white shadow-xs font-bold"
                    : "text-slate-500 hover:text-slate-800"
                }`}
                title="Rain Protocol (-35% Speed Penalty)"
              >
                <CloudRain className="w-3.5 h-3.5" />
                <span>Rain</span>
              </button>
              <button
                onClick={() => setWeather("storm")}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                  weather === "storm"
                    ? "bg-purple-700 text-white shadow-xs font-bold"
                    : "text-slate-500 hover:text-slate-800"
                }`}
                title="Storm Protocol (-50% Speed Penalty)"
              >
                <CloudLightning className="w-3.5 h-3.5" />
                <span>Storm</span>
              </button>
            </div>
          </div>
        </div>

        {/* Persistent 3D Interactive Order Lifecycle Progress Stepper */}
        <div className="pt-6">
          <OrderLifecycleStepper3D
            currentStage={currentStage}
            riderProgress={riderProgress}
            onSelectStage={handleStepClick}
            weather={weather}
            etaMins={etaMins}
            remainingKm={remainingDistanceKm}
          />
        </div>
      </div>

      {/* Weather Impact Advisory Alert Banner */}
      {weather !== "clear" && (
        <div className="w-full rounded-2xl p-4 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white border border-blue-500/50 shadow-xl flex flex-wrap items-center justify-between gap-3 animate-fadeIn">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                weather === "rain"
                  ? "bg-blue-600/30 border-blue-400 text-blue-300"
                  : "bg-purple-600/30 border-purple-400 text-purple-300"
              }`}
            >
              {weather === "rain" ? (
                <CloudRain className="w-5 h-5 animate-bounce" />
              ) : (
                <CloudLightning className="w-5 h-5 animate-pulse" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-sm text-white flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span>
                    Weather Advisory:{" "}
                    {weather === "rain"
                      ? "Monsoon Downpour Active"
                      : "Severe Thunderstorm Warning"}
                  </span>
                </span>
                <span className="text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30">
                  {weather === "rain"
                    ? "-35% Speed Penalty"
                    : "-50% Speed Penalty"}
                </span>
                <span className="text-[10px] font-mono font-bold bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded border border-rose-500/30">
                  +{weatherDelayMins}m ETA Impact
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {weather === "rain"
                  ? "Wet asphalt friction protocol engaged. Courier transit speed reduced to 14 km/h for rider safety. Map polyline and vector animation speeds adjusted."
                  : "Hazardous thunderstorm protocol. Transit speed reduced to 11 km/h with low visibility warnings across the active corridor."}
              </p>
            </div>
          </div>
          <button
            onClick={() => setWeather("clear")}
            className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-colors cursor-pointer flex items-center gap-1.5 shrink-0"
          >
            <Sun className="w-3.5 h-3.5 text-amber-300" />
            <span>Clear Sky (Reset)</span>
          </button>
        </div>
      )}

      {/* Main Interactive Stage Workspaces: Leaflet Map & 3D Vector Stage Animation */}
      <div
        className={`grid gap-6 ${
          viewMode === "split" ? "grid-cols-1 lg:grid-cols-12" : "grid-cols-1"
        }`}
      >
        {/* Leaflet Map Visualizer */}
        {(viewMode === "split" || viewMode === "map") && (
          <div className={viewMode === "split" ? "lg:col-span-7" : "w-full"}>
            <OrderSimulationMap
              scenario={scenario}
              stage={currentStage}
              riderProgress={riderProgress}
              weather={weather}
            />
          </div>
        )}

        {/* 3D / SVG Vector Process Animation Visualizer */}
        {(viewMode === "split" || viewMode === "animation") && (
          <div className={viewMode === "split" ? "lg:col-span-5" : "w-full"}>
            <OrderVectorStageAnimation
              stage={currentStage}
              scenario={scenario}
              riderProgress={riderProgress}
              weather={weather}
            />
          </div>
        )}
      </div>

      {/* Comprehensive Lower Telemetry & Order Payload Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Card 1: Restaurant Details */}
        <div className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 text-[11px] font-bold border border-amber-200">
                <Store className="w-3.5 h-3.5" />
                <span>Restaurant Location</span>
              </span>
              <span className="text-xs font-mono font-semibold text-amber-700">
                ★ {scenario.restaurant.rating}
              </span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm font-display">
              {scenario.restaurant.name}
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              {scenario.restaurant.address}
            </p>
            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              <span className="font-mono text-[11px] text-slate-400">
                {scenario.restaurant.coord.lat.toFixed(4)}°N,{" "}
                {scenario.restaurant.coord.lng.toFixed(4)}°E
              </span>
              <span className="font-medium text-slate-800">
                {scenario.restaurant.phone}
              </span>
            </div>
          </div>
        </div>

        {/* Card 2: Courier & Vehicle Details */}
        <div className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-blue-50 text-blue-800 text-[11px] font-bold border border-blue-200">
                <Bike className="w-3.5 h-3.5" />
                <span>Assigned Courier</span>
              </span>
              <span className="text-xs font-mono font-semibold text-blue-700">
                ★ {scenario.rider.rating}
              </span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm font-display">
              {scenario.rider.name}
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              {scenario.rider.vehicle}
            </p>
            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              <span className="font-mono text-[11px] bg-slate-100 px-2 py-0.5 rounded text-slate-700 font-semibold">
                {scenario.rider.plateNumber}
              </span>
              <span className="font-medium text-slate-800">
                {scenario.rider.phone}
              </span>
            </div>
          </div>
        </div>

        {/* Card 3: Customer & Destination */}
        <div className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-50 text-rose-800 text-[11px] font-bold border border-rose-200">
                <MapPin className="w-3.5 h-3.5" />
                <span>Customer Doorstep</span>
              </span>
              <span className="text-xs font-mono font-semibold text-rose-700">
                ID: #CUST-901
              </span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm font-display">
              {scenario.customer.name}
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              {scenario.customer.address}
            </p>
            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
              <span className="text-[11px] text-slate-500 truncate max-w-[170px]">
                Note: {scenario.customer.notes}
              </span>
              <span className="font-medium text-slate-800">
                {scenario.customer.phone}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Real-Time Event Audit Log Stream */}
      <div className="rounded-2xl bg-slate-900 text-white p-5 sm:p-6 shadow-sm border border-slate-800">
        <div className="flex items-center justify-between gap-4 mb-4 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            <h4 className="font-bold text-sm text-white font-display">
              Real-Time Order Lifecycle Event Stream
            </h4>
          </div>
          <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-800/80 px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>SOCKET LIVE</span>
          </span>
        </div>

        <div className="space-y-2 font-mono text-xs max-h-48 overflow-y-auto">
          {eventLogs.map((log) => (
            <div
              key={log.id}
              className="flex items-start gap-3 p-2 rounded-lg bg-slate-800/60 border border-slate-800"
            >
              <span className="text-slate-400 shrink-0 select-none">
                [{log.time}]
              </span>
              <span
                className={`uppercase font-bold text-[10px] px-1.5 py-0.5 rounded shrink-0 ${
                  log.type === "order"
                    ? "bg-rose-500/20 text-rose-300"
                    : log.type === "confirm"
                      ? "bg-amber-500/20 text-amber-300"
                      : log.type === "accept"
                        ? "bg-blue-500/20 text-blue-300"
                        : log.type === "pick"
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-green-500/20 text-green-300"
                }`}
              >
                {log.type}
              </span>
              <span className="text-slate-200 leading-relaxed">{log.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
