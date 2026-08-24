import React from 'react';
import { useApp } from '../context/AppContext';
import { RegionalSupplyMap } from '../components/map/RegionalSupplyMap';
import { BLOOD_GROUP_OVERVIEWS } from '../data/mockData';
import {
  Droplets,
  AlertOctagon,
  Clock,
  TrendingUp,
  Flame,
  Building2,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Sparkles,
  ShieldCheck,
  Check,
  X,
  HelpCircle,
  Eye,
  Activity,
  ArrowRight
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const {
    recommendations,
    approveRecommendation,
    rejectRecommendation,
    openExplanation,
    setActiveTab
  } = useApp();

  const pendingRecs = recommendations.filter(r => r.status === 'PENDING_APPROVAL');

  const kpis = [
    {
      title: 'Total Blood Units',
      value: '2,846',
      unit: 'units',
      trend: '+4.2% vs yesterday',
      trendType: 'positive',
      icon: <Droplets className="w-5 h-5 text-red-600" />,
      bg: 'bg-red-50 text-red-700 border-red-200'
    },
    {
      title: 'Critical Blood Groups',
      value: '3',
      unit: 'groups (O-, AB-, O+)',
      trend: 'Immediate action needed',
      trendType: 'critical',
      icon: <AlertOctagon className="w-5 h-5 text-rose-600" />,
      bg: 'bg-rose-50 text-rose-700 border-rose-200'
    },
    {
      title: 'Units at Expiry Risk',
      value: '87',
      unit: 'within 5 days',
      trend: 'FEFO flagged for dispatch',
      trendType: 'warning',
      icon: <Clock className="w-5 h-5 text-amber-600" />,
      bg: 'bg-amber-50 text-amber-700 border-amber-200'
    },
    {
      title: 'Predicted Shortages',
      value: '6',
      unit: 'within 72h window',
      trend: 'AI auto-preventing 4',
      trendType: 'critical',
      icon: <TrendingUp className="w-5 h-5 text-orange-600" />,
      bg: 'bg-orange-50 text-orange-700 border-orange-200'
    },
    {
      title: 'Emergency Requests',
      value: '2',
      unit: 'active code trauma',
      trend: 'NH-45 transit underway',
      trendType: 'critical',
      icon: <Flame className="w-5 h-5 text-red-600" />,
      bg: 'bg-red-50 text-red-700 border-red-200'
    },
    {
      title: 'Network Hospitals',
      value: '18',
      unit: 'active facilities',
      trend: '100% cold-chain synced',
      trendType: 'positive',
      icon: <Building2 className="w-5 h-5 text-blue-600" />,
      bg: 'bg-blue-50 text-blue-700 border-blue-200'
    }
  ];

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case 'CRITICAL':
        return 'bg-red-100 text-red-800 border-red-200 font-extrabold';
      case 'HIGH':
        return 'bg-orange-100 text-orange-800 border-orange-200 font-bold';
      case 'WARNING':
        return 'bg-amber-100 text-amber-800 border-amber-200 font-bold';
      default:
        return 'bg-emerald-100 text-emerald-800 border-emerald-200 font-semibold';
    }
  };

  const getTrendIcon = (trend: string) => {
    if (trend === 'UP') return <ArrowUpRight className="w-4 h-4 text-red-600 inline" />;
    if (trend === 'DOWN') return <ArrowDownRight className="w-4 h-4 text-emerald-600 inline" />;
    return <Minus className="w-4 h-4 text-slate-400 inline" />;
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Alert / Value Prop */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl p-5 border border-slate-800 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 text-[10px] font-extrabold tracking-wider uppercase bg-red-600 text-white rounded-full">
              Predictive Intelligence Active
            </span>
            <span className="text-xs text-slate-400">Trichy Regional Command Mesh</span>
          </div>
          <h2 className="text-xl font-bold mt-1 text-white">
            Proactive Blood Redistribution & Demand Intelligence
          </h2>
          <p className="text-xs text-slate-300 mt-0.5">
            AI predicts next 72-hour hospital consumption deficits and recommends optimal inter-facility redistributions.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setActiveTab('simulator')}
            className="px-3.5 py-2 text-xs font-bold text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition-all flex items-center gap-1.5"
          >
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            Emergency Twin
          </button>
          <button
            onClick={() => setActiveTab('forecast')}
            className="px-4 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-md transition-all flex items-center gap-1.5"
          >
            <TrendingUp className="w-3.5 h-3.5" />
            View AI Forecast
          </button>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {kpis.map((kpi, idx) => (
          <div
            key={idx}
            className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">{kpi.title}</span>
              <div className="p-1.5 rounded-xl bg-slate-50 border border-slate-100">{kpi.icon}</div>
            </div>
            <div className="my-2">
              <p className="text-2xl font-black text-slate-900 tracking-tight">{kpi.value}</p>
              <p className="text-[11px] text-slate-500">{kpi.unit}</p>
            </div>
            <div className="pt-2 border-t border-slate-100 text-[10px] font-medium text-slate-600">
              {kpi.trend}
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid: Inventory Overview & Action Center */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Section A: Blood Inventory Overview */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base">Blood Inventory & Demand Risk</h3>
                <p className="text-xs text-slate-500">Live regional on-hand vs 3-day projected consumption</p>
              </div>
              <button
                onClick={() => setActiveTab('forecast')}
                className="px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl border border-red-200 transition-colors flex items-center gap-1"
              >
                <span>View AI Forecast</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                    <th className="pb-3 pl-2">Blood Group</th>
                    <th className="pb-3 text-right">Available</th>
                    <th className="pb-3 text-right">3-Day Demand</th>
                    <th className="pb-3 text-center">Shortage Risk</th>
                    <th className="pb-3 text-center">Trend</th>
                    <th className="pb-3 text-right pr-2">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {BLOOD_GROUP_OVERVIEWS.map(item => (
                    <tr key={item.bloodGroup} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2.5 pl-2">
                        <div className="flex items-center gap-2">
                          <span className="w-7 h-7 rounded-lg bg-red-50 text-red-700 font-extrabold flex items-center justify-center border border-red-200">
                            {item.bloodGroup}
                          </span>
                          <span className="font-bold text-slate-900">{item.bloodGroup}</span>
                        </div>
                      </td>
                      <td className="py-2.5 text-right font-bold text-slate-900">
                        {item.available} <span className="text-slate-400 font-normal">units</span>
                      </td>
                      <td className="py-2.5 text-right font-semibold text-slate-700">
                        {item.threeDayDemand} <span className="text-slate-400 font-normal">units</span>
                      </td>
                      <td className="py-2.5 text-center">
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] border ${getRiskBadge(item.risk)}`}>
                          {item.risk} ({item.shortageProbability}%)
                        </span>
                      </td>
                      <td className="py-2.5 text-center font-bold">
                        <span className="inline-flex items-center gap-0.5">
                          {getTrendIcon(item.trend)}
                          <span className="text-slate-600">{item.trend}</span>
                        </span>
                      </td>
                      <td className="py-2.5 text-right pr-2">
                        <button
                          onClick={() => setActiveTab('shortage-risk')}
                          className="text-xs font-semibold text-red-600 hover:text-red-700 hover:underline"
                        >
                          Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Critical shortage threshold: &lt; 3 days safe buffer</span>
            <span className="font-semibold text-slate-700">FEFO Policy Active (Earliest Expiry First)</span>
          </div>
        </div>

        {/* Section C: AI Action Center */}
        <div className="lg:col-span-5 bg-gradient-to-br from-white via-red-50/20 to-white rounded-2xl border border-red-200 shadow-sm p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-xl bg-red-600 text-white shadow-xs">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">AI ACTION CENTER</h3>
                  <p className="text-xs text-slate-500">Proactive redistribution recommendations</p>
                </div>
              </div>
              <span className="px-2.5 py-0.5 bg-red-100 text-red-800 text-xs font-bold rounded-full border border-red-200">
                {pendingRecs.length} Actionable
              </span>
            </div>

            {/* Mandatory Human In The Loop Notice */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 mb-4 flex items-center gap-2 text-xs text-amber-900 font-medium">
              <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
              <span>
                <strong>Human Approval Required:</strong> AI recommendations require authorized medical sign-off.
              </span>
            </div>

            {/* Recommendations List */}
            <div className="space-y-3.5">
              {pendingRecs.slice(0, 2).map((rec, idx) => (
                <div
                  key={rec.id}
                  className="bg-white p-4 rounded-xl border border-slate-200 hover:border-red-300 transition-all shadow-xs"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-red-700 uppercase tracking-wider">
                      Recommendation #{idx + 1}
                    </span>
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-800 text-[10px] font-extrabold rounded-md">
                      AI Score: {rec.aiScore}/100
                    </span>
                  </div>

                  <p className="font-bold text-slate-900 text-xs sm:text-sm">
                    Transfer {rec.quantity} {rec.bloodGroup} units from <span className="text-red-700">{rec.sourceName}</span> → <span className="text-slate-900 font-extrabold">{rec.targetName}</span>
                  </p>

                  <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100 mt-2 text-xs text-slate-600">
                    <strong className="text-slate-800 font-semibold">Reason:</strong> {rec.reason}
                  </div>

                  <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-100">
                    <button
                      onClick={() => openExplanation(rec)}
                      className="text-xs font-bold text-slate-700 hover:text-red-600 flex items-center gap-1"
                    >
                      <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
                      <span>Why AI Picked This?</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => rejectRecommendation(rec.id, 'Dismissed from dashboard')}
                        className="px-2.5 py-1 text-xs font-semibold text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => approveRecommendation(rec.id)}
                        className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-lg shadow-xs transition-colors flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Approve</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200">
            <button
              onClick={() => setActiveTab('redistribution')}
              className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5"
            >
              <span>Open AI Redistribution Optimizer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Section B: Interactive Regional Supply Map */}
      <div>
        <RegionalSupplyMap />
      </div>
    </div>
  );
};
