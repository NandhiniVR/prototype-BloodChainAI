import React from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import {
  BarChart3,
  TrendingUp,
  ShieldCheck,
  Award,
  Zap,
  Truck,
  CheckCircle2,
  Clock,
  Sparkles,
  Info
} from 'lucide-react';
import { ANALYTICS_ACCURACY_DATA } from '../data/mockData';

export const AnalyticsPage: React.FC = () => {
  const transferPerformanceData = [
    { month: 'Mar', transfers: 14, avgDistance: 9.8, successRate: 98 },
    { month: 'Apr', transfers: 19, avgDistance: 8.6, successRate: 99 },
    { month: 'May', transfers: 24, avgDistance: 7.9, successRate: 100 },
    { month: 'Jun', transfers: 28, avgDistance: 7.5, successRate: 100 },
    { month: 'Jul', transfers: 31, avgDistance: 7.2, successRate: 100 },
    { month: 'Aug', transfers: 35, avgDistance: 6.8, successRate: 100 }
  ];

  const wasteVsSavedData = [
    { month: 'Mar', wasted: 18, saved: 12 },
    { month: 'Apr', wasted: 15, saved: 19 },
    { month: 'May', wasted: 11, saved: 23 },
    { month: 'Jun', wasted: 8, saved: 27 },
    { month: 'Jul', wasted: 5, saved: 31 },
    { month: 'Aug', wasted: 4, saved: 34 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-red-600" />
            <h2 className="text-xl font-bold text-slate-900">Regional Analytics & Model Performance</h2>
          </div>
          <p className="text-xs text-slate-500">
            Evaluating clinical efficacy, model accuracy, cold-chain latency, and waste reduction
          </p>
        </div>

        <span className="px-3 py-1.5 bg-slate-900 text-white text-xs font-bold rounded-xl flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Continuous Reinforcement Active</span>
        </span>
      </div>

      {/* Hero Section: "Impact of BloodChain AI" (Validated Simulated Metrics) */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white rounded-3xl p-6 border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Award className="w-48 h-48 text-white" />
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 text-xs font-extrabold uppercase tracking-wider bg-red-600 text-white rounded-full">
              System Efficacy
            </span>
            <h3 className="text-lg font-bold text-white">Impact of BloodChain AI</h3>
          </div>
          <span className="px-2.5 py-0.5 bg-amber-400/20 text-amber-300 border border-amber-400/30 text-[10px] font-bold rounded-full">
            DEMO / SIMULATED BENCHMARKS
          </span>
        </div>

        <p className="text-xs text-slate-300 max-w-2xl leading-relaxed mb-6">
          Quantified operational metrics calculated by comparing BloodChain AI proactive redistribution policies against legacy reactive emergency supply routines.
        </p>

        {/* 5 Impact Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 relative z-10">
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
            <span className="text-[11px] font-bold text-slate-300 uppercase">Shortages Prevented</span>
            <p className="text-3xl font-black text-white mt-1">34</p>
            <p className="text-[11px] text-emerald-400 font-semibold mt-1">✓ 100% surgery continuity</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
            <span className="text-[11px] font-bold text-slate-300 uppercase">Units Saved From Expiry</span>
            <p className="text-3xl font-black text-amber-300 mt-1">87</p>
            <p className="text-[11px] text-slate-300 font-medium mt-1">FEFO rotated</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
            <span className="text-[11px] font-bold text-slate-300 uppercase">Avg Transfer Distance</span>
            <p className="text-3xl font-black text-white mt-1">7.4 <span className="text-xs font-normal text-slate-300">km</span></p>
            <p className="text-[11px] text-emerald-400 font-semibold mt-1">Green Corridor routed</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
            <span className="text-[11px] font-bold text-slate-300 uppercase">Emergency Response</span>
            <p className="text-3xl font-black text-emerald-400 mt-1">+28%</p>
            <p className="text-[11px] text-slate-300 font-medium mt-1">Faster transit dispatch</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
            <span className="text-[11px] font-bold text-slate-300 uppercase">Inventory Utilization</span>
            <p className="text-3xl font-black text-rose-300 mt-1">+16%</p>
            <p className="text-[11px] text-slate-300 font-medium mt-1">Optimized turnover</p>
          </div>
        </div>
      </div>

      {/* Grid of Analytical Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: AI Forecast Accuracy Trajectory */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-bold text-slate-900 text-sm">Forecast Model Accuracy & Prevented Deficits</h4>
              <p className="text-xs text-slate-500">6-Month continuous learning performance progression</p>
            </div>
            <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full border border-emerald-200">
              94% Current Accuracy
            </span>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ANALYTICS_ACCURACY_DATA} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} domain={[70, 100]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Line
                  type="monotone"
                  dataKey="accuracy"
                  name="Forecast Accuracy (%)"
                  stroke="#dc2626"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#dc2626' }}
                />
                <Line
                  type="monotone"
                  dataKey="preventedShortages"
                  name="Prevented Shortages"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ r: 4, fill: '#3b82f6' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Wastage Reduction vs Units Saved */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-bold text-slate-900 text-sm">FEFO Wastage Inversion Trend</h4>
              <p className="text-xs text-slate-500">Decreasing expired bio-waste vs increasing units saved</p>
            </div>
            <span className="px-2.5 py-0.5 bg-red-50 text-red-700 text-xs font-bold rounded-full border border-red-200">
              -77% Wastage Drop
            </span>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={wasteVsSavedData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="wasted" name="Units Wasted / Expired" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="saved" name="Units Saved via Redistribution" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
