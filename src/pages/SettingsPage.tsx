import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Settings,
  Shield,
  Sliders,
  Bell,
  Users,
  Database,
  History,
  Check,
  Building2,
  Lock,
  Cpu,
  RefreshCw
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { auditLogs, showToast, userName, userRole } = useApp();
  const [activeSubTab, setActiveSubTab] = useState<'THRESHOLDS' | 'PROFILES' | 'MODEL' | 'AUDIT'>('THRESHOLDS');

  // Safety stock thresholds
  const [oNegThreshold, setONegThreshold] = useState(15);
  const [oPosThreshold, setOPosThreshold] = useState(40);
  const [aPosThreshold, setAPosThreshold] = useState(35);
  const [abNegThreshold, setAbNegThreshold] = useState(10);
  const [fefoDaysThreshold, setFefoDaysThreshold] = useState(5);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('✓ Safety thresholds & model parameters updated across all 15 nodes!', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-red-600" />
            <h2 className="text-xl font-bold text-slate-900">System Configuration & Governance</h2>
          </div>
          <p className="text-xs text-slate-500">
            Safety stock buffers, linear optimization weights, facility registry, and immutable audit logs
          </p>
        </div>

        <span className="text-xs font-mono text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200">
          Node ID: TN-TRICHY-MESH-01
        </span>
      </div>

      {/* Sub-navigation */}
      <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs text-xs font-bold">
        <button
          onClick={() => setActiveSubTab('THRESHOLDS')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeSubTab === 'THRESHOLDS' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Sliders className="w-3.5 h-3.5 inline mr-1.5" />
          Safety Buffers
        </button>
        <button
          onClick={() => setActiveSubTab('PROFILES')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeSubTab === 'PROFILES' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Building2 className="w-3.5 h-3.5 inline mr-1.5" />
          Facility Profiles
        </button>
        <button
          onClick={() => setActiveSubTab('MODEL')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeSubTab === 'MODEL' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Cpu className="w-3.5 h-3.5 inline mr-1.5" />
          Optimization Hyperparameters
        </button>
        <button
          onClick={() => setActiveSubTab('AUDIT')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeSubTab === 'AUDIT' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <History className="w-3.5 h-3.5 inline mr-1.5" />
          Immutable Audit Logs ({auditLogs.length})
        </button>
      </div>

      {/* Tab 1: Safety Stock Thresholds */}
      {activeSubTab === 'THRESHOLDS' && (
        <form onSubmit={handleSaveSettings} className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Regional Safety Reserve Thresholds</h3>
            <p className="text-xs text-slate-500">
              Minimum mandatory blood units that must remain in mother blood banks before surplus can be redistributed
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                O- Minimum Safety Buffer
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={oNegThreshold}
                  onChange={e => setONegThreshold(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-900 outline-none"
                />
                <span className="text-xs font-semibold text-slate-500">units</span>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                O+ Minimum Safety Buffer
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={oPosThreshold}
                  onChange={e => setOPosThreshold(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-900 outline-none"
                />
                <span className="text-xs font-semibold text-slate-500">units</span>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                A+ Minimum Safety Buffer
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={aPosThreshold}
                  onChange={e => setAPosThreshold(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-900 outline-none"
                />
                <span className="text-xs font-semibold text-slate-500">units</span>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                FEFO Expiry Alert Trigger
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={fefoDaysThreshold}
                  onChange={e => setFefoDaysThreshold(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-sm font-bold text-slate-900 outline-none"
                />
                <span className="text-xs font-semibold text-slate-500">days</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Save Configuration</span>
            </button>
          </div>
        </form>
      )}

      {/* Tab 2: Facility Profiles */}
      {activeSubTab === 'PROFILES' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-base">Connected Nodes Registry (15 Facilities)</h3>
              <p className="text-xs text-slate-500">Trichy Regional Health Directorate Authorized Facilities</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">Trichy Government Hospital</span>
                <span className="px-2 py-0.5 bg-red-100 text-red-800 text-[10px] font-bold rounded-full">Level 1 Trauma</span>
              </div>
              <p className="text-xs text-slate-600">Collector Office Road, Cantonment, Tiruchirappalli</p>
              <div className="text-[11px] text-slate-500 flex justify-between pt-2 border-t border-slate-200">
                <span>EHR Integration: HL7 / FHIR Active</span>
                <span className="text-emerald-600 font-bold">● Connected</span>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">District Central Blood Bank</span>
                <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] font-bold rounded-full">Mother Blood Bank</span>
              </div>
              <p className="text-xs text-slate-600">Collectorate Complex, Cantonment, Trichy</p>
              <div className="text-[11px] text-slate-500 flex justify-between pt-2 border-t border-slate-200">
                <span>RFID Refrigerator Telemetry: Active</span>
                <span className="text-emerald-600 font-bold">● Connected</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Model Hyperparameters */}
      {activeSubTab === 'MODEL' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Linear Programming & ML Hyperparameters</h3>
            <p className="text-xs text-slate-500">Weight coefficients used by the multi-objective optimization engine</p>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center">
              <div>
                <strong className="text-slate-900">Transit Distance Penalty Coefficient (w_dist):</strong>
                <p className="text-slate-500 text-[11px]">Penalizes candidate routes exceeding 10 km cold-chain radius.</p>
              </div>
              <span className="font-mono font-bold text-slate-900 text-sm">0.35</span>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center">
              <div>
                <strong className="text-slate-900">FEFO Expiry Urgency Multiplier (w_fefo):</strong>
                <p className="text-slate-500 text-[11px]">Increases dispatch priority for units expiring within 3 days.</p>
              </div>
              <span className="font-mono font-bold text-slate-900 text-sm">0.85</span>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center">
              <div>
                <strong className="text-slate-900">Emergency Deficit Weight (w_shortage):</strong>
                <p className="text-slate-500 text-[11px]">Prioritizes high-volume trauma hospital deficits over elective queues.</p>
              </div>
              <span className="font-mono font-bold text-slate-900 text-sm">1.20</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Immutable Audit Logs */}
      {activeSubTab === 'AUDIT' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <History className="w-4 h-4 text-slate-500" />
              <h3 className="font-bold text-slate-900 text-sm">Governance & Activity Trail</h3>
            </div>
            <span className="text-xs text-slate-500">Cryptographically Chained Audit Ledger</span>
          </div>

          <div className="divide-y divide-slate-100 text-xs">
            {auditLogs.map(log => (
              <div key={log.id} className="p-4 hover:bg-slate-50/80 transition-colors flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-slate-900 text-white">
                      {log.type}
                    </span>
                    <span className="font-bold text-slate-900">{log.action}</span>
                    <span className="text-slate-400 font-mono text-[11px]">{log.timestamp}</span>
                  </div>
                  <p className="text-slate-600 leading-snug">{log.details}</p>
                </div>
                <span className="text-slate-500 text-[11px] font-semibold shrink-0 bg-slate-100 px-2.5 py-1 rounded-lg">
                  {log.user}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
