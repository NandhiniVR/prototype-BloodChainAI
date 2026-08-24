import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BloodGroup, Facility } from '../types';
import {
  AlertOctagon,
  TrendingUp,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Flame,
  Info,
  Grid
} from 'lucide-react';

export const ShortageRiskPage: React.FC = () => {
  const { facilities, setActiveTab, openExplanation, recommendations } = useApp();
  const [selectedCell, setSelectedCell] = useState<{ facility: Facility; group: BloodGroup; risk: string; count: number } | null>(null);

  const bloodGroups: BloodGroup[] = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];

  const riskCards = [
    {
      group: 'O-' as BloodGroup,
      status: 'CRITICAL',
      prob: 82,
      expectedShortage: 12,
      daysToShortage: 2,
      bg: 'bg-red-50 border-red-200 text-red-950',
      pill: 'bg-red-600 text-white',
      badge: 'border-red-300'
    },
    {
      group: 'AB-' as BloodGroup,
      status: 'CRITICAL',
      prob: 79,
      expectedShortage: 6,
      daysToShortage: 2,
      bg: 'bg-red-50 border-red-200 text-red-950',
      pill: 'bg-red-600 text-white',
      badge: 'border-red-300'
    },
    {
      group: 'O+' as BloodGroup,
      status: 'HIGH',
      prob: 71,
      expectedShortage: 9,
      daysToShortage: 3,
      bg: 'bg-orange-50 border-orange-200 text-orange-950',
      pill: 'bg-orange-600 text-white',
      badge: 'border-orange-300'
    },
    {
      group: 'A-' as BloodGroup,
      status: 'WARNING',
      prob: 58,
      expectedShortage: 5,
      daysToShortage: 4,
      bg: 'bg-amber-50 border-amber-200 text-amber-950',
      pill: 'bg-amber-600 text-white',
      badge: 'border-amber-300'
    },
    {
      group: 'B-' as BloodGroup,
      status: 'WARNING',
      prob: 54,
      expectedShortage: 4,
      daysToShortage: 4,
      bg: 'bg-amber-50 border-amber-200 text-amber-950',
      pill: 'bg-amber-600 text-white',
      badge: 'border-amber-300'
    },
    {
      group: 'A+' as BloodGroup,
      status: 'LOW (SAFE)',
      prob: 18,
      expectedShortage: 0,
      daysToShortage: 9,
      bg: 'bg-emerald-50 border-emerald-200 text-emerald-950',
      pill: 'bg-emerald-600 text-white',
      badge: 'border-emerald-300'
    },
    {
      group: 'AB+' as BloodGroup,
      status: 'LOW (SAFE)',
      prob: 14,
      expectedShortage: 0,
      daysToShortage: 10,
      bg: 'bg-emerald-50 border-emerald-200 text-emerald-950',
      pill: 'bg-emerald-600 text-white',
      badge: 'border-emerald-300'
    },
    {
      group: 'B+' as BloodGroup,
      status: 'LOW (SAFE)',
      prob: 12,
      expectedShortage: 0,
      daysToShortage: 12,
      bg: 'bg-emerald-50 border-emerald-200 text-emerald-950',
      pill: 'bg-emerald-600 text-white',
      badge: 'border-emerald-300'
    }
  ];

  // Helper to compute cell risk level for heatmap
  const getCellRisk = (facility: Facility, group: BloodGroup) => {
    const count = facility.inventory[group] || 0;
    const isCriticalFlag = facility.criticalGroups.includes(group);

    if (isCriticalFlag || (group.includes('-') && count < 4) || count < 6) {
      return { level: 'Critical', bg: 'bg-red-500 text-white', border: 'border-red-600', ring: 'ring-red-400' };
    }
    if ((group.includes('-') && count < 8) || count < 15) {
      return { level: 'High', bg: 'bg-orange-400 text-white', border: 'border-orange-500', ring: 'ring-orange-300' };
    }
    if (count < 25) {
      return { level: 'Watch', bg: 'bg-amber-300 text-amber-950', border: 'border-amber-400', ring: 'ring-amber-200' };
    }
    return { level: 'Safe', bg: 'bg-emerald-500 text-white', border: 'border-emerald-600', ring: 'ring-emerald-300' };
  };

  const hospitalsOnly = facilities.filter(f => f.type === 'HOSPITAL');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <AlertOctagon className="w-5 h-5 text-red-600" />
            <h2 className="text-xl font-bold text-slate-900">Predictive Shortage Intelligence</h2>
          </div>
          <p className="text-xs text-slate-500">
            Forward risk probability modeling across 8 blood groups and 10 network hospitals
          </p>
        </div>

        <button
          onClick={() => setActiveTab('redistribution')}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
        >
          <Sparkles className="w-4 h-4" />
          <span>Launch AI Redistribution Engine</span>
        </button>
      </div>

      {/* Top 8 Blood Group Risk Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
        {riskCards.map(c => (
          <div
            key={c.group}
            className={`p-4 rounded-2xl border ${c.bg} shadow-xs flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl font-black">{c.group}</span>
                <span className={`px-2.5 py-0.5 text-[10px] font-extrabold uppercase rounded-full ${c.pill}`}>
                  {c.status}
                </span>
              </div>
              <p className="text-xl font-extrabold">{c.prob}% <span className="text-xs font-medium opacity-80">shortage prob</span></p>
            </div>

            <div className="mt-3 pt-2.5 border-t border-black/10 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="opacity-75">Expected Deficit:</span>
                <span className="font-bold">{c.expectedShortage > 0 ? `-${c.expectedShortage} units` : 'None (Safe)'}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-75">Estimated Onset:</span>
                <span className="font-bold">{c.daysToShortage} days</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Shortage Risk Heatmap: Hospitals × Blood Groups */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <Grid className="w-5 h-5 text-slate-700" />
              <h3 className="font-bold text-slate-900 text-base">
                Regional Shortage Heatmap (10 Hospitals × 8 Blood Groups)
              </h3>
            </div>
            <p className="text-xs text-slate-500">
              Click any cell to inspect facility deficit and trigger direct replenishment
            </p>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-2 text-xs font-semibold">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-md bg-emerald-500"></span> Safe</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-md bg-amber-300"></span> Watch</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-md bg-orange-400"></span> High Risk</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-md bg-red-500"></span> Critical</span>
          </div>
        </div>

        {/* Heatmap Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-bold uppercase">
                <th className="pb-3 text-left pl-3">Hospital Facility</th>
                {bloodGroups.map(bg => (
                  <th key={bg} className="pb-3 text-center px-1">
                    {bg}
                  </th>
                ))}
                <th className="pb-3 text-right pr-3">Total Units</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {hospitalsOnly.map(hosp => (
                <tr key={hosp.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-2.5 pl-3 font-bold text-slate-900 text-left">
                    <div>
                      <span>{hosp.name}</span>
                      <span className="text-[10px] text-slate-400 block font-normal">{hosp.category}</span>
                    </div>
                  </td>
                  {bloodGroups.map(bg => {
                    const cellRisk = getCellRisk(hosp, bg);
                    const count = hosp.inventory[bg];
                    const isSelected = selectedCell?.facility.id === hosp.id && selectedCell?.group === bg;

                    return (
                      <td key={bg} className="py-2 text-center px-1">
                        <button
                          onClick={() => setSelectedCell({ facility: hosp, group: bg, risk: cellRisk.level, count })}
                          className={`w-10 h-8 rounded-lg font-bold text-xs transition-all flex items-center justify-center border ${cellRisk.bg} ${cellRisk.border} ${
                            isSelected ? 'ring-3 ring-slate-900 scale-105 shadow-md' : 'hover:scale-105'
                          }`}
                          title={`${hosp.name} - ${bg}: ${count} units (${cellRisk.level})`}
                        >
                          {count}
                        </button>
                      </td>
                    );
                  })}
                  <td className="py-2.5 pr-3 text-right font-extrabold text-slate-900">
                    {hosp.totalUnits} u
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected Cell Drill-down Panel */}
      {selectedCell && (
        <div className="bg-gradient-to-r from-slate-900 to-slate-950 text-white p-5 rounded-2xl border border-slate-800 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4 animate-in fade-in">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 text-xs font-bold bg-red-600 text-white rounded-full">
                {selectedCell.risk} Shortage Alert
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {selectedCell.facility.name}
              </span>
            </div>
            <h4 className="text-lg font-bold text-white mt-1">
              {selectedCell.facility.name} has only {selectedCell.count} units of {selectedCell.group}
            </h4>
            <p className="text-xs text-slate-300 mt-0.5">
              Predicted consumption indicates stockout in &lt; 36 hours. Proactive redistribution recommended.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSelectedCell(null)}
              className="px-3 py-2 text-xs font-semibold text-slate-400 hover:text-white"
            >
              Dismiss
            </button>
            <button
              onClick={() => setActiveTab('redistribution')}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-1.5"
            >
              <span>Transfer from Central Blood Bank</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
