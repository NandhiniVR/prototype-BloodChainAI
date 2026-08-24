import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Clock,
  Trash2,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  Layers,
  ArrowUpRight,
  TrendingDown
} from 'lucide-react';

export const ExpiryRiskPage: React.FC = () => {
  const { inventory, setActiveTab, openExplanation, recommendations } = useApp();

  const expiryAlerts = [
    {
      group: 'O+',
      units: 8,
      expiryText: '2 days',
      location: 'Trichy Government Hospital',
      action: 'Transfer to High-Turnover Trauma Wing',
      badge: 'bg-red-100 text-red-800 border-red-200 font-bold',
      recId: 'REC-2026-081'
    },
    {
      group: 'A+',
      units: 12,
      expiryText: '4 days',
      location: 'Kauvery Hospital Cantonment',
      action: 'FEFO Dispatch for Scheduled Surgeries',
      badge: 'bg-amber-100 text-amber-800 border-amber-200 font-semibold',
      recId: 'REC-2026-082'
    },
    {
      group: 'B+',
      units: 6,
      expiryText: '5 days',
      location: 'Regional Blood Transfusion Centre (RBTC)',
      action: 'Prioritize Use & Rotate Component Shelf',
      badge: 'bg-amber-100 text-amber-800 border-amber-200 font-semibold',
      recId: null
    },
    {
      group: 'AB-',
      units: 4,
      expiryText: '3 days',
      location: 'MGM Government Hospital (MGMGH)',
      action: 'Immediate Cross-Match for Cardiac Bypass',
      badge: 'bg-red-100 text-red-800 border-red-200 font-bold',
      recId: null
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-red-600" />
            <h2 className="text-xl font-bold text-slate-900">Expiry & Wastage Prevention Intelligence</h2>
          </div>
          <p className="text-xs text-slate-500">
            Algorithmic FEFO tracking to eliminate spoilage across the regional cold chain
          </p>
        </div>

        <button
          onClick={() => setActiveTab('redistribution')}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
        >
          <Sparkles className="w-4 h-4" />
          <span>Launch AI Redistribution</span>
        </button>
      </div>

      {/* 4 Core KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-red-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase">Expiring in 3 Days</span>
            <p className="text-3xl font-black text-red-600 mt-1">24 <span className="text-sm font-normal text-slate-500">units</span></p>
            <p className="text-xs text-red-600 font-semibold mt-1">Urgent FEFO flag</p>
          </div>
          <div className="p-3 bg-red-50 text-red-600 rounded-2xl border border-red-100">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase">Expiring in 7 Days</span>
            <p className="text-3xl font-black text-amber-600 mt-1">63 <span className="text-sm font-normal text-slate-500">units</span></p>
            <p className="text-xs text-amber-700 font-semibold mt-1">Standard rotation</p>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl border border-amber-100">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase">Predicted Monthly Wastage</span>
            <p className="text-3xl font-black text-slate-900 mt-1">41 <span className="text-sm font-normal text-slate-500">units</span></p>
            <p className="text-xs text-slate-500 font-medium mt-1">Without AI intervention</p>
          </div>
          <div className="p-3 bg-slate-50 text-slate-600 rounded-2xl border border-slate-100">
            <Trash2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-emerald-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase">Units Saved By AI</span>
            <p className="text-3xl font-black text-emerald-600 mt-1">28 <span className="text-sm font-normal text-slate-500">units</span></p>
            <p className="text-xs text-emerald-700 font-semibold mt-1">Via proactive redistribution</p>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* FEFO Expiry Action Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Prioritized Units Approaching Shelf-Life Expiry</h3>
            <p className="text-xs text-slate-500">
              Immediate clinical actions to avoid wastage and ensure optimal recipient matching
            </p>
          </div>
          <button
            onClick={() => setActiveTab('redistribution')}
            className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1"
          >
            <span>AI Redistribution</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider bg-slate-50/50">
                <th className="py-3 pl-4">Blood Group</th>
                <th className="py-3">Quantity</th>
                <th className="py-3">Expiry Timeframe</th>
                <th className="py-3">Facility Location</th>
                <th className="py-3">AI Recommended Action</th>
                <th className="py-3 pr-4 text-right">Execute</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {expiryAlerts.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 pl-4">
                    <span className="px-2.5 py-1 rounded-lg bg-red-50 text-red-700 font-extrabold border border-red-200 text-xs">
                      {row.group}
                    </span>
                  </td>
                  <td className="py-3.5 font-extrabold text-slate-900">
                    {row.units} units
                  </td>
                  <td className="py-3.5">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] border ${row.badge}`}>
                      ⏳ in {row.expiryText}
                    </span>
                  </td>
                  <td className="py-3.5 text-slate-800 font-semibold">
                    {row.location}
                  </td>
                  <td className="py-3.5 text-slate-700">
                    {row.action}
                  </td>
                  <td className="py-3.5 pr-4 text-right">
                    <button
                      onClick={() => setActiveTab('redistribution')}
                      className="px-3 py-1 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg transition-all"
                    >
                      Redistribute
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
