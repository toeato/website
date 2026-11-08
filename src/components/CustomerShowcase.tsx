import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Search,
  Star,
  Clock,
  Plus,
  ShoppingBag,
  CheckCircle2,
  MapPin,
  Heart,
  Apple,
  Smartphone,
  Globe,
} from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { SAMPLE_RESTAURANTS, SAMPLE_MENU, TOEATO_INFO } from "../data/mockData";

export const CustomerShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"discovery" | "menu" | "tracking">(
    "discovery",
  );
  const [selectedVegOnly, setSelectedVegOnly] = useState(false);
  const [cartCount, setCartCount] = useState(2);

  const filteredRestaurants = selectedVegOnly
    ? SAMPLE_RESTAURANTS.filter((r) => r.isVegFriendly)
    : SAMPLE_RESTAURANTS;

  return (
    <section
      className="py-20 md:py-28 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden"
      id="customer-experience"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fe3c5b]/10 text-[#fe3c5b] text-xs font-bold uppercase tracking-wider mb-3">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Consumer App Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 font-display">
            Fast, joyful food ordering built for everyday cravings.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Whether it's steaming hot morning momos in Birgunj, local sekuwa
            feasts in Kalaiya, or late-night biryani, Toeato provides verified
            hygiene scores, transparent pricing, and pinpoint GPS delivery
            telemetry.
          </p>

          {/* Interactive Feature Switcher Tabs */}
          <div className="flex items-center justify-center gap-2 mt-8" role="tablist" aria-label="Customer App Modules">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "discovery"}
              onClick={() => setActiveTab("discovery")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "discovery"
                  ? "bg-[#fe3c5b] text-white shadow-md shadow-[#fe3c5b]/25"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
              id="customer-tab-discovery"
            >
              1. Restaurant Discovery & Search
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "menu"}
              onClick={() => setActiveTab("menu")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "menu"
                  ? "bg-[#fe3c5b] text-white shadow-md shadow-[#fe3c5b]/25"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
              id="customer-tab-menu"
            >
              2. Interactive Menu & Cart
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "tracking"}
              onClick={() => setActiveTab("tracking")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === "tracking"
                  ? "bg-[#fe3c5b] text-white shadow-md shadow-[#fe3c5b]/25"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
              id="customer-tab-tracking"
            >
              3. Live Milestone Telemetry
            </button>
          </div>
        </div>

        {/* Interactive Showcase Mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Feature Highlights */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                <div className="flex items-center gap-3 mb-1.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xs">
                    VEG
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Veg & Dietary Transparency
                  </h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Strict green-dot and red-dot culinary classification across
                  all dishes so diners can order with total dietary confidence.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                <div className="flex items-center gap-3 mb-1.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">
                    COD
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Cash on Delivery & Vouchers
                  </h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Pay cash at your doorstep upon hot meal delivery, or apply
                  instant promotional discount voucher codes.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
                <div className="flex items-center gap-3 mb-1.5">
                  <div className="w-8 h-8 rounded-lg bg-[#fe3c5b]/10 text-[#fe3c5b] flex items-center justify-center font-bold text-xs">
                    GPS
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Minute-by-Minute Live Route
                  </h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Real-time rider scooter coordinates streamed directly to the
                  app without having to repeatedly call the delivery partner.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-3">
              <div className="flex-1">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <div className="flex items-center text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-white">4.5+</span>
                  <span className="text-[11px] text-slate-400 font-medium">
                    (500+ reviews)
                  </span>
                </div>
                <p className="text-xs font-bold text-slate-200">
                  Play & App Store rating of 4.5+ with 500+ reviews
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Available on Android, iOS & Web (app.toeato.com)
                </p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <MagneticButton
                  href={TOEATO_INFO.customerWeb}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-2 bg-gradient-to-r from-[#fe3c5b] to-rose-600 hover:from-[#e02847] hover:to-rose-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors"
                  strength={0.25}
                  id="customer-showcase-web-btn"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Web App</span>
                </MagneticButton>
                <MagneticButton
                  href={TOEATO_INFO.apps.userAndroid}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold border border-slate-700 shadow-md transition-colors"
                  strength={0.25}
                  id="customer-showcase-android-btn"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Google Play</span>
                </MagneticButton>
                <MagneticButton
                  href={TOEATO_INFO.apps.userIOS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-2 bg-slate-850 hover:bg-slate-700 text-white rounded-xl text-xs font-bold border border-slate-700 shadow-md transition-colors"
                  strength={0.25}
                  id="customer-showcase-ios-btn"
                >
                  <Apple className="w-3.5 h-3.5" />
                  <span>App Store</span>
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Right Column: Simulated Smartphone Interface with 3D perspective */}
          <div className="lg:col-span-7 flex justify-center perspective-1000">
            <div className="w-full max-w-sm rounded-[40px] bg-[#1a1c2d] p-3.5 shadow-[0_25px_60px_-15px_rgba(26,28,45,0.4)] border-4 border-[#383c5e] ring-1 ring-slate-900/50 transform-style-3d hover:rotate-y-3 transition-transform duration-500">
              {/* Phone Speaker & Camera Notch */}
              <div className="relative mx-auto w-32 h-4 bg-[#202237] rounded-b-xl flex items-center justify-center mb-2">
                <div className="w-10 h-1 bg-[#383c5e] rounded-full" />
                <div className="w-2 h-2 bg-[#383c5e] rounded-full ml-2" />
              </div>

              {/* Phone Inner Screen */}
              <div className="rounded-[28px] bg-white overflow-hidden text-[#35485d] min-h-[580px] flex flex-col justify-between border border-slate-100">
                {/* Phone Top Status Header */}
                <div className="bg-[#FE3C5B] text-white px-4 pt-3 pb-3">
                  <div className="flex items-center justify-between text-[11px] mb-2 font-medium">
                    <div className="flex items-center gap-1.5 font-semibold">
                      <div className="w-5 h-5 rounded-md bg-white p-0.5 shadow-sm overflow-hidden flex-shrink-0">
                        <img
                          src="/logo.png"
                          alt="Toeato"
                          width="20"
                          height="20"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        Birgunj-10, Nepal
                      </span>
                    </div>
                    <span className="font-mono text-[10px] bg-white/20 px-1.5 py-0.5 rounded">
                      12:35 PM
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      readOnly
                      value="Search momo, biryani, thali..."
                      aria-label="Search restaurants and cuisines"
                      className="w-full bg-white text-slate-700 text-xs px-8 py-2 rounded-xl focus:outline-none shadow-sm"
                    />
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  </div>
                </div>

                {/* Tab Screen Content */}
                <div className="p-4 flex-1 overflow-y-auto space-y-3">
                  {activeTab === "discovery" && (
                    <motion.div
                      key="discovery"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-3"
                    >
                      {/* Dietary toggle filter */}
                      <div className="flex items-center justify-between pb-1">
                        <span className="text-xs font-bold text-slate-800">
                          Featured Kitchens
                        </span>
                        <button
                          onClick={() => setSelectedVegOnly(!selectedVegOnly)}
                          aria-label="Filter pure vegetarian restaurants only"
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold transition-colors ${
                            selectedVegOnly
                              ? "bg-emerald-600 text-white"
                              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${selectedVegOnly ? "bg-white" : "bg-emerald-500"}`}
                          />
                          <span>Pure Veg Only</span>
                        </button>
                      </div>

                      {/* Restaurants List */}
                      {filteredRestaurants.slice(0, 3).map((restaurant) => (
                        <div
                          key={restaurant.id}
                          className="p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-all cursor-pointer group"
                          onClick={() => setActiveTab("menu")}
                        >
                          <div className="flex items-start gap-3">
                            <img
                              src={restaurant.image}
                              alt={restaurant.name}
                              width="64"
                              height="64"
                              loading="lazy"
                              decoding="async"
                              className="w-16 h-16 rounded-xl object-cover shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="text-xs font-bold text-slate-900 truncate group-hover:text-[#fe3c5b] transition-colors">
                                {restaurant.name}
                              </h4>
                              <p className="text-[10px] text-slate-500 truncate mt-0.5">
                                {restaurant.cuisine.join(" • ")}
                              </p>
                              <div className="flex items-center gap-3 mt-2 text-[10px] text-slate-600 font-medium">
                                <span className="flex items-center gap-0.5 text-amber-600 font-bold">
                                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                                  {restaurant.rating} ({restaurant.reviewsCount}
                                  )
                                </span>
                                <span className="flex items-center gap-0.5 text-slate-500">
                                  <Clock className="w-3 h-3" />
                                  {restaurant.deliveryTimeMin}-
                                  {restaurant.deliveryTimeMax}m
                                </span>
                                <span className="text-[#fe3c5b] font-semibold">
                                  Fee रु {restaurant.deliveryFee}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {activeTab === "menu" && (
                    <motion.div
                      key="menu"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-3"
                    >
                      <div className="flex items-center justify-between pb-1">
                        <div>
                          <h4 className="text-xs font-bold text-slate-900">
                            Himalayan Momo & Sekuwa
                          </h4>
                          <p className="text-[10px] text-emerald-600 font-semibold">
                            Open Now • Birgunj-10
                          </p>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 bg-amber-50 text-amber-800 rounded-md border border-amber-200">
                          ★ 4.8
                        </span>
                      </div>

                      {SAMPLE_MENU.slice(0, 3).map((item) => (
                        <div
                          key={item.id}
                          className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between"
                        >
                          <div className="space-y-0.5 pr-2">
                            <div className="flex items-center gap-1.5">
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 ${item.isVeg ? "bg-emerald-500" : "bg-rose-500"}`}
                              />
                              <p className="text-xs font-bold text-slate-800 line-clamp-1">
                                {item.name}
                              </p>
                            </div>
                            <p className="text-[10px] text-slate-500 line-clamp-1">
                              {item.description}
                            </p>
                            <p className="text-xs font-bold text-slate-900 mt-1">
                              रु {item.price}
                            </p>
                          </div>

                          <button
                            onClick={() => setCartCount(cartCount + 1)}
                            className="px-2.5 py-1.5 bg-[#fe3c5b] hover:bg-[#e02847] text-white rounded-lg text-xs font-bold shrink-0 flex items-center gap-1 shadow-sm"
                          >
                            <Plus className="w-3 h-3" />
                            <span>Add</span>
                          </button>
                        </div>
                      ))}

                      {/* Sticky mini checkout strip */}
                      <div className="p-3 rounded-xl bg-slate-900 text-white flex items-center justify-between mt-2">
                        <div>
                          <p className="text-[11px] font-bold">
                            {cartCount} items in cart
                          </p>
                          <p className="text-[10px] text-slate-400">
                            Total: रु 360 + COD
                          </p>
                        </div>
                        <button
                          onClick={() => setActiveTab("tracking")}
                          className="px-3 py-1.5 bg-[#fe3c5b] text-white rounded-lg text-xs font-bold"
                        >
                          Checkout →
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "tracking" && (
                    <motion.div
                      key="tracking"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-3"
                    >
                      {/* Live Map Preview Simulation */}
                      <div className="h-32 rounded-2xl bg-slate-100 border border-slate-200 relative overflow-hidden flex items-center justify-center">
                        <svg className="w-full h-full" viewBox="0 0 300 120">
                          {/* Map Roads */}
                          <path
                            d="M 20 60 Q 90 20 150 70 T 280 40"
                            fill="none"
                            stroke="#cbd5e1"
                            strokeWidth="6"
                          />
                          <path
                            d="M 20 60 Q 90 20 150 70 T 280 40"
                            fill="none"
                            stroke="#fe3c5b"
                            strokeWidth="3"
                            strokeDasharray="6 4"
                          />

                          {/* Kitchen Pin */}
                          <circle cx="20" cy="60" r="7" fill="#fe3c5b" />

                          {/* Rider Moving Pin */}
                          <circle cx="150" cy="70" r="8" fill="#1e293b" />
                          <circle
                            cx="150"
                            cy="70"
                            r="14"
                            fill="#fe3c5b"
                            opacity="0.2"
                            className="animate-ping"
                          />

                          {/* Customer Destination Pin */}
                          <circle cx="280" cy="40" r="7" fill="#10b981" />
                        </svg>

                        <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-white/90 text-[10px] font-bold text-slate-800 shadow-sm">
                          Live ETA: 7 mins away
                        </div>
                      </div>

                      {/* Order status milestones */}
                      <div className="space-y-2 pt-1">
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          <span>Rider Ramesh picked up your food</span>
                        </div>
                        <p className="text-[11px] text-slate-500 pl-6">
                          Insulated bag temperature checked. Heading towards
                          Ghantaghar Chowk.
                        </p>

                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs mt-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs text-slate-700">
                              RT
                            </div>
                            <div>
                              <p className="font-bold text-slate-800">
                                Ramesh Thapa
                              </p>
                              <p className="text-[10px] text-slate-500 font-mono">
                                Verified Rider • ★ 4.9
                              </p>
                            </div>
                          </div>
                          <span className="px-2 py-1 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                            Masked Call
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Phone Bottom Navigation Bar */}
                <div className="bg-white border-t border-slate-100 px-6 py-3 flex items-center justify-between text-slate-400">
                  <div className="text-center text-[#fe3c5b]">
                    <ShoppingBag className="w-4 h-4 mx-auto" />
                    <span className="text-[9px] font-bold">Food</span>
                  </div>
                  <div className="text-center">
                    <Search className="w-4 h-4 mx-auto" />
                    <span className="text-[9px]">Search</span>
                  </div>
                  <div className="text-center">
                    <Clock className="w-4 h-4 mx-auto" />
                    <span className="text-[9px]">Orders</span>
                  </div>
                  <div className="text-center">
                    <Heart className="w-4 h-4 mx-auto" />
                    <span className="text-[9px]">Saved</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
