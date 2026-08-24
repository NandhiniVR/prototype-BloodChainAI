import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Database,
  TrendingUp,
  AlertOctagon,
  Clock,
  Layers,
  Cpu,
  Send,
  UserCheck,
  Truck,
  RefreshCw,
  Sparkles,
  X,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

export const AIWorkflowModal: React.FC = () => {
  const { workflowModalOpen, setWorkflowModalOpen } = useApp();

  if (!workflowModalOpen) return null;

  const steps = [
    {
      icon: <Database className="w-5 h-5 text-blue-500" />,
      title: '1. Historical Telemetry Ingestion',
      subtitle: 'Consumption, Surgeries, Trends',
      desc: 'Ingests live RFID refrigerator counts, historical consumption patterns, scheduled elective surgeries, and regional trauma baseline rates.'
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-indigo-500" />,
      title: '2. AI Demand Forecasting',
      subtitle: '1 to 14-day Horizon',
      desc: 'Ensemble ML model estimates future blood demand per group and per hospital with 94% confidence intervals and weather/weekend factors.'
    },
    {
      icon: <AlertOctagon className="w-5 h-5 text-red-500" />,
      title: '3. Shortage Risk Prediction',
      subtitle: 'Deficit Detection Ahead of Time',
      desc: 'Identifies projected deficits 48-72 hours prior to clinical failure, factoring emergency ICU spikes and trauma center triage loads.'
    },
    {
      icon: <Clock className="w-5 h-5 text-amber-500" />,
      title: '4. Expiry & Wastage Detection',
      subtitle: 'FEFO Algorithmic Auditing',
      desc: 'Monitors unit-level shelf life, flagging units expiring within 3-5 days before they become bio-hazard waste.'
    },
    {
      icon: <Layers className="w-5 h-5 text-purple-500" />,
      title: '5. Regional Surplus Analysis',
      subtitle: 'Safety Buffers & Availability',
      desc: 'Scans mother blood banks and surplus hospital inventories ensuring donor safety reserves (baseline buffer) remain strictly intact.'
    },
    {
      icon: <Cpu className="w-5 h-5 text-rose-600" />,
      title: '6. Multi-Objective Optimizer',
      subtitle: 'Linear Programming & Heuristics',
      desc: 'Balances shortest transit distance (km), highest FEFO utilization, lowest transfer cost, and quickest emergency relief.'
    },
    {
      icon: <Send className="w-5 h-5 text-emerald-500" />,
      title: '7. Actionable Recommendation',
      subtitle: 'Clear Step-by-Step Dispatch',
      desc: 'Generates transparent transfer proposals with AI Score (e.g. 94/100) and full XAI explainability metrics.'
    },
    {
      icon: <UserCheck className="w-5 h-5 text-red-600" />,
      title: '8. Human Medical Approval',
      subtitle: 'Mandatory Clinical Sign-off',
      desc: 'Regional coordinator or blood bank administrator reviews, modifies, or approves transfer with complete audit governance.'
    },
    {
      icon: <Truck className="w-5 h-5 text-teal-600" />,
      title: '9. Cold-Chain Dispatch & Tracking',
      subtitle: 'RFID & Temp Monitoring',
      desc: 'Monitors smart transport boxes (+2°C to +6°C) and verifies Green Corridor delivery between source and destination.'
    },
    {
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />,
      title: '10. Automated Inventory Reconciliation',
      subtitle: 'Real-time System Update',
      desc: 'Instant decrement at source, increment at destination, and auto-logging to provincial blood registries.'
    },
    {
      icon: <RefreshCw className="w-5 h-5 text-cyan-600" />,
      title: '11. Continuous Model Learning',
      subtitle: 'Feedback Loop Reinforcement',
      desc: 'Simulated outcomes and actual surgical usage update regional weightings to improve future forecast accuracy.'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-slate-900 p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-red-600/20 text-red-400 rounded-xl border border-red-500/30">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">
                BloodChain AI Architecture & Decision Pipeline
              </h2>
              <p className="text-xs text-slate-400">
                End-to-end intelligence cycle: From raw telemetry to proactive redistribution & learning
              </p>
            </div>
          </div>
          <button
            onClick={() => setWorkflowModalOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Pipeline view */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {steps.map((s, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-red-200 hover:shadow-md transition-all flex items-start gap-3.5"
              >
                <div className="p-2.5 bg-white rounded-xl border border-slate-200 shadow-sm shrink-0">
                  {s.icon}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-slate-900 text-sm">{s.title}</span>
                  </div>
                  <span className="text-xs font-semibold text-red-600 block mb-1">
                    {s.subtitle}
                  </span>
                  <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-red-50 to-rose-50 border border-red-200 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-red-600 animate-ping"></div>
              <p className="text-xs font-medium text-red-950">
                <strong>Core Distinction:</strong> Traditional blood banks react after a code blue shortage occurs. BloodChain AI forecasts demand 48-72h in advance and autonomously recommends optimized redistribution before critical shortages impact surgery schedules.
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={() => setWorkflowModalOpen(false)}
            className="px-5 py-2 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors"
          >
            Close Pipeline Guide
          </button>
        </div>
      </div>
    </div>
  );
};
