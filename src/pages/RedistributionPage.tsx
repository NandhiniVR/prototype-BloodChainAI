import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TransferRecommendation } from '../types';
import {
  ArrowLeftRight,
  Sparkles,
  ShieldCheck,
  Check,
  X,
  Sliders,
  MapPin,
  Clock,
  Truck,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  TrendingUp,
  Activity
} from 'lucide-react';

export const RedistributionPage: React.FC = () => {
  const {
    recommendations,
    approveRecommendation,
    rejectRecommendation,
    modifyRecommendation,
    openExplanation,
    showToast
  } = useApp();

  const [modifyingRec, setModifyingRec] = useState<TransferRecommendation | null>(null);
  const [modifiedQty, setModifiedQty] = useState<number>(7);

  const [rejectingRec, setRejectingRec] = useState<TransferRecommendation | null>(null);
  const [rejectReason, setRejectReason] = useState<string>('Destination surgical schedule deferred');

  const pendingRecs = recommendations.filter(r => r.status === 'PENDING_APPROVAL');
  const pastRecs = recommendations.filter(r => r.status !== 'PENDING_APPROVAL');

  const handleModifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modifyingRec) return;
    modifyRecommendation(modifyingRec.id, modifiedQty);
    setModifyingRec(null);
  };

  const handleRejectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectingRec) return;
    rejectRecommendation(rejectingRec.id, rejectReason);
    setRejectingRec(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ArrowLeftRight className="w-5 h-5 text-red-600" />
            <h2 className="text-xl font-bold text-slate-900">AI Redistribution & Multi-Facility Optimization Engine</h2>
          </div>
          <p className="text-xs text-slate-500">
            Linear programming multi-objective route solver prioritizing FEFO expiry, proximity, and critical hospital deficits
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 bg-red-50 text-red-700 text-xs font-bold rounded-xl border border-red-200 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
            <span>{pendingRecs.length} Transfers Awaiting Sign-off</span>
          </span>
        </div>
      </div>

      {/* Human-in-the-loop Governance Callout */}
      <div className="bg-amber-500/10 border-l-4 border-amber-500 p-4 rounded-r-2xl flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-950 leading-relaxed">
          <strong className="font-bold">Medical Governance Protocol:</strong> BloodChain AI generates mathematically optimized candidate transfers to prevent stockouts and expiry. Authorized coordinators retain full operational authority to Approve, Modify quantities, or Reject with audit-logged rationale.
        </div>
      </div>

      {/* Transfer Recommendation Cards */}
      <div className="space-y-5">
        <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-red-600" />
          Active Proactive Transfer Recommendations
        </h3>

        {pendingRecs.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
            <h4 className="font-bold text-slate-900 text-base">All Recommendations Processed</h4>
            <p className="text-xs text-slate-500 mt-1">
              The regional supply network is currently in optimal equilibrium.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {pendingRecs.map(rec => (
              <div
                key={rec.id}
                className="bg-white rounded-2xl border-2 border-slate-200 hover:border-red-300 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
              >
                {/* Card Top */}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3 pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 text-xs font-black uppercase tracking-wider bg-red-600 text-white rounded-full">
                        {rec.urgency} DEFICIT
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-400">{rec.id}</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-900 border border-amber-200 rounded-full text-xs font-black">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>AI Score: {rec.aiScore}/100</span>
                    </div>
                  </div>

                  {/* Visual Node Route */}
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-4 flex items-center justify-between">
                    <div className="text-left max-w-[42%]">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                        Source Blood Bank
                      </span>
                      <p className="font-extrabold text-slate-900 text-sm leading-tight mt-0.5">
                        {rec.sourceName}
                      </p>
                      <span className="text-[11px] text-emerald-700 font-semibold mt-1 block">
                        ✓ Safe Surplus Verified
                      </span>
                    </div>

                    <div className="flex flex-col items-center px-2">
                      <div className="px-3 py-1 bg-red-600 text-white font-black text-xs rounded-full shadow-xs flex items-center gap-1">
                        <span>{rec.quantity} units {rec.bloodGroup}</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-500 mt-1 flex items-center gap-1">
                        <Truck className="w-3 h-3 text-slate-400" />
                        {rec.distanceKm} km ({rec.estimatedTransitMin}m)
                      </span>
                    </div>

                    <div className="text-right max-w-[42%]">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                        Destination Hospital
                      </span>
                      <p className="font-extrabold text-slate-900 text-sm leading-tight mt-0.5">
                        {rec.targetName}
                      </p>
                      <span className="text-[11px] text-red-600 font-semibold mt-1 block">
                        ⚠️ 48h Deficit Looming
                      </span>
                    </div>
                  </div>

                  {/* Clinical Reason */}
                  <div className="mb-4">
                    <span className="text-xs font-bold text-slate-700 block mb-1">Clinical Rationale:</span>
                    <p className="text-xs text-slate-600 bg-red-50/50 p-2.5 rounded-xl border border-red-100 font-medium">
                      "{rec.reason}"
                    </p>
                  </div>

                  {/* Multi-Factor Safety & Optimization Checklist */}
                  <div className="space-y-1.5 text-xs text-slate-600">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                      Algorithmic Validation Matrix
                    </span>
                    {rec.factors.map((f, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Action Buttons */}
                <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-2">
                  <button
                    onClick={() => openExplanation(rec)}
                    className="px-3 py-2 text-xs font-bold text-slate-700 hover:text-red-600 hover:bg-slate-200 rounded-xl transition-all flex items-center gap-1"
                  >
                    <HelpCircle className="w-4 h-4 text-slate-400" />
                    <span>Explain AI</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setRejectingRec(rec);
                        setRejectReason('Emergency case stabilized locally');
                      }}
                      className="px-3 py-2 text-xs font-bold text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-xl border border-slate-300 transition-colors"
                    >
                      Reject
                    </button>
                    <button
                      onClick={() => {
                        setModifyingRec(rec);
                        setModifiedQty(rec.quantity);
                      }}
                      className="px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200 rounded-xl border border-slate-300 transition-colors flex items-center gap-1"
                    >
                      <Sliders className="w-3.5 h-3.5" />
                      Modify
                    </button>
                    <button
                      onClick={() => approveRecommendation(rec.id)}
                      className="px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold text-xs rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-1.5"
                    >
                      <Check className="w-4 h-4" />
                      <span>Approve Transfer</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Historical / Approved Transfers Ledger */}
      {pastRecs.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-3">
          <h3 className="font-bold text-slate-900 text-base">Processed Redistribution Ledger</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase">
                  <th className="pb-2 pl-3">Transfer ID</th>
                  <th className="pb-2">Blood Group & Units</th>
                  <th className="pb-2">Source → Target</th>
                  <th className="pb-2">Distance</th>
                  <th className="pb-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {pastRecs.map(r => (
                  <tr key={r.id} className="hover:bg-slate-50">
                    <td className="py-2.5 pl-3 font-mono font-bold text-slate-900">{r.id}</td>
                    <td className="py-2.5 font-bold text-slate-900">
                      {r.quantity} units ({r.bloodGroup})
                    </td>
                    <td className="py-2.5 text-slate-700">
                      {r.sourceName} → {r.targetName}
                    </td>
                    <td className="py-2.5 text-slate-500">{r.distanceKm} km</td>
                    <td className="py-2.5">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        r.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {r.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modify Quantity Modal */}
      {modifyingRec && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-slate-200 overflow-hidden">
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-red-400" />
                <h3 className="font-bold text-base">Modify Transfer Quantity</h3>
              </div>
              <button onClick={() => setModifyingRec(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>
            <form onSubmit={handleModifySubmit} className="p-6 space-y-4 text-xs">
              <p className="text-slate-600">
                Adjust unit dispatch count for <strong className="text-slate-900">{modifyingRec.sourceName} → {modifyingRec.targetName}</strong> ({modifyingRec.bloodGroup}):
              </p>
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Quantity (Units)</label>
                <input
                  type="number"
                  min={1}
                  max={25}
                  value={modifiedQty}
                  onChange={e => setModifiedQty(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-base font-bold text-slate-900 outline-none"
                />
              </div>
              <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setModifyingRec(null)}
                  className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {rejectingRec && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-slate-200 overflow-hidden">
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <X className="w-5 h-5 text-red-400" />
                <h3 className="font-bold text-base">Decline AI Recommendation</h3>
              </div>
              <button onClick={() => setRejectingRec(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>
            <form onSubmit={handleRejectSubmit} className="p-6 space-y-4 text-xs">
              <p className="text-slate-600">
                Please specify the clinical reason for declining this recommendation to fine-tune future AI optimization:
              </p>
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Decline Reason</label>
                <select
                  value={rejectReason}
                  onChange={e => setRejectReason(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900 outline-none"
                >
                  <option value="Destination surgical schedule deferred">Destination surgical schedule deferred</option>
                  <option value="Local emergency donor drive already yielding units">Local emergency donor drive already yielding units</option>
                  <option value="Severe transit corridor congestion">Severe transit corridor congestion</option>
                  <option value="Alternative inter-hospital mutual aid active">Alternative inter-hospital mutual aid active</option>
                </select>
              </div>
              <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRejectingRec(null)}
                  className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl"
                >
                  Confirm Rejection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
