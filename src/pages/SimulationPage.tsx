import React from "react";
import { OrderSimulator } from "../components/simulator/OrderSimulator";
import { Radio, Bike, Store, MapPin } from "lucide-react";

export const SimulationPage: React.FC = () => {
  return (
    <main className="min-h-screen pt-24 pb-20 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#fe3c5b] text-xs font-bold uppercase tracking-wider font-mono">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>Interactive Platform Simulation</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-display">
            Order Lifecycle & GIS Dispatch Simulator
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Follow a real-world delivery order through every phase: from
            customer checkout to kitchen confirmation, rider dispatch, food
            pickup, and doorstep handover with live Leaflet coordinates and 3D
            vector animations.
          </p>

          {/* Quick Metrics Bar */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-700">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-xs">
              <Store className="w-4 h-4 text-amber-600" />
              <span>Verified Kitchen Coordinates</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-xs">
              <Bike className="w-4 h-4 text-blue-600" />
              <span>Real-Time Rider Kinematics</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-xs">
              <MapPin className="w-4 h-4 text-[#fe3c5b]" />
              <span>Doorstep Geofencing</span>
            </div>
          </div>
        </div>

        {/* The Interactive Simulator */}
        <OrderSimulator />
      </div>
    </main>
  );
};
