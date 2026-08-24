import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SIMULATION_SCENARIOS } from '../data/mockData';
import { BloodGroup } from '../types';
import {
  Flame,
  Car,
  Building2,
  PartyPopper,
  Bug,
  Sliders,
  Play,
  RotateCcw,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Truck,
  Users,
  Activity,
  Zap,
  AlertTriangle
} from 'lucide-react';

export const EmergencySimulatorPage: React.FC = () => {
  const {
    activeSimulation,
    simulationResults,
    isSimulating,
    runSimulation,
    resetSimulation,
    approveRecommendation,
    createDonorCampaign,
    setActiveTab,
    showToast
  } = useApp();

  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(SIMULATION_SCENARIOS[0].id);
  const [isCustom, setIsCustom] = useState<boolean>(false);
  const [customPatients, setCustomPatients] = useState<number>(35);
  const [customHours, setCustomHours] = useState<number>(18);
  const [customName, setCustomName] = useState<string>('Train Derailment at Golden Rock Junction');

  const selectedScenario = SIMULATION_SCENARIOS.find(s => s.id === selectedScenarioId) || SIMULATION_SCENARIOS[0];

  const handleRun = () => {
    runSimulation(selectedScenarioId, isCustom ? customPatients : undefined, isCustom ? customHours : undefined);
  };

  const handleExecuteAll = () => {
    // Automatically trigger mitigation
    createDonorCampaign('O-', 50, `Emergency surge response for ${selectedScenario.name}`);
    showToast('✓ AI Emergency Response Plan Executed: Transfers authorized & donor beacons sent!', 'success');
  };

  const getScenarioIcon = (id: string) => {
    switch (id) {
      case 'sc-1': return <Car className="w-5 h-5" />;
      case 'sc-2': return <Building2 className="w-5 h-5" />;
      case 'sc-3': return <PartyPopper className="w-5 h-5" />;
      case 'sc-4': return <Bug className="w-5 h-5" />;
      default: return <Flame className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-red-600" />
            <h2 className="text-xl font-bold text-slate-900">Emergency Digital Twin & Shock Simulator</h2>
          </div>
          <p className="text-xs text-slate-500">
            Simulate demand shocks before they happen to stress-test regional resilience and generate automated response plans
          </p>
        </div>

        {activeSimulation && (
          <button
            onClick={resetSimulation}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Baseline Simulation</span>
          </button>
        )}
      </div>

      {/* Scenario Selection Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {SIMULATION_SCENARIOS.map(sc => {
          const isSelected = !isCustom && selectedScenarioId === sc.id;
          return (
            <button
              key={sc.id}
              onClick={() => {
                setSelectedScenarioId(sc.id);
                setIsCustom(false);
              }}
              className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                isSelected
                  ? 'bg-red-50 border-red-500 ring-2 ring-red-400 shadow-sm'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-xl ${isSelected ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
                  {getScenarioIcon(sc.id)}
                </div>
                <span className="text-[10px] font-bold text-slate-400">{sc.durationHours}h Shock</span>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{sc.name}</h4>
                <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{sc.description}</p>
              </div>
            </button>
          );
        })}

        {/* Custom Scenario Button */}
        <button
          onClick={() => setIsCustom(true)}
          className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
            isCustom
              ? 'bg-red-50 border-red-500 ring-2 ring-red-400 shadow-sm'
              : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className={`p-2 rounded-xl ${isCustom ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
              <Sliders className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold text-slate-400">Custom</span>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-xs sm:text-sm">Custom Shock Event</h4>
            <p className="text-[11px] text-slate-500 mt-1">Configure patients, duration & epicenter</p>
          </div>
        </button>
      </div>

      {/* Scenario Control Panel */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 text-xs font-bold bg-slate-900 text-white rounded-full">
                Active Scenario Profile
              </span>
              <span className="text-xs font-semibold text-red-600">
                Epicenter: {isCustom ? 'Trichy Government Hospital' : selectedScenario.epicenter}
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              {isCustom ? customName : selectedScenario.name}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isCustom
                ? 'Configurable multi-casualty demand surge model across all regional trauma facilities.'
                : selectedScenario.description}
            </p>
          </div>

          {/* Sliders / Inputs */}
          <div className="flex flex-wrap items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
                Expected Trauma Casualties
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  disabled={!isCustom}
                  value={isCustom ? customPatients : selectedScenario.expectedPatients}
                  onChange={e => setCustomPatients(Number(e.target.value))}
                  className="w-20 px-2 py-1 bg-white border border-slate-300 rounded-lg text-sm font-bold text-slate-900 text-center"
                />
                <span className="text-xs text-slate-600">patients</span>
              </div>
            </div>

            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase block mb-1">
                Surge Duration
              </span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  disabled={!isCustom}
                  value={isCustom ? customHours : selectedScenario.durationHours}
                  onChange={e => setCustomHours(Number(e.target.value))}
                  className="w-20 px-2 py-1 bg-white border border-slate-300 rounded-lg text-sm font-bold text-slate-900 text-center"
                />
                <span className="text-xs text-slate-600">hours</span>
              </div>
            </div>

            <button
              onClick={handleRun}
              disabled={isSimulating}
              className="px-6 py-2.5 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-700 hover:to-rose-800 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {isSimulating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Computing Shock Twin...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white" />
                  <span>RUN SIMULATION</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Simulation Results & Before/After Comparison */}
      {simulationResults && (
        <div className="space-y-6 animate-in fade-in">
          {/* Before vs After Risk Shift */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-slate-900 text-base">
                  Demand Shock Impact: Before vs After Simulation
                </h3>
                <p className="text-xs text-slate-500">
                  Regional shortage probability escalation across critical blood groups
                </p>
              </div>
              <span className="px-3 py-1 bg-red-100 text-red-800 font-extrabold text-xs rounded-full border border-red-200">
                +{simulationResults.deficitIncrease} units sudden demand surge
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {selectedScenario.affectedGroups.map(ag => (
                <div key={ag.group} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-black text-slate-900">{ag.group} Shortage Risk</span>
                    <span className="text-xs font-bold text-red-600">+{ag.surgeUnits} units needed</span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div>
                      <div className="flex justify-between text-slate-500 font-medium mb-1">
                        <span>Before Shock:</span>
                        <span className="font-bold text-slate-700">{ag.preRisk}%</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${ag.preRisk}%` }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-red-700 font-bold mb-1">
                        <span>After Shock:</span>
                        <span>{ag.postRisk}% CRITICAL</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                        <div className="bg-red-600 h-full rounded-full transition-all duration-1000" style={{ width: `${ag.postRisk}%` }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Response Plan */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-white rounded-2xl border border-slate-800 shadow-xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-red-600 text-white rounded-xl shadow-md">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider bg-red-500/20 text-red-300 rounded-full border border-red-500/30">
                      Automated Incident Response Plan
                    </span>
                    <span className="text-xs text-slate-400">Optimization Confidence: 96%</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mt-0.5">
                    AI Mitigation Strategy & Dispatch Protocol
                  </h3>
                </div>
              </div>

              <button
                onClick={handleExecuteAll}
                className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow-lg transition-all flex items-center gap-2 shrink-0"
              >
                <Zap className="w-4 h-4 fill-white" />
                <span>Authorize Full Response Plan</span>
              </button>
            </div>

            {/* Step list */}
            <div className="space-y-3">
              {simulationResults.actions.map((action, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700/60 hover:bg-slate-800 hover:border-red-500/40 transition-all flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-red-600 text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-slate-100">{action}</p>
                      <span className="text-[11px] text-slate-400 mt-0.5 block">
                        Cold-chain verified • Priority Route Clearance Active
                      </span>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg text-[11px] font-bold shrink-0">
                    Ready to Dispatch
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
