import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, ShieldCheck, Check, X, ArrowRight, Clock, MapPin, AlertCircle, Cpu } from 'lucide-react';

export const AIExplanationModal: React.FC = () => {
  const { explanationModal, closeExplanation, approveRecommendation, rejectRecommendation } = useApp();
  const { isOpen, recommendation: rec } = explanationModal;

  if (!isOpen || !rec) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-700 via-red-600 to-rose-700 p-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/15 rounded-xl backdrop-blur-md">
              <Sparkles className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 text-xs font-bold uppercase tracking-wider bg-amber-400/20 text-amber-200 rounded-full border border-amber-300/30">
                  Explainable AI (XAI)
                </span>
                <span className="text-xs text-red-100">AI Confidence: {rec.aiScore}%</span>
              </div>
              <h2 className="text-lg font-bold text-white mt-0.5">
                Why did AI recommend this redistribution?
              </h2>
            </div>
          </div>
          <button
            onClick={closeExplanation}
            className="p-1.5 rounded-lg text-red-200 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-700 text-sm">
          {/* Transfer Summary Pill */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <span className="text-xs font-semibold text-slate-500 uppercase">Source Provider</span>
              <p className="font-bold text-slate-900 text-base">{rec.sourceName}</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-red-50 border border-red-200 rounded-full text-red-700 font-bold text-xs">
              <span>{rec.quantity} units {rec.bloodGroup}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
            <div className="text-center md:text-right">
              <span className="text-xs font-semibold text-slate-500 uppercase">Destination (Trauma)</span>
              <p className="font-bold text-slate-900 text-base">{rec.targetName}</p>
            </div>
          </div>

          {/* Core Reasoning Step by Step */}
          <div>
            <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-red-600" />
              6-Step Optimization Decision Tree
            </h3>
            <div className="space-y-3">
              <div className="p-3.5 bg-red-50/70 rounded-xl border border-red-100 flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-red-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  1
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Deficit & Surging Demand Prediction</h4>
                  <p className="text-slate-600 mt-0.5">
                    Predicted 48h demand at {rec.targetName} is <strong className="text-slate-900">{rec.explanation.predictedDemand} units</strong>, while current active stock is only <strong className="text-slate-900">{rec.explanation.currentStock} units</strong>. Expected deficit: <strong className="text-red-700">-{rec.explanation.expectedDeficit} units</strong>.
                  </p>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-slate-700 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  2
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Safe Surplus Verification</h4>
                  <p className="text-slate-600 mt-0.5">
                    {rec.sourceName} holds <strong className="text-slate-900">{rec.explanation.sourceSurplus} units</strong> above its mandatory baseline safety threshold of 40 units. Transferring {rec.quantity} units incurs 0% shortage risk at source.
                  </p>
                </div>
              </div>

              <div className="p-3.5 bg-amber-50/70 rounded-xl border border-amber-200 flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-amber-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  3
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">FEFO (First-Expiry-First-Out) Prioritization</h4>
                  <p className="text-slate-600 mt-0.5">
                    {rec.explanation.fefoUnitsCount} units selected have an average expiry shelf life under 4.5 days. Prioritizing these units prevents blood wastage and spoilage.
                  </p>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-slate-700 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  4
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Cold-Chain & Transit Proximity</h4>
                  <p className="text-slate-600 mt-0.5">
                    Distance is <strong className="text-slate-900">{rec.distanceKm} km</strong> (Transit ETA: <strong className="text-slate-900">{rec.estimatedTransitMin} mins</strong>). Temperature integrity (+2°C to +6°C) is easily maintained without dry-ice reload.
                  </p>
                </div>
              </div>

              <div className="p-3.5 bg-emerald-50/70 rounded-xl border border-emerald-200 flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-emerald-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  5
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">Regional Optimization Score: {rec.aiScore}/100</h4>
                  <p className="text-slate-600 mt-0.5">
                    Evaluated 12 possible inter-hospital redistribution pairs. This route yields the highest patient safety index and lowest logistics latency.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mandatory Human Oversight Note */}
          <div className="bg-amber-50 border-l-4 border-amber-500 p-3.5 rounded-r-xl flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-900 leading-relaxed">
              <strong className="font-bold">Human-in-the-Loop Governance:</strong> BloodChain AI is an assistive decision-support engine. No blood dispatch occurs automatically without verified medical administrator sign-off.
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={() => {
              rejectRecommendation(rec.id, 'Administrator declined after XAI review');
              closeExplanation();
            }}
            className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-xl border border-slate-300 transition-colors"
          >
            Reject Transfer
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={closeExplanation}
              className="px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200 rounded-xl transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => {
                approveRecommendation(rec.id);
                closeExplanation();
              }}
              className="px-5 py-2 text-sm font-bold text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              Approve & Dispatch
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
