import React, { useState, useEffect } from "react";
import {
  Bike,
  Navigation,
  ArrowRight,
  TrendingUp,
  Award,
  PhoneCall,
} from "lucide-react";
import { MagneticButton } from "./MagneticButton";

export const DeliveryExperience: React.FC = () => {
  const [activeStep, setActiveStep] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev % 3) + 1);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="py-20 md:py-28 bg-slate-900 text-white relative overflow-hidden"
      id="delivery-partner"
    >
      {/* Background glow subtle effect */}
      <div className="absolute top-10 right-1/4 w-96 h-96 bg-emerald-500/10 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#fe3c5b]/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-500/20">
            <Bike className="w-3.5 h-3.5" />
            <span>Delivery Fleet & Logistics</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-display">
            Empowering delivery riders with smart routing and guaranteed
            payouts.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed font-normal">
            We built our delivery partner ecosystem around transparent
            compensation, intelligent dispatch to eliminate long kitchen waits,
            and direct monthly salary payments.
          </p>
        </div>

        {/* Interactive Delivery Logistics Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Simulated Rider App Screen with 3D Perspective */}
          <div className="lg:col-span-6 flex justify-center perspective-1000">
            <div className="w-full max-w-md rounded-3xl bg-[#1a1c2d] p-5 shadow-[0_25px_60px_-15px_rgba(26,28,45,0.4)] border-4 border-[#383c5e] transform-style-3d hover:rotate-y-2 transition-transform duration-500">
              {/* Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#383c5e]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
                    <Bike className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-white">
                      Rider: Ramesh Thapa
                    </p>
                    <p className="text-[10px] text-slate-400 font-mono">
                      ID: RDR-042 • Birgunj Central Fleet
                    </p>
                  </div>
                </div>

                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  On Duty
                </span>
              </div>

              {/* Live Dispatch Order Card */}
              <div className="p-4 rounded-2xl bg-[#202237] border border-[#383c5e] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider">
                    New Assigned Delivery
                  </span>
                  <span className="text-xs font-bold text-emerald-400 font-mono">
                    Payout: रु 65
                  </span>
                </div>

                {/* Pickup & Dropoff Nodes */}
                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-2.5">
                    <div className="w-4 h-4 rounded-full bg-[#fe3c5b]/20 text-[#ff6b7d] flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                      P
                    </div>
                    <div>
                      <p className="font-bold text-slate-200">
                        Himalayan Momo & Sekuwa Hub
                      </p>
                      <p className="text-[10px] text-slate-400">
                        Adarshanagar Chowk (0.8 km)
                      </p>
                    </div>
                  </div>

                  <div className="pl-2 border-l border-dashed border-slate-700 ml-2 h-4" />

                  <div className="flex items-start gap-2.5">
                    <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                      D
                    </div>
                    <div>
                      <p className="font-bold text-slate-200">
                        Customer: Aarav Sharma
                      </p>
                      <p className="text-[10px] text-slate-400">
                        Main Road, Ward 10, Birgunj (2.1 km)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Simulated Map Route Graphic */}
                <div className="h-28 rounded-xl bg-slate-950 border border-slate-800 relative overflow-hidden flex items-center justify-center">
                  <svg className="w-full h-full" viewBox="0 0 320 100">
                    <path
                      d="M 30 50 C 90 20, 160 80, 290 50"
                      fill="none"
                      stroke="#334155"
                      strokeWidth="5"
                    />
                    <path
                      d="M 30 50 C 90 20, 160 80, 290 50"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="3"
                      strokeDasharray="5 5"
                    />
                    {/* Pickup marker */}
                    <circle cx="30" cy="50" r="6" fill="#fe3c5b" />
                    {/* Rider Scooter marker */}
                    <circle cx="160" cy="62" r="8" fill="#10b981" />
                    {/* Customer marker */}
                    <circle cx="290" cy="50" r="6" fill="#3b82f6" />
                  </svg>
                  <div className="absolute bottom-2 left-3 px-2 py-0.5 rounded bg-slate-900/90 text-[10px] text-slate-300 font-mono border border-slate-800">
                    Distance: 2.9 km • ETA: 11 mins
                  </div>
                </div>

                {/* Delivery Action Bar */}
                <div className="flex items-center gap-2 pt-1">
                  <button className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors">
                    Slide to Confirm Pickup
                  </button>
                  <button
                    className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors"
                    aria-label="Call customer for delivery coordination"
                  >
                    <PhoneCall className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Rider Daily Earnings Summary */}
              <div className="mt-4 pt-3 border-t border-slate-800 grid grid-cols-3 gap-2 text-center">
                <div className="p-2 rounded-xl bg-slate-900">
                  <span className="text-[10px] text-slate-400">Trips Done</span>
                  <p className="text-sm font-bold text-white font-mono mt-0.5">
                    14
                  </p>
                </div>
                <div className="p-2 rounded-xl bg-slate-900">
                  <span className="text-[10px] text-slate-400">
                    Today Payout
                  </span>
                  <p className="text-sm font-bold text-emerald-400 font-mono mt-0.5">
                    रु 1,280
                  </p>
                </div>
                <div className="p-2 rounded-xl bg-slate-900">
                  <span className="text-[10px] text-slate-400">
                    Safety Score
                  </span>
                  <p className="text-sm font-bold text-amber-400 font-mono mt-0.5">
                    ★ 4.9
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Key Logistics Features */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/60">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-white">
                    SalaryPayments & Transparent Compensation
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Every kilometer and delivery is systematically recorded in
                  Toeato's{" "}
                  <code className="text-emerald-400 font-mono text-xs">
                    SalaryPaymentsPage
                  </code>{" "}
                  module, providing riders with verifiable pay slips and
                  automated monthly bank credits.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/60">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                    <Navigation className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-white">
                    Smart Traffic & Route Optimization
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Algorithms calculate shortest traversal times across local
                  lanes and highway crossings in Birgunj and Madhesh Province,
                  minimizing fuel expenditure for riders.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/60">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
                    <Award className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-white">
                    Peak-Rush Delivery Incentives
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Surge incentives during monsoon showers, festival periods
                  (Dashain, Tihar, Chhath), and evening dinner rushes to
                  maximize partner earnings.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
              <MagneticButton
                href="/contact?role=delivery"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#fe3c5b] hover:bg-[#e02847] text-white rounded-xl text-xs font-bold shadow-md shadow-[#fe3c5b]/20 transition-colors"
                strength={0.25}
              >
                <span>Apply as Delivery Partner</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </MagneticButton>
              <span className="text-xs text-slate-400">
                Rider App (Android) • Flexible shifts • Bike or scooter welcome
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
