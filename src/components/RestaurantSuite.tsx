import React, { useState } from "react";
import { ChefHat, CheckCircle2, Bell } from "lucide-react";
import { SAMPLE_MENU } from "../data/mockData";

export const RestaurantSuite: React.FC = () => {
  const [orderConfirmed, setOrderConfirmed] = useState(true);
  const [prepTime, setPrepTime] = useState(20);
  const [itemAvailability, setItemAvailability] = useState<{
    [id: string]: boolean;
  }>({
    "item-1": true,
    "item-2": true,
    "item-3": false, // 86'd out of stock
  });
  const [activeTab, setActiveTab] = useState<
    "orders" | "menu" | "vouchers" | "payouts"
  >("orders");

  const toggleItem = (id: string) => {
    setItemAvailability((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      className="py-20 md:py-28 bg-white relative overflow-hidden"
      id="restaurant-platform"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-700 text-xs font-bold uppercase tracking-wider mb-3">
            <ChefHat className="w-3.5 h-3.5" />
            <span>Restaurant Partner Suite</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 font-display">
            Built for the speed and pressure of real commercial kitchens.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Equip your kitchen staff and cashiers with acoustic order alerts,
            86-item menu toggles, custom promotional vouchers, and transparent
            bank settlement statements.
          </p>

          {/* Tab buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8" role="tablist" aria-label="Restaurant Suite Modules">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "orders"}
              onClick={() => setActiveTab("orders")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "orders"
                  ? "bg-slate-900 text-white shadow-md"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
              id="restaurant-tab-orders"
            >
              1. Live Kitchen Order Display (KOT)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "menu"}
              onClick={() => setActiveTab("menu")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "menu"
                  ? "bg-slate-900 text-white shadow-md"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
              id="restaurant-tab-menu"
            >
              2. Menu Catalog & 86 Item Toggles
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "vouchers"}
              onClick={() => setActiveTab("vouchers")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "vouchers"
                  ? "bg-slate-900 text-white shadow-md"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
              id="restaurant-tab-vouchers"
            >
              3. Vouchers & Campaigns
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "payouts"}
              onClick={() => setActiveTab("payouts")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "payouts"
                  ? "bg-slate-900 text-white shadow-md"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
              id="restaurant-tab-payouts"
            >
              4. Direct Payouts & Settlement
            </button>
          </div>
        </div>

        {/* Realistic Kitchen Tablet Simulator with 3D Perspective */}
        <div className="perspective-1000 max-w-4xl mx-auto">
          <div className="rounded-3xl bg-[#1a1c2d] p-4 sm:p-6 shadow-[0_25px_60px_-15px_rgba(26,28,45,0.4)] border-4 border-[#383c5e] transform-style-3d transition-transform duration-500 hover:rotate-x-1">
            {/* Tablet Header Bar */}
            <div className="flex flex-wrap items-center justify-between pb-4 mb-4 border-b border-[#383c5e] gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 overflow-hidden rounded-xl bg-white shadow-md shadow-rose-600/30 ring-1 ring-rose-100 flex-shrink-0">
                  <img
                    src="/logo.png"
                    alt="Toeato Kitchen"
                    width="36"
                    height="36"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-extrabold text-white tracking-tight font-display">
                      Toeato Kitchen Terminal
                    </h3>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono">
                      KOT Live
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Branch: Himalayan Momo & Sekuwa • Ghantaghar, Birgunj
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Kitchen Online
                </span>
                <span className="text-xs font-mono text-slate-400">
                  Today: 34 Orders
                </span>
              </div>
            </div>

            {/* Tablet Screen Body */}
            <div className="bg-[#202237] rounded-2xl p-5 border border-[#383c5e] min-h-[360px]">
              {/* View 1: Kitchen Orders Display */}
              {activeTab === "orders" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase text-slate-400 font-bold tracking-wider">
                      Active Kitchen Ticket // Table & Delivery Queue
                    </span>
                    <span className="text-xs text-amber-400 font-bold flex items-center gap-1.5">
                      <Bell className="w-3.5 h-3.5 animate-bounce" />
                      Incoming Order #ORD-98124
                    </span>
                  </div>

                  <div className="p-4 rounded-xl bg-[#1a1c2d] border border-[#383c5e] space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-xs text-slate-400 font-mono">
                          Order #ORD-98124
                        </span>
                        <h4 className="text-base font-bold text-white mt-0.5">
                          Customer: Aarav Sharma (Birgunj-10)
                        </h4>
                      </div>
                      <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
                        Payment: Cash on Delivery (COD)
                      </span>
                    </div>

                    {/* Perforated KOT Receipt Shape */}
                    <div className="shape-kot-ticket p-4 rounded-xl bg-[#202237] border border-[#383c5e] space-y-2 text-xs">
                      <div className="flex justify-between text-slate-200">
                        <span className="font-semibold">
                          2x Steamed Buff Jhol Momo (10 pcs)
                        </span>
                        <span className="font-mono">रु 360</span>
                      </div>
                      <div className="flex justify-between text-slate-400 pl-4 text-[11px]">
                        <span>Note: Extra hot roasted tomato sesame jhol</span>
                      </div>
                      <div className="flex justify-between text-slate-200 pt-1 border-t border-[#383c5e]">
                        <span className="font-semibold">
                          1x Special Masala Milk Tea
                        </span>
                        <span className="font-mono">रु 60</span>
                      </div>
                    </div>

                    {/* Preparation Timer Dial */}
                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400">
                          Prep time dial:
                        </span>
                        {[15, 20, 25, 35].map((mins) => (
                          <button
                            key={mins}
                            onClick={() => setPrepTime(mins)}
                            className={`px-2.5 py-1 rounded text-xs font-bold transition-colors ${
                              prepTime === mins
                                ? "bg-amber-500 text-slate-950"
                                : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                            }`}
                          >
                            {mins}m
                          </button>
                        ))}
                      </div>

                      <button
                        onClick={() => setOrderConfirmed(!orderConfirmed)}
                        className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-md ${
                          orderConfirmed
                            ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-700/20"
                            : "bg-[#FE3C5B] text-white hover:bg-[#E84545] shadow-rose-600/30"
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {orderConfirmed
                            ? `Confirmed (${prepTime}m) • Rider Dispatched`
                            : "Confirm Kitchen Order"}
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* View 2: Menu Catalog & 86 Item Toggles */}
              {activeTab === "menu" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase text-slate-400 font-bold tracking-wider">
                      Instant Stock Control (86 Toggles)
                    </span>
                    <span className="text-xs text-slate-400">
                      Changes take effect across customer app immediately
                    </span>
                  </div>

                  <div className="space-y-2">
                    {SAMPLE_MENU.slice(0, 3).map((item) => {
                      const isAvailable = itemAvailability[item.id] !== false;
                      return (
                        <div
                          key={item.id}
                          className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? "bg-emerald-500" : "bg-rose-500"}`}
                            />
                            <div>
                              <p className="text-xs font-bold text-white">
                                {item.name}
                              </p>
                              <p className="text-[11px] text-slate-400">
                                Price: रु {item.price} • Category:{" "}
                                {item.category}
                              </p>
                            </div>
                          </div>

                          <button
                            onClick={() => toggleItem(item.id)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                              isAvailable
                                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                : "bg-rose-500/20 text-rose-400 border border-rose-500/30"
                            }`}
                          >
                            {isAvailable
                              ? "In Stock (Active)"
                              : "86’d (Sold Out)"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* View 3: Vouchers & Promotional Discounts */}
              {activeTab === "vouchers" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase text-slate-400 font-bold tracking-wider">
                      Active Customer Loyalty Vouchers
                    </span>
                    <span className="text-xs text-amber-400 font-bold">
                      + Create Custom Code
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded bg-[#fe3c5b]/20 text-[#ff6b7d] font-mono text-xs font-bold">
                          MOMO20
                        </span>
                        <span className="text-emerald-400 text-xs font-bold">
                          20% OFF
                        </span>
                      </div>
                      <p className="text-xs text-slate-300">
                        Valid on orders above रु 400
                      </p>
                      <p className="text-[10px] text-slate-500">
                        Redeemed 84 times this week
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono text-xs font-bold">
                          BIRGUNJ50
                        </span>
                        <span className="text-blue-400 text-xs font-bold">
                          Flat रु 50 OFF
                        </span>
                      </div>
                      <p className="text-xs text-slate-300">
                        Welcome voucher for first-time diners
                      </p>
                      <p className="text-[10px] text-slate-500">
                        Sponsored by Toeato Platform
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* View 4: Direct Settlements & Payouts */}
              {activeTab === "payouts" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase text-slate-400 font-bold tracking-wider">
                      Automated Merchant Bank Settlement
                    </span>
                    <span className="text-xs text-emerald-400 font-bold">
                      Status: All Reconciled
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-[11px] text-slate-400">
                        Today Gross Sales
                      </span>
                      <p className="text-lg font-bold text-white font-mono mt-1">
                        रु 24,850
                      </p>
                      <span className="text-[10px] text-emerald-400">
                        +18% vs yesterday
                      </span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-[11px] text-slate-400">
                        Net Bank Transfer
                      </span>
                      <p className="text-lg font-bold text-emerald-400 font-mono mt-1">
                        रु 22,365
                      </p>
                      <span className="text-[10px] text-slate-400">
                        Direct deposit scheduled
                      </span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                      <span className="text-[11px] text-slate-400">
                        Cash Reconciled (COD)
                      </span>
                      <p className="text-lg font-bold text-white font-mono mt-1">
                        रु 14,200
                      </p>
                      <span className="text-[10px] text-slate-400">
                        Collected by riders
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom helper footnote */}
            <div className="mt-4 pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span>
                  Available for <strong>Web & Android</strong> (Tablet KOT
                  Terminal & Cloud Portal)
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
