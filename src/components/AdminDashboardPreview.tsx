import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  LayoutDashboard,
  Shield,
  Users,
  Store,
  Bike,
  FileSpreadsheet,
  Settings,
  Bell,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  Filter,
  Search,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { ADMIN_ROLES, TOEATO_INFO } from '../data/mockData';

const SAMPLE_DASHBOARD_ORDERS = [
  {
    id: 'ORD-98124',
    customer: 'Aarav Sharma',
    restaurant: 'Himalayan Momo & Sekuwa',
    status: 'Rider Accepted',
    statusClass: 'bg-blue-50 text-blue-700 border-blue-200',
    amount: 'रु 400',
    type: 'COD',
    city: 'Birgunj-10',
    time: '12:35 PM',
  },
  {
    id: 'ORD-98123',
    customer: 'Pooja Shrestha',
    restaurant: 'The Royal Biryani Durbar',
    status: 'Restaurant Confirmed',
    statusClass: 'bg-amber-50 text-amber-700 border-amber-200',
    amount: 'रु 720',
    type: 'Prepaid',
    city: 'Birgunj',
    time: '12:31 PM',
  },
  {
    id: 'ORD-98122',
    customer: 'Bikash Adhikari',
    restaurant: 'Bistro 44 Woodfired',
    status: 'Order Delivered',
    statusClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    amount: 'रु 1,050',
    type: 'COD',
    city: 'Birgunj',
    time: '12:15 PM',
  },
  {
    id: 'ORD-98121',
    customer: 'Sunita Chaudhari',
    restaurant: 'Green Leaf Pure Veg',
    status: 'Order Delivered',
    statusClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    amount: 'रु 480',
    type: 'COD',
    city: 'Birgunj',
    time: '12:02 PM',
  },
];

export const AdminDashboardPreview: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState(ADMIN_ROLES[0]);
  const [activeModule, setActiveModule] = useState<'orders' | 'restaurants' | 'riders' | 'salary'>('orders');

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden" id="admin-platform">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider mb-3 border border-slate-200">
            <LayoutDashboard className="w-3.5 h-3.5 text-[#fe3c5b]" />
            <span>Central Management Infrastructure</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 font-display">
            Multi-role operations control with enterprise RBAC.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            Behind every fast delivery is the Toeato Admin Dashboard (<code className="text-[#fe3c5b] font-mono text-xs">dashboard.toeato.com</code>), uniting city dispatchers, restaurant account managers, and finance auditors.
          </p>

          {/* Role selector chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {ADMIN_ROLES.map((role) => (
              <button
                key={role.key}
                onClick={() => setSelectedRole(role)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedRole.key === role.key
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {role.label}
              </button>
            ))}
          </div>
        </div>

        {/* Realistic Dashboard Container Mockup with 3D Perspective */}
        <div className="perspective-1000 relative">
          <div className="rounded-3xl bg-white p-4 sm:p-7 shadow-xl border-2 border-slate-200/90 transform-style-3d transition-transform duration-500 hover:rotate-x-1">
            
            {/* Top Admin App Header matching dashboard.toeato.com */}
            <div className="flex flex-wrap items-center justify-between pb-4 mb-5 border-b border-slate-200 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 overflow-hidden rounded-xl bg-white shadow-md shadow-rose-600/20 ring-1 ring-rose-100 group-hover:scale-105 transition-transform flex-shrink-0">
                  <img src="/logo.png" alt="Toeato Admin" className="h-full w-full object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-extrabold text-slate-900 tracking-tight font-display">Toeato Admin</h4>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-rose-50 text-[#FE3C5B] border border-rose-200 font-mono">
                      {selectedRole.key}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-mono">dashboard.toeato.com • Birgunj Operational Center</p>
                </div>
              </div>

              {/* Quick Search Bar & Actions from Dashboard */}
              <div className="flex items-center gap-3">
                <div className="hidden md:flex items-center justify-between gap-3 px-3 py-1.5 bg-slate-50 text-slate-500 rounded-xl text-xs border border-slate-200">
                  <div className="flex items-center gap-2">
                    <Search className="w-3.5 h-3.5 text-slate-400" />
                    <span>Quick Nav (Orders, Riders, Menus)...</span>
                  </div>
                  <kbd className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-500 font-mono">
                    ⌘K
                  </kbd>
                </div>

                <a
                  href={TOEATO_INFO.dashboard}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3.5 py-2 bg-[#FE3C5B] hover:bg-[#E84545] text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-rose-600/25"
                >
                  <span>Open Live Dashboard</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Dashboard Telemetry Metric Cards from dashboard.toeato.com */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
              <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span>Live Orders</span>
                  <span className="w-2 h-2 rounded-full bg-[#FE3C5B] animate-pulse" />
                </div>
                <div className="text-xl font-black text-slate-900 font-mono">24 Active</div>
                <div className="text-[10px] text-emerald-600 mt-1 font-semibold flex items-center gap-1">
                  <span>↑ 18%</span> vs yesterday lunch rush
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span>Today's GMV</span>
                  <span className="text-[10px] font-mono text-slate-500">NPR</span>
                </div>
                <div className="text-xl font-black text-slate-900 font-mono">रु 84,250</div>
                <div className="text-[10px] text-slate-500 mt-1 font-medium">96.4% COD Reconciliation</div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span>Active Riders</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                </div>
                <div className="text-xl font-black text-slate-900 font-mono">18 Online</div>
                <div className="text-[10px] text-slate-500 mt-1 font-medium">Avg Pickup: 8.4 mins</div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span>KOT Prep Efficiency</span>
                  <span className="text-[10px] font-mono text-emerald-600 font-bold">99.2%</span>
                </div>
                <div className="text-xl font-black text-slate-900 font-mono">16.8 mins</div>
                <div className="text-[10px] text-slate-500 mt-1 font-medium">Order confirmed in &lt;60s</div>
              </div>
            </div>

            {/* Module Navigation Tabs */}
            <div className="flex items-center gap-2 pb-4 mb-4 border-b border-slate-200 overflow-x-auto text-xs">
              <button
                onClick={() => setActiveModule('orders')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors shrink-0 ${
                  activeModule === 'orders' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200'
                }`}
              >
                Live Orders Management
              </button>
              <button
                onClick={() => setActiveModule('restaurants')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors shrink-0 ${
                  activeModule === 'restaurants' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200'
                }`}
              >
                Restaurants Catalog
              </button>
              <button
                onClick={() => setActiveModule('riders')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors shrink-0 ${
                  activeModule === 'riders' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200'
                }`}
              >
                Delivery Partners Fleet
              </button>
              <button
                onClick={() => setActiveModule('salary')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors shrink-0 ${
                  activeModule === 'salary' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200'
                }`}
              >
                Salary Payments & Settlements
              </button>
            </div>

            {/* Table Data View */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500 font-mono bg-slate-50">
                      <th className="py-3 px-4 font-semibold">Order ID</th>
                      <th className="py-3 px-4 font-semibold">Customer</th>
                      <th className="py-3 px-4 font-semibold">Restaurant</th>
                      <th className="py-3 px-4 font-semibold">Status Milestone</th>
                      <th className="py-3 px-4 font-semibold">Total Amount</th>
                      <th className="py-3 px-4 font-semibold">Method</th>
                      <th className="py-3 px-4 font-semibold">City</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {SAMPLE_DASHBOARD_ORDERS.map((ord) => (
                      <tr key={ord.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                          {ord.id}
                        </td>
                        <td className="py-3.5 px-4 font-medium text-slate-800">
                          {ord.customer}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600">
                          {ord.restaurant}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold border ${ord.statusClass}`}>
                            {ord.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-mono font-bold text-slate-900">
                          {ord.amount}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-mono border border-slate-200">
                            {ord.type}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-500">
                          {ord.city}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Permission info bar */}
              <div className="p-3.5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-600 gap-2">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#FE3C5B]" />
                  <span>
                    Active role permissions: <strong className="text-slate-900">{selectedRole.permissions.join(' • ')}</strong>
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate-500">
                  Telemetry Synced: 2026-09-06T12:36:00Z
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
