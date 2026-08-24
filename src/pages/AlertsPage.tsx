import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AlertItem } from '../types';
import {
  Bell,
  AlertOctagon,
  AlertTriangle,
  Info,
  CheckCircle2,
  Check,
  UserCheck,
  Filter,
  Clock,
  MapPin,
  Sparkles,
  X
} from 'lucide-react';

export const AlertsPage: React.FC = () => {
  const { alerts, acknowledgeAlert, assignAlert, resolveAlert, showToast } = useApp();
  const [filterSeverity, setFilterSeverity] = useState<string>('ALL');
  const [assigningAlertId, setAssigningAlertId] = useState<string | null>(null);
  const [assigneeName, setAssigneeName] = useState<string>('Dr. S. Karthik (Regional IT Officer)');

  const filteredAlerts = alerts.filter(a => {
    if (filterSeverity === 'ALL') return true;
    return a.severity === filterSeverity;
  });

  const handleAssignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assigningAlertId) return;
    assignAlert(assigningAlertId, assigneeName);
    setAssigningAlertId(null);
  };

  const getSeverityBadge = (severity: AlertItem['severity']) => {
    switch (severity) {
      case 'CRITICAL':
        return {
          icon: <AlertOctagon className="w-4 h-4 text-red-600" />,
          badge: 'bg-red-100 text-red-800 border-red-200 font-extrabold',
          border: 'border-l-4 border-red-600 bg-red-50/20'
        };
      case 'WARNING':
        return {
          icon: <AlertTriangle className="w-4 h-4 text-amber-600" />,
          badge: 'bg-amber-100 text-amber-800 border-amber-200 font-bold',
          border: 'border-l-4 border-amber-500 bg-amber-50/20'
        };
      case 'ATTENTION':
        return {
          icon: <Info className="w-4 h-4 text-blue-600" />,
          badge: 'bg-blue-100 text-blue-800 border-blue-200 font-semibold',
          border: 'border-l-4 border-blue-500 bg-blue-50/20'
        };
      default:
        return {
          icon: <CheckCircle2 className="w-4 h-4 text-emerald-600" />,
          badge: 'bg-emerald-100 text-emerald-800 border-emerald-200 font-semibold',
          border: 'border-l-4 border-emerald-500 bg-emerald-50/20'
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-red-600" />
            <h2 className="text-xl font-bold text-slate-900">Regional Incident & Alerts Command Center</h2>
          </div>
          <p className="text-xs text-slate-500">
            Real-time shortage warnings, cold-chain anomalies, and automated escalation workflows
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-red-100 text-red-800 font-bold text-xs rounded-xl border border-red-200">
            {alerts.filter(a => a.status === 'ACTIVE').length} Active Alerts
          </span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs font-bold">
        <div className="flex items-center gap-1">
          <button
            onClick={() => setFilterSeverity('ALL')}
            className={`px-3.5 py-1.5 rounded-xl transition-all ${
              filterSeverity === 'ALL' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            All Incidents ({alerts.length})
          </button>
          <button
            onClick={() => setFilterSeverity('CRITICAL')}
            className={`px-3.5 py-1.5 rounded-xl transition-all ${
              filterSeverity === 'CRITICAL' ? 'bg-red-600 text-white' : 'text-red-700 hover:bg-red-50'
            }`}
          >
            🔴 Critical ({alerts.filter(a => a.severity === 'CRITICAL').length})
          </button>
          <button
            onClick={() => setFilterSeverity('WARNING')}
            className={`px-3.5 py-1.5 rounded-xl transition-all ${
              filterSeverity === 'WARNING' ? 'bg-amber-600 text-white' : 'text-amber-700 hover:bg-amber-50'
            }`}
          >
            🟠 Warning ({alerts.filter(a => a.severity === 'WARNING').length})
          </button>
          <button
            onClick={() => setFilterSeverity('ATTENTION')}
            className={`px-3.5 py-1.5 rounded-xl transition-all ${
              filterSeverity === 'ATTENTION' ? 'bg-blue-600 text-white' : 'text-blue-700 hover:bg-blue-50'
            }`}
          >
            🟡 Attention ({alerts.filter(a => a.severity === 'ATTENTION').length})
          </button>
          <button
            onClick={() => setFilterSeverity('RESOLVED')}
            className={`px-3.5 py-1.5 rounded-xl transition-all ${
              filterSeverity === 'RESOLVED' ? 'bg-emerald-600 text-white' : 'text-emerald-700 hover:bg-emerald-50'
            }`}
          >
            🟢 Resolved ({alerts.filter(a => a.severity === 'RESOLVED').length})
          </button>
        </div>
      </div>

      {/* Alerts Feed */}
      <div className="space-y-3.5">
        {filteredAlerts.map(alert => {
          const style = getSeverityBadge(alert.severity);

          return (
            <div
              key={alert.id}
              className={`p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${style.border}`}
            >
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase border flex items-center gap-1 ${style.badge}`}>
                    {style.icon}
                    <span>{alert.severity}</span>
                  </span>

                  <span className="text-xs text-slate-400 font-mono">
                    <Clock className="w-3 h-3 inline mr-1" />
                    {alert.timestamp}
                  </span>

                  <span className="text-xs font-semibold text-slate-600 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {alert.location}
                  </span>

                  {alert.status === 'ASSIGNED' && (
                    <span className="px-2 py-0.5 bg-purple-50 text-purple-700 border border-purple-200 text-[10px] font-bold rounded-full">
                      Assigned: {alert.assignedTo}
                    </span>
                  )}
                </div>

                <h4 className="font-bold text-slate-900 text-base">{alert.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{alert.description}</p>

                {alert.actionRequired && (
                  <div className="text-xs text-slate-800 bg-slate-50 p-2 rounded-lg border border-slate-100 font-medium">
                    <strong>Recommended Action:</strong> {alert.actionRequired}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100 w-full md:w-auto justify-end">
                {alert.status === 'ACTIVE' && (
                  <button
                    onClick={() => acknowledgeAlert(alert.id)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors"
                  >
                    Acknowledge
                  </button>
                )}

                {alert.status !== 'RESOLVED' && (
                  <button
                    onClick={() => setAssigningAlertId(alert.id)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors flex items-center gap-1"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Assign</span>
                  </button>
                )}

                {alert.status !== 'RESOLVED' ? (
                  <button
                    onClick={() => resolveAlert(alert.id)}
                    className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Resolve</span>
                  </button>
                ) : (
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-xl border border-emerald-200">
                    ✓ Resolved
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Assign Staff Modal */}
      {assigningAlertId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-slate-200 overflow-hidden">
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-base">Assign Incident to Coordinator</h3>
              <button onClick={() => setAssigningAlertId(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>
            <form onSubmit={handleAssignSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Select Lead Responder</label>
                <select
                  value={assigneeName}
                  onChange={e => setAssigneeName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900 outline-none"
                >
                  <option value="Dr. S. Karthik (Regional IT Officer)">Dr. S. Karthik (Regional IT Officer)</option>
                  <option value="Nurse Mary P. (Regional Dispatch Lead)">Nurse Mary P. (Regional Dispatch Lead)</option>
                  <option value="Capt. R. Ananthi (108 Trauma Command)">Capt. R. Ananthi (108 Trauma Command)</option>
                  <option value="S. Selvaraj (Central Blood Bank Lead)">S. Selvaraj (Central Blood Bank Lead)</option>
                </select>
              </div>
              <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAssigningAlertId(null)}
                  className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl"
                >
                  Confirm Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
