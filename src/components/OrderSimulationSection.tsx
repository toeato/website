import React from 'react';
import { OrderSimulator } from './simulator/OrderSimulator';
import { MapPin, Navigation, Radio, Sparkles } from 'lucide-react';

export const OrderSimulationSection: React.FC = () => {
  return (
    <section id="order-simulator" className="py-16 sm:py-24 bg-slate-50/80 border-b border-slate-200/90 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-[#fe3c5b] text-xs font-bold uppercase tracking-wider mb-3 font-mono">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>Interactive Order Lifecycle Simulation</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight font-display">
            From checkout to doorstep. <br className="hidden sm:inline" />
            <span className="text-[#fe3c5b]">Simulated in real time.</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Experience how the Toeato ecosystem synchronizes diner orders, kitchen KOT ticketing,
            and rider GPS navigation with interactive Leaflet GIS tracking and 3D vector animations.
          </p>
        </div>

        {/* Master Simulator */}
        <OrderSimulator />
      </div>
    </section>
  );
};
