import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu,
  X,
  ArrowUpRight,
  ExternalLink,
  Store,
  Bike,
  Users,
  ChevronDown,
  LayoutDashboard,
  Smartphone,
  Apple,
  ShieldCheck,
  CheckCircle2,
  Globe
} from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { TOEATO_INFO } from '../data/mockData';

interface NavbarProps {
  onOpenAppModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAppModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [appsOpen, setAppsOpen] = useState(false);
  const [activeAppRole, setActiveAppRole] = useState<'customer' | 'restaurant' | 'delivery'>('customer');
  const appsDropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSolutionsOpen(false);
    setAppsOpen(false);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (appsDropdownRef.current && !appsDropdownRef.current.contains(event.target as Node)) {
        setAppsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { label: 'Product', to: '/product' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  const solutionItems = [
    {
      title: 'For Restaurants',
      desc: 'Digital menus, live kitchen queues, and promo vouchers.',
      icon: Store,
      to: '/solutions#restaurants',
    },
    {
      title: 'For Delivery Partners',
      desc: 'Smart routing, transparent fees, and salary payouts.',
      icon: Bike,
      to: '/solutions#delivery',
    },
    {
      title: 'For Food Lovers',
      desc: 'Local discoveries, veg/non-veg filters, and live tracking.',
      icon: Users,
      to: '/solutions#customers',
    },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-3'
          : 'bg-transparent py-5'
      }`}
      id="main-navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo matching dashboard.toeato.com */}
          <Link to="/" className="flex items-center gap-3 group" id="navbar-brand-logo">
            <div className="w-9 h-9 overflow-hidden rounded-xl bg-white shadow-md shadow-rose-600/30 ring-1 ring-rose-100 group-hover:scale-105 transition-transform flex-shrink-0">
              <img src="/logo.png" alt="Toeato" className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base tracking-tight text-[#35485d] flex items-center gap-1.5 font-display">
                Toeato
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-rose-500/15 text-[#FE3C5B] border border-rose-500/20 font-mono">
                  Platform
                </span>
              </span>
              <span className="text-[10px] text-slate-500 font-medium tracking-tight">To Eat, Order Us</span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            <Link
              to="/product"
              className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                location.pathname === '/product'
                  ? 'text-[#fe3c5b] bg-[#fe3c5b]/5'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              Product
            </Link>

            {/* Solutions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setSolutionsOpen(true)}
              onMouseLeave={() => setSolutionsOpen(false)}
            >
              <button
                className={`flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                  location.pathname.startsWith('/solutions')
                    ? 'text-[#fe3c5b] bg-[#fe3c5b]/5'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                }`}
                onClick={() => setSolutionsOpen(!solutionsOpen)}
                id="solutions-dropdown-btn"
              >
                <span>Solutions</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${solutionsOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {solutionsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full left-0 w-80 mt-1 p-2 bg-white rounded-2xl shadow-xl border border-slate-100 z-50"
                  >
                    <div className="space-y-1">
                      {solutionItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.title}
                            to={item.to}
                            className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                          >
                            <div className="p-2 rounded-lg bg-slate-100 text-slate-700 group-hover:bg-[#fe3c5b]/10 group-hover:text-[#fe3c5b] transition-colors shrink-0 mt-0.5">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-slate-900 group-hover:text-[#fe3c5b] transition-colors">
                                {item.title}
                              </p>
                              <p className="text-[11px] text-slate-500 leading-snug mt-0.5">
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/about"
              className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                location.pathname === '/about'
                  ? 'text-[#fe3c5b] bg-[#fe3c5b]/5'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              About
            </Link>

            <Link
              to="/simulation"
              className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors flex items-center gap-1.5 ${
                location.pathname === '/simulation'
                  ? 'text-[#fe3c5b] bg-[#fe3c5b]/10'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100/70'
              }`}
              id="nav-simulation-link"
            >
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <span>Live Simulator</span>
            </Link>

            <Link
              to="/contact"
              className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                location.pathname === '/contact'
                  ? 'text-[#fe3c5b] bg-[#fe3c5b]/5'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
              }`}
            >
              Contact
            </Link>

            <Link
              to="/register"
              className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors flex items-center gap-1.5 ${
                location.pathname === '/register'
                  ? 'text-[#fe3c5b] bg-[#fe3c5b]/10'
                  : 'text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50/70'
              }`}
              id="nav-partner-register-link"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Partner Register</span>
            </Link>
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-2 xl:gap-3">
            <MagneticButton
              href={TOEATO_INFO.dashboard}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors"
              id="nav-dashboard-link"
              strength={0.2}
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#fe3c5b]" />
              <span>Dashboard</span>
              <ArrowUpRight className="w-3 h-3 text-slate-500" />
            </MagneticButton>

            {/* Applications Popover Dropdown - Kept right in the navbar! */}
            <div className="relative" ref={appsDropdownRef}>
              <button
                onClick={() => setAppsOpen(!appsOpen)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                  appsOpen
                    ? 'bg-[#e02847] text-white shadow-lg ring-2 ring-rose-300'
                    : 'bg-[#fe3c5b] hover:bg-[#e02847] text-white shadow-md shadow-[#fe3c5b]/20 hover:shadow-lg hover:shadow-[#fe3c5b]/30'
                }`}
                id="nav-get-app-btn"
                aria-expanded={appsOpen}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Toeato Applications</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${appsOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {appsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full right-0 w-[390px] mt-2 p-4 bg-white rounded-2xl shadow-2xl border border-slate-200/90 z-50 text-slate-900"
                  >
                    {/* Popover Header */}
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 overflow-hidden rounded-lg bg-white shadow-xs ring-1 ring-rose-100 shrink-0">
                          <img src="/logo.png" alt="Toeato" className="h-full w-full object-cover" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900 font-display">Toeato Applications</p>
                          <p className="text-[10px] text-slate-500">Multi-platform software suite</p>
                        </div>
                      </div>
                      <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-rose-50 text-[#FE3C5B] border border-rose-100">
                        Multi-Platform
                      </span>
                    </div>

                    {/* Role tabs */}
                    <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 mb-3 text-xs font-bold">
                      <button
                        onClick={() => setActiveAppRole('customer')}
                        className={`py-1.5 px-2 rounded-lg flex flex-col items-center gap-0.5 transition-all ${
                          activeAppRole === 'customer'
                            ? 'bg-white text-[#FE3C5B] shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <span className="text-[11px]">Customer</span>
                        <span className="text-[8px] font-mono font-normal opacity-80">Android, iOS & Web</span>
                      </button>

                      <button
                        onClick={() => setActiveAppRole('restaurant')}
                        className={`py-1.5 px-2 rounded-lg flex flex-col items-center gap-0.5 transition-all ${
                          activeAppRole === 'restaurant'
                            ? 'bg-white text-amber-700 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <span className="text-[11px]">Restaurant</span>
                        <span className="text-[8px] font-mono font-normal opacity-80">Web & Android</span>
                      </button>

                      <button
                        onClick={() => setActiveAppRole('delivery')}
                        className={`py-1.5 px-2 rounded-lg flex flex-col items-center gap-0.5 transition-all ${
                          activeAppRole === 'delivery'
                            ? 'bg-white text-emerald-700 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <span className="text-[11px]">Delivery</span>
                        <span className="text-[8px] font-mono font-normal opacity-80">Android</span>
                      </button>
                    </div>

                    {/* Active tab content */}
                    {activeAppRole === 'customer' && (
                      <div className="space-y-2.5">
                        <div className="p-2.5 rounded-xl bg-rose-50/70 border border-rose-100 text-[11px] text-slate-600 leading-snug">
                          <div className="flex items-center justify-between mb-0.5">
                            <p className="font-semibold text-slate-800 text-xs text-[#FE3C5B]">Customer Discovery & Ordering</p>
                            <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">
                              4.5+ ★ (500+ Reviews)
                            </span>
                          </div>
                          Order local food in Birgunj & Kalaiya on mobile or directly on the web at <strong className="text-slate-800">app.toeato.com</strong> with live GPS map tracking and Cash on Delivery.
                        </div>

                        {/* Customer Web Direct Action */}
                        <a
                          href={TOEATO_INFO.customerWeb}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between px-3 py-2 bg-gradient-to-r from-[#FE3C5B] to-rose-600 hover:from-[#E02847] hover:to-rose-700 text-white rounded-xl font-bold text-[11px] shadow-sm transition-all"
                        >
                          <div className="flex items-center gap-1.5">
                            <Globe className="w-3.5 h-3.5" />
                            <span>Order on Web (app.toeato.com)</span>
                          </div>
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
                        </a>

                        <div className="grid grid-cols-2 gap-2 pt-0.5">
                          <a
                            href={TOEATO_INFO.googlePlay}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-[11px] shadow-sm transition-all"
                          >
                            <Smartphone className="w-3.5 h-3.5" />
                            <span>Google Play</span>
                          </a>
                          <a
                            href={TOEATO_INFO.appStore}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold text-[11px] shadow-sm transition-all"
                          >
                            <Apple className="w-3.5 h-3.5" />
                            <span>App Store</span>
                          </a>
                        </div>
                      </div>
                    )}

                    {activeAppRole === 'restaurant' && (
                      <div className="space-y-2.5">
                        <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-[11px] text-slate-600 leading-snug">
                          <p className="font-semibold text-slate-800 mb-0.5 text-xs text-amber-800">Kitchen Order Ticketing (KOT)</p>
                          Acoustic alert loops, prep time dials, and instant 86 ingredient out-of-stock toggles.
                        </div>
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <a
                            href={TOEATO_INFO.dashboard}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#FE3C5B] hover:bg-[#E02847] text-white rounded-xl font-bold text-[11px] shadow-sm transition-all"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Web Terminal</span>
                          </a>
                          <Link
                            to="/register?role=restaurant"
                            onClick={() => setAppsOpen(false)}
                            className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-[11px] shadow-sm transition-all"
                          >
                            <Store className="w-3.5 h-3.5 text-amber-400" />
                            <span>Kitchen Partner</span>
                          </Link>
                        </div>
                      </div>
                    )}

                    {activeAppRole === 'delivery' && (
                      <div className="space-y-2.5">
                        <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80 text-[11px] text-slate-600 leading-snug">
                          <p className="font-semibold text-slate-800 mb-0.5 text-xs text-emerald-800">Courier Logistics App</p>
                          Proximity dispatch, battery-efficient navigation, customer phone call masking, and COD ledger.
                        </div>
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <a
                            href={TOEATO_INFO.googlePlay}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#FE3C5B] hover:bg-[#E02847] text-white rounded-xl font-bold text-[11px] shadow-sm transition-all"
                          >
                            <Smartphone className="w-3.5 h-3.5" />
                            <span>Rider Android</span>
                          </a>
                          <Link
                            to="/register?role=rider"
                            onClick={() => setAppsOpen(false)}
                            className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-[11px] shadow-sm transition-all"
                          >
                            <Bike className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Apply to Deliver</span>
                          </Link>
                        </div>
                      </div>
                    )}

                    {/* Bottom link to full applications section */}
                    <div className="pt-2.5 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
                      <a
                        href="/#applications"
                        onClick={() => setAppsOpen(false)}
                        className="text-[#FE3C5B] hover:underline font-semibold inline-flex items-center gap-1"
                      >
                        <span>View full specs & download links</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                      <span className="text-slate-400">Toeato Suite</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 lg:hidden"
            aria-label="Toggle menu"
            id="mobile-menu-toggle-btn"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-slate-200 shadow-xl overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 pt-4 pb-6 space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/product"
                  className="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-800 bg-slate-50 hover:bg-slate-100"
                >
                  Product
                </Link>
                <Link
                  to="/solutions"
                  className="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-800 bg-slate-50 hover:bg-slate-100"
                >
                  Solutions
                </Link>
                <Link
                  to="/about"
                  className="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-800 bg-slate-50 hover:bg-slate-100"
                >
                  About
                </Link>
                <Link
                  to="/contact"
                  className="px-3 py-2.5 rounded-lg text-sm font-semibold text-slate-800 bg-slate-50 hover:bg-slate-100"
                >
                  Contact
                </Link>
                <Link
                  to="/simulation"
                  className="col-span-2 px-3 py-2.5 rounded-lg text-sm font-bold text-rose-800 bg-rose-50 hover:bg-rose-100 border border-rose-200 flex items-center justify-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  <span>Live Order Simulator (Leaflet & 3D)</span>
                </Link>
                <Link
                  to="/register"
                  className="col-span-2 px-3 py-2.5 rounded-lg text-sm font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 flex items-center justify-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Partner Registration (Rider & Restaurant)</span>
                </Link>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-2">
                <a
                  href={TOEATO_INFO.dashboard}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-3.5 py-2.5 bg-slate-100 rounded-xl text-xs font-semibold text-slate-800"
                >
                  <span className="flex items-center gap-2">
                    <LayoutDashboard className="w-4 h-4 text-[#fe3c5b]" />
                    Toeato Admin Dashboard
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                </a>

                {/* Inline Toeato Applications Suite inside mobile menu drawer */}
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#35485d] flex items-center gap-1.5">
                      <Smartphone className="w-3.5 h-3.5 text-[#FE3C5B]" />
                      Toeato Applications
                    </span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-rose-100 text-[#FE3C5B] font-bold">
                      Multi-Platform
                    </span>
                  </div>

                  {/* Mobile Role Tabs */}
                  <div className="grid grid-cols-3 gap-1 bg-white p-1 rounded-xl border border-slate-200 text-[11px] font-semibold">
                    <button
                      onClick={() => setActiveAppRole('customer')}
                      className={`py-1.5 rounded-lg transition-all ${
                        activeAppRole === 'customer'
                          ? 'bg-[#FE3C5B] text-white shadow-xs'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      Customer
                    </button>
                    <button
                      onClick={() => setActiveAppRole('restaurant')}
                      className={`py-1.5 rounded-lg transition-all ${
                        activeAppRole === 'restaurant'
                          ? 'bg-amber-600 text-white shadow-xs'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      Restaurant
                    </button>
                    <button
                      onClick={() => setActiveAppRole('delivery')}
                      className={`py-1.5 rounded-lg transition-all ${
                        activeAppRole === 'delivery'
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      Delivery
                    </button>
                  </div>

                  {/* Mobile Tab Content */}
                  {activeAppRole === 'customer' && (
                    <div className="space-y-2 pt-1">
                      <p className="text-[11px] text-slate-600">
                        Available on <strong>Android, iOS & Web (app.toeato.com)</strong> • Rated <strong>4.5+ ★ (500+ reviews)</strong>.
                      </p>
                      <a
                        href={TOEATO_INFO.customerWeb}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 py-2.5 bg-gradient-to-r from-[#FE3C5B] to-rose-600 text-white rounded-xl text-xs font-bold shadow-xs"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>Order on Web (app.toeato.com)</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={TOEATO_INFO.googlePlay}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1.5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold shadow-xs"
                        >
                          <Smartphone className="w-3.5 h-3.5" />
                          <span>Google Play</span>
                        </a>
                        <a
                          href={TOEATO_INFO.appStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1.5 py-2.5 bg-slate-800 text-white rounded-xl text-xs font-bold shadow-xs"
                        >
                          <Apple className="w-3.5 h-3.5" />
                          <span>App Store</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {activeAppRole === 'restaurant' && (
                    <div className="space-y-2 pt-1">
                      <p className="text-[11px] text-slate-600">
                        Kitchen Order Ticketing (KOT) available on <strong>Web & Android Tablets</strong>.
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={TOEATO_INFO.dashboard}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1.5 py-2.5 bg-[#FE3C5B] text-white rounded-xl text-xs font-bold shadow-xs"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Web Terminal</span>
                        </a>
                        <Link
                          to="/register?role=restaurant"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-center gap-1.5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold shadow-xs"
                        >
                          <Store className="w-3.5 h-3.5 text-amber-400" />
                          <span>Register</span>
                        </Link>
                      </div>
                    </div>
                  )}

                  {activeAppRole === 'delivery' && (
                    <div className="space-y-2 pt-1">
                      <p className="text-[11px] text-slate-600">
                        Fleet proximity dispatch and turn-by-turn routing for <strong>Android</strong> couriers.
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={TOEATO_INFO.googlePlay}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-1.5 py-2.5 bg-[#FE3C5B] text-white rounded-xl text-xs font-bold shadow-xs"
                        >
                          <Smartphone className="w-3.5 h-3.5" />
                          <span>Rider App</span>
                        </a>
                        <Link
                          to="/register?role=rider"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-center gap-1.5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold shadow-xs"
                        >
                          <Bike className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Apply</span>
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
