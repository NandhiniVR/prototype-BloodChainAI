import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  MapPin,
  Calendar,
  Sparkles,
  Activity,
  Shield,
  LogOut,
  Bell,
  Cpu,
  Flame
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    selectedRegion,
    setSelectedRegion,
    userName,
    userRole,
    logout,
    alerts,
    setWorkflowModalOpen,
    activeSimulation,
    resetSimulation,
    setActiveTab
  } = useApp();

  const unreadAlerts = alerts.filter(a => a.status === 'ACTIVE').length;

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Brand / Title */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-rose-700 flex items-center justify-center shadow-md shadow-red-500/20 text-white font-black text-xl">
              🩸
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-slate-900 tracking-tight text-lg">
                  BloodChain <span className="text-red-600">AI</span>
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-red-50 text-red-700 rounded-full border border-red-200">
                  Command Center
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden md:block">
                Predict. Prevent. Redistribute.
              </p>
            </div>
          </div>
        </div>

        {/* Center: Context Badges (Region, Date, Live Status) */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Active Simulation Warning Banner */}
          {activeSimulation && (
            <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-xl text-amber-900 text-xs font-semibold animate-pulse">
              <Flame className="w-4 h-4 text-amber-600" />
              <span>Simulating: {activeSimulation.name}</span>
              <button
                onClick={resetSimulation}
                className="ml-1 text-[11px] bg-amber-600 text-white px-2 py-0.5 rounded-md hover:bg-amber-700"
              >
                Reset
              </button>
            </div>
          )}

          {/* Region Selector */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-700">
            <MapPin className="w-3.5 h-3.5 text-red-600" />
            <select
              value={selectedRegion}
              onChange={e => setSelectedRegion(e.target.value)}
              className="bg-transparent font-bold text-slate-900 outline-none cursor-pointer"
            >
              <option value="Trichy Region">Trichy Region (15 Nodes)</option>
              <option value="Madurai Region">Madurai Region (12 Nodes)</option>
              <option value="Coimbatore Hub">Coimbatore Hub (18 Nodes)</option>
              <option value="Chennai South">Chennai South (24 Nodes)</option>
            </select>
          </div>

          {/* Fixed demo date */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-700">
            <Calendar className="w-3.5 h-3.5 text-slate-500" />
            <span className="font-semibold text-slate-900">23 August 2026</span>
          </div>

          {/* Network Health */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Live Telemetry Active</span>
          </div>
        </div>

        {/* Right Actions: Architecture Flow, Alerts Bell, User Profile */}
        <div className="flex items-center gap-2.5">
          {/* AI Workflow modal trigger */}
          <button
            onClick={() => setWorkflowModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs"
            title="Inspect AI Decision Logic Pipeline"
          >
            <Cpu className="w-3.5 h-3.5 text-red-400" />
            <span className="hidden sm:inline">AI Pipeline</span>
          </button>

          {/* Alerts Notification Button */}
          <button
            onClick={() => setActiveTab('alerts')}
            className="relative p-2 rounded-xl text-slate-600 hover:bg-slate-100 border border-slate-200 transition-colors"
            title="View Alerts Center"
          >
            <Bell className="w-4 h-4" />
            {unreadAlerts > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                {unreadAlerts}
              </span>
            )}
          </button>

          {/* User info & Logout */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-slate-900 leading-tight">{userName.split('(')[0]}</p>
              <p className="text-[10px] font-medium text-red-600 uppercase tracking-wide">{userRole}</p>
            </div>
            <button
              onClick={logout}
              className="p-2 rounded-xl text-slate-500 hover:text-red-600 hover:bg-red-50 border border-slate-200 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
