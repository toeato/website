import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  Smartphone,
  Apple,
  Globe,
} from "lucide-react";
import { TOEATO_INFO } from "../data/mockData";
import { NAV_ITEMS } from "../config/navigations";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [appsOpen, setAppsOpen] = useState(false);
  const appsDropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setAppsOpen(false);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        appsDropdownRef.current &&
        !appsDropdownRef.current.contains(event.target as Node)
      ) {
        setAppsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-3"
          : "bg-transparent py-5"
      }`}
      id="main-navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
            id="navbar-brand-logo"
          >
            <div className="w-8 h-8 overflow-hidden rounded-lg bg-white ring-1 ring-slate-200 flex-shrink-0">
              <img
                src="/logo.png"
                alt="Toeato"
                width="32"
                height="32"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base tracking-tight text-slate-900 font-display leading-none">
                Toeato
              </span>
              <span className="text-[10px] text-slate-500 font-medium tracking-tight mt-0.5">
                TO EAT, ORDER US
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <Link
              to="/product"
              className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                location.pathname === "/product"
                  ? "text-[#fe3c5b] bg-[#fe3c5b]/5"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
              }`}
            >
              Product
            </Link>

            <Link
              to="/about"
              className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                location.pathname === "/about"
                  ? "text-[#fe3c5b] bg-[#fe3c5b]/5"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
              }`}
            >
              About
            </Link>

            <Link
              to="/contact"
              className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                location.pathname === "/contact"
                  ? "text-[#fe3c5b] bg-[#fe3c5b]/5"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
              }`}
            >
              Contact
            </Link>

            <Link
              to="/register"
              className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                location.pathname === "/register"
                  ? "text-[#fe3c5b] bg-[#fe3c5b]/5"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
              }`}
              id="nav-partner-register-link"
            >
              Partner Register
            </Link>
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-2 xl:gap-3">
            {/* Customer App Popover Dropdown */}
            <div className="relative" ref={appsDropdownRef}>
              <button
                onClick={() => setAppsOpen(!appsOpen)}
                aria-label="Toggle Toeato customer app menu"
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  appsOpen
                    ? "bg-slate-800 text-white"
                    : "bg-slate-900 hover:bg-slate-800 text-white"
                }`}
                id="nav-get-app-btn"
                aria-expanded={appsOpen}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Get Customer App</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${appsOpen ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {appsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full right-0 w-[340px] mt-2 p-4 bg-white rounded-xl shadow-lg border border-slate-200 z-50 text-slate-900"
                  >
                    {/* Popover Header */}
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 overflow-hidden rounded-lg bg-white shadow-xs ring-1 ring-rose-100 shrink-0">
                          <img
                            src="/logo.png"
                            alt="Toeato"
                            width="28"
                            height="28"
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900 font-display">
                            Toeato Customer App
                          </p>
                          <p className="text-[10px] text-slate-500">
                            Android, iOS &amp; Web
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">
                        4.5+ ★
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      <div className="p-2.5 rounded-xl bg-rose-50/70 border border-rose-100 text-[11px] text-slate-600 leading-snug">
                        Order food online across 2 cities on mobile or directly
                        on the web at{" "}
                        <strong className="text-slate-800">
                          app.toeato.com
                        </strong>{" "}
                        with Cash on Delivery and digital wallets.
                      </div>

                      <a
                        href={TOEATO_INFO.customerWeb}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between px-3 py-2 bg-[#fe3c5b] hover:bg-[#e02847] text-white rounded-xl font-bold text-[11px] shadow-sm transition-all"
                      >
                        <div className="flex items-center gap-1.5">
                          <Globe className="w-3.5 h-3.5" />
                          <span>Order on Web (app.toeato.com)</span>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
                      </a>

                      <div className="grid grid-cols-2 gap-2 pt-0.5">
                        <a
                          href={TOEATO_INFO.apps.userAndroid}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-[11px] shadow-sm transition-all"
                        >
                          <Smartphone className="w-3.5 h-3.5" />
                          <span>Google Play</span>
                        </a>
                        <a
                          href={TOEATO_INFO.apps.userIOS}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold text-[11px] shadow-sm transition-all"
                        >
                          <Apple className="w-3.5 h-3.5" />
                          <span>App Store</span>
                        </a>
                      </div>
                    </div>

                    <div className="pt-2.5 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
                      <a
                        href="/#applications"
                        onClick={() => setAppsOpen(false)}
                        className="text-[#FE3C5B] hover:underline font-semibold inline-flex items-center gap-1"
                      >
                        <span>View customer app details</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                      <span className="text-slate-400">500+ Reviews</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            id="mobile-menu-toggle-btn"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-200 shadow-xl overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 pt-4 pb-6 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-800 bg-slate-50 hover:bg-slate-100"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-2">
                {/* Inline Toeato Customer App inside mobile menu drawer */}
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#35485d] flex items-center gap-1.5">
                      <Smartphone className="w-3.5 h-3.5 text-[#FE3C5B]" />
                      Toeato Customer App
                    </span>
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">
                      4.5+ ★
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-600">
                    Order on{" "}
                    <strong>Android, iOS &amp; Web (app.toeato.com)</strong> •
                    Rated <strong>4.5+ ★ (500+ reviews)</strong>.
                  </p>
                  <a
                    href={TOEATO_INFO.customerWeb}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2.5 bg-[#FE3C5B] hover:bg-[#e02847] text-white rounded-xl text-xs font-bold shadow-xs"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Order on Web (app.toeato.com)</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={TOEATO_INFO.apps.userAndroid}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold shadow-xs"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      <span>Google Play</span>
                    </a>
                    <a
                      href={TOEATO_INFO.apps.userIOS}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 py-2.5 bg-slate-800 text-white rounded-xl text-xs font-bold shadow-xs"
                    >
                      <Apple className="w-3.5 h-3.5" />
                      <span>App Store</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
