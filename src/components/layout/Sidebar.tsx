import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  Boxes,
  TrendingUp,
  AlertOctagon,
  Clock,
  ArrowLeftRight,
  Flame,
  Users,
  BarChart3,
  Bell,
  Settings,
  Sparkles,
  ChevronRight
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, recommendations, alerts, inventory } = useApp();

  const pendingRecs = recommendations.filter(r => r.status === 'PENDING_APPROVAL').length;
  const activeAlerts = alerts.filter(a => a.status === 'ACTIVE').length;
  const urgentExpiryCount = inventory.filter(i => i.fefoPriority === 'Urgent FEFO').length;

  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <LayoutDashboard className="w-4 h-4" />,
      badge: null
    },
    {
      id: 'inventory',
      label: 'Inventory',
      icon: <Boxes className="w-4 h-4" />,
      badge: null
    },
    {
      id: 'forecast',
      label: 'AI Forecast',
      icon: <TrendingUp className="w-4 h-4" />,
      badge: 'AI'
    },
    {
      id: 'shortage-risk',
      label: 'Shortage Risk',
      icon: <AlertOctagon className="w-4 h-4" />,
      badge: '6 Risk'
    },
    {
      id: 'expiry-risk',
      label: 'Expiry Risk',
      icon: <Clock className="w-4 h-4" />,
      badge: `${urgentExpiryCount} FEFO`
    },
    {
      id: 'redistribution',
      label: 'Redistribution',
      icon: <ArrowLeftRight className="w-4 h-4" />,
      badge: pendingRecs > 0 ? `${pendingRecs} Pending` : null,
      highlight: true
    },
    {
      id: 'simulator',
      label: 'Emergency Simulator',
      icon: <Flame className="w-4 h-4" />,
      badge: 'Digital Twin'
    },
    {
      id: 'donor-intelligence',
      label: 'Donor Intelligence',
      icon: <Users className="w-4 h-4" />,
      badge: null
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: <BarChart3 className="w-4 h-4" />,
      badge: null
    },
    {
      id: 'alerts',
      label: 'Alerts Center',
      icon: <Bell className="w-4 h-4" />,
      badge: activeAlerts > 0 ? `${activeAlerts}` : null
    },
    {
      id: 'settings',
      label: 'Settings & Audit',
      icon: <Settings className="w-4 h-4" />,
      badge: null
    }
  ];

  return (
    <aside className="w-64 shrink-0 bg-white border-r border-slate-200 hidden md:flex flex-col justify-between py-4">
      <div className="px-3 space-y-1">
        <div className="px-3 py-2 mb-2">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
            Navigation & Intelligence
          </span>
        </div>

        {navItems.map(item => {
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group ${
                isActive
                  ? 'bg-red-50 text-red-700 font-bold border border-red-200/80 shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`p-1.5 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-500 group-hover:text-slate-900 group-hover:bg-slate-200'
                  }`}
                >
                  {item.icon}
                </div>
                <span>{item.label}</span>
              </div>

              {item.badge && (
                <span
                  className={`px-2 py-0.5 text-[10px] font-bold rounded-full border ${
                    isActive
                      ? 'bg-red-600 text-white border-red-600'
                      : item.highlight
                      ? 'bg-red-100 text-red-700 border-red-200 animate-pulse'
                      : 'bg-slate-100 text-slate-600 border-slate-200'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Promo Card */}
      <div className="px-3">
        <div className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white border border-slate-800 shadow-md">
          <div className="flex items-center gap-2 mb-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold text-white">AI Command Core</span>
          </div>
          <p className="text-[11px] text-slate-300 leading-snug">
            Continuous multi-facility linear programming optimizer running.
          </p>
          <div className="mt-2.5 pt-2 border-t border-slate-700/60 flex items-center justify-between text-[10px] text-slate-400">
            <span>Model v2.4 Active</span>
            <span className="text-emerald-400 font-bold">94% Accuracy</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
