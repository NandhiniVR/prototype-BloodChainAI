import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BloodGroup } from '../types';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  ComposedChart
} from 'recharts';
import {
  TrendingUp,
  Sparkles,
  AlertTriangle,
  Building2,
  Calendar,
  Layers,
  HelpCircle,
  ArrowUpRight,
  Info,
  CheckCircle2,
  Activity,
  Zap
} from 'lucide-react';
import { FORECAST_DATA_O_POSITIVE, FORECAST_DATA_O_NEGATIVE } from '../data/mockData';

export const ForecastPage: React.FC = () => {
  const { facilities, setActiveTab, openExplanation, recommendations } = useApp();
  const [selectedHospital, setSelectedHospital] = useState<string>('fac-1');
  const [selectedBloodGroup, setSelectedBloodGroup] = useState<BloodGroup>('O+');
  const [forecastDays, setForecastDays] = useState<number>(7);
  const [showExplanationModal, setShowExplanationModal] = useState<boolean>(false);

  const bloodGroups: BloodGroup[] = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];

  // Dynamic forecast data adjustments based on selection
  const rawData = selectedBloodGroup === 'O-' ? FORECAST_DATA_O_NEGATIVE : FORECAST_DATA_O_POSITIVE;

  // Filter based on 1 / 3 / 7 / 14 days
  const filteredChartData = rawData.slice(0, 7 + forecastDays);

  const targetFac = facilities.find(f => f.id === selectedHospital) || facilities[0];

  const explainableFactors = [
    {
      title: 'Recent Consumption Surge',
      delta: '+28%',
      desc: 'Trailing 72-hour ICU and trauma consumption exceeded 30-day baseline rolling average.',
      type: 'critical'
    },
    {
      title: 'Weekend Surgical Pattern',
      delta: '+35%',
      desc: 'Historical Friday-through-Sunday emergency admissions and trauma influx patterns.',
      type: 'high'
    },
    {
      title: 'Emergency Trauma Influx',
      delta: '+42%',
      desc: 'NH-45 highway transit corridor incidents and level-1 trauma direct transfers.',
      type: 'critical'
    },
    {
      title: 'Scheduled Elective Surgeries',
      delta: '+19%',
      desc: '14 confirmed cardiothoracic and orthopedic operations scheduled over the next 5 days.',
      type: 'medium'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-red-600" />
            <h2 className="text-xl font-bold text-slate-900">AI Demand Forecast & Predictive Modeling</h2>
          </div>
          <p className="text-xs text-slate-500">
            Multi-horizon deep learning demand projection with explainable clinical drivers
          </p>
        </div>

        <button
          onClick={() => setShowExplanationModal(true)}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>View Forecast Explanation</span>
        </button>
      </div>

      {/* Forecast Controls Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        {/* Hospital Selector */}
        <div className="flex items-center gap-2">
          <Building2 className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-bold text-slate-700">Facility:</span>
          <select
            value={selectedHospital}
            onChange={e => setSelectedHospital(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 outline-none cursor-pointer"
          >
            {facilities.map(f => (
              <option key={f.id} value={f.id}>
                {f.name} ({f.type === 'BLOOD_BANK' ? 'Blood Bank' : 'Hospital'})
              </option>
            ))}
          </select>
        </div>

        {/* Blood Group Selector */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-bold text-slate-700 mr-1">Group:</span>
          {bloodGroups.map(bg => (
            <button
              key={bg}
              onClick={() => setSelectedBloodGroup(bg)}
              className={`px-2.5 py-1 text-xs font-extrabold rounded-lg border transition-all ${
                selectedBloodGroup === bg
                  ? 'bg-red-600 text-white border-red-600 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {bg}
            </button>
          ))}
        </div>

        {/* Forecast Period Horizon */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold">
          <span className="px-2 text-slate-500 text-[11px]">Horizon:</span>
          {[1, 3, 7, 14].map(days => (
            <button
              key={days}
              onClick={() => setForecastDays(days)}
              className={`px-3 py-1 rounded-lg transition-all ${
                forecastDays === days
                  ? 'bg-white text-slate-900 shadow-xs font-extrabold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {days} Day{days > 1 ? 's' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* 3 Core Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Predicted {forecastDays}-Day Demand
            </span>
            <p className="text-3xl font-black text-slate-900 mt-1">
              {selectedBloodGroup === 'O-' ? '24' : '68'} <span className="text-sm font-semibold text-slate-500">units/day</span>
            </p>
            <p className="text-xs text-red-600 font-semibold mt-1 flex items-center gap-1">
              <ArrowUpRight className="w-3.5 h-3.5" />
              +28% increase over trailing avg
            </p>
          </div>
          <div className="p-3 bg-red-50 text-red-600 rounded-2xl border border-red-100">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              AI Forecast Confidence
            </span>
            <p className="text-3xl font-black text-slate-900 mt-1">
              89% <span className="text-sm font-semibold text-emerald-600">High Reliability</span>
            </p>
            <p className="text-xs text-slate-500 font-medium mt-1">
              Ensemble Gradient Boosted Poisson Regressor
            </p>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Expected Shortage (Deficit)
            </span>
            <p className="text-3xl font-black text-red-600 mt-1">
              {selectedBloodGroup === 'O-' ? '12' : '9'} <span className="text-sm font-semibold text-red-500">units deficit</span>
            </p>
            <p className="text-xs text-amber-700 font-semibold mt-1">
              Action recommended within 48 hours
            </p>
          </div>
          <div className="p-3 bg-red-50 text-red-600 rounded-2xl border border-red-100">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Forecast Line Chart */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              Historical Demand vs AI Predicted Trajectory ({selectedBloodGroup})
            </h3>
            <p className="text-xs text-slate-500">
              Showing actual units consumed (past 7 days) and AI forward forecast curve for {targetFac.name}
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-slate-500"></span>
              <span className="text-slate-600">Historical Actuals</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-red-600 border-dashed"></span>
              <span className="text-red-700 font-bold">AI Forecast</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-red-100 rounded-xs"></span>
              <span className="text-slate-500">95% Confidence Band</span>
            </div>
          </div>
        </div>

        {/* Recharts responsive container */}
        <div className="h-[360px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={filteredChartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} domain={[0, 'auto']} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                labelStyle={{ fontWeight: 'bold', color: '#f8fafc' }}
              />
              {/* Confidence Band */}
              <Area type="monotone" dataKey="upper" stroke="none" fill="#fee2e2" fillOpacity={0.6} name="Upper Confidence Limit" />
              <Area type="monotone" dataKey="lower" stroke="none" fill="#ffffff" name="Lower Confidence Limit" />
              {/* Actual Line */}
              <Line
                type="monotone"
                dataKey="historical"
                stroke="#475569"
                strokeWidth={2.5}
                dot={{ r: 4, fill: '#475569' }}
                name="Historical Demand"
              />
              {/* Forecast Line */}
              <Line
                type="monotone"
                dataKey="forecast"
                stroke="#dc2626"
                strokeWidth={3}
                strokeDasharray="4 4"
                dot={{ r: 5, fill: '#dc2626' }}
                activeDot={{ r: 7 }}
                name="AI Predicted Demand"
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Section: Why is Demand Increasing? Explainable AI */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-red-50 text-red-600 rounded-xl border border-red-200">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Why is demand increasing? (Explainable AI)</h3>
              <p className="text-xs text-slate-500">
                Machine learning feature importance and clinical causal drivers influencing this forecast
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('redistribution')}
            className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1"
          >
            <span>Trigger Proactive Redistribution</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {explainableFactors.map((factor, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-red-200 hover:shadow-xs transition-all"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-slate-900">{factor.title}</span>
                <span className="px-2 py-0.5 text-[11px] font-extrabold text-red-700 bg-red-100 rounded-full">
                  {factor.delta}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed mt-1">{factor.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Forecast Explanation Modal */}
      {showExplanationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full border border-slate-200 overflow-hidden">
            <div className="p-5 bg-gradient-to-r from-slate-900 to-slate-800 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-base">Forecast Mathematical Decomposition</h3>
              </div>
              <button
                onClick={() => setShowExplanationModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs text-slate-700">
              <p className="leading-relaxed">
                The BloodChain AI predictive demand engine synthesizes rolling Poisson auto-regressive filters with regional hospital Electronic Health Record (EHR) surgery schedules.
              </p>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <div className="flex justify-between font-mono">
                  <span>Baseline Moving Average:</span>
                  <span className="font-bold text-slate-900">42.4 units/day</span>
                </div>
                <div className="flex justify-between font-mono text-red-600">
                  <span>Trauma & Emergency Surge Factor:</span>
                  <span className="font-bold">+16.2 units/day</span>
                </div>
                <div className="flex justify-between font-mono text-indigo-600">
                  <span>Scheduled Surgery Pipeline:</span>
                  <span className="font-bold">+9.4 units/day</span>
                </div>
                <div className="pt-2 border-t border-slate-200 flex justify-between font-mono text-sm font-black text-slate-900">
                  <span>AI Net Predicted Daily Demand:</span>
                  <span className="text-red-700">68.0 units/day</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-slate-600">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Validated against 180 days of historical Trichy district hospital transfusions.</span>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setShowExplanationModal(false)}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
