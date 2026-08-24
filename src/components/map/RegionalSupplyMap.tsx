import React, { useState } from 'react';
import { Facility, BloodGroup } from '../../types';
import { useApp } from '../../context/AppContext';
import { MapPin, Building2, Droplet, Phone, Mail, AlertTriangle, CheckCircle2, ArrowUpRight, Navigation, Layers } from 'lucide-react';

interface RegionalSupplyMapProps {
  onSelectFacility?: (facility: Facility) => void;
}

export const RegionalSupplyMap: React.FC<RegionalSupplyMapProps> = ({ onSelectFacility }) => {
  const { facilities, recommendations, openExplanation, setActiveTab } = useApp();
  const [selectedFac, setSelectedFac] = useState<Facility | null>(facilities[0]);
  const [filterType, setFilterType] = useState<'ALL' | 'HOSPITAL' | 'BLOOD_BANK' | 'CRITICAL'>('ALL');

  // Convert lat/lng coordinates (Trichy area ~10.74 to 10.84 lat, 78.63 to 78.72 lng) to SVG viewBox 0-800 x 0-500
  const minLat = 10.74;
  const maxLat = 10.845;
  const minLng = 78.63;
  const maxLng = 78.725;

  const getCoordinates = (lat: number, lng: number) => {
    const x = ((lng - minLng) / (maxLng - minLng)) * 700 + 50;
    const y = 450 - ((lat - minLat) / (maxLat - minLat)) * 380;
    return { x, y };
  };

  const filteredFacilities = facilities.filter(f => {
    if (filterType === 'HOSPITAL') return f.type === 'HOSPITAL';
    if (filterType === 'BLOOD_BANK') return f.type === 'BLOOD_BANK';
    if (filterType === 'CRITICAL') return f.riskLevel === 'CRITICAL' || f.riskLevel === 'HIGH';
    return true;
  });

  const getStatusColor = (risk: Facility['riskLevel']) => {
    switch (risk) {
      case 'CRITICAL':
        return { fill: '#ef4444', ring: 'ring-red-500', bg: 'bg-red-500', text: 'text-red-700', badge: 'bg-red-100 text-red-800 border-red-200' };
      case 'HIGH':
      case 'WARNING':
        return { fill: '#f59e0b', ring: 'ring-amber-500', bg: 'bg-amber-500', text: 'text-amber-700', badge: 'bg-amber-100 text-amber-800 border-amber-200' };
      default:
        return { fill: '#10b981', ring: 'ring-emerald-500', bg: 'bg-emerald-500', text: 'text-emerald-700', badge: 'bg-emerald-100 text-emerald-800 border-emerald-200' };
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      {/* Map Header */}
      <div className="p-4 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Navigation className="w-5 h-5 text-red-600" />
            <h3 className="font-bold text-slate-900 text-base">Regional Facility & Supply Network</h3>
          </div>
          <p className="text-xs text-slate-500">
            Real-time geospatial telemetry across Trichy District (10 Hospitals, 5 Blood Centers)
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200 shadow-xs text-xs font-semibold">
          <button
            onClick={() => setFilterType('ALL')}
            className={`px-3 py-1 rounded-lg transition-all ${filterType === 'ALL' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            All (15)
          </button>
          <button
            onClick={() => setFilterType('HOSPITAL')}
            className={`px-3 py-1 rounded-lg transition-all ${filterType === 'HOSPITAL' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            Hospitals (10)
          </button>
          <button
            onClick={() => setFilterType('BLOOD_BANK')}
            className={`px-3 py-1 rounded-lg transition-all ${filterType === 'BLOOD_BANK' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            Blood Banks (5)
          </button>
          <button
            onClick={() => setFilterType('CRITICAL')}
            className={`px-3 py-1 rounded-lg transition-all ${filterType === 'CRITICAL' ? 'bg-red-600 text-white' : 'text-red-700 hover:bg-red-50'}`}
          >
            🔴 Critical Shortages
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 relative">
        {/* SVG Interactive Map Area */}
        <div className="lg:col-span-8 bg-slate-900 relative min-h-[460px] overflow-hidden flex items-center justify-center p-2">
          {/* Map Grid Background */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
              backgroundSize: '24px 24px'
            }}
          />

          {/* Map Label Overlay */}
          <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md border border-slate-700/60 rounded-xl px-3 py-2 text-white text-xs pointer-events-none z-10">
            <span className="text-slate-400 font-mono">GEO-COORD: TRICHY METRO (10.79°N, 78.70°E)</span>
            <div className="flex items-center gap-3 mt-1 text-[11px]">
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-red-500"></span> Critical</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Warning</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Safe Stock</span>
            </div>
          </div>

          <svg viewBox="0 0 800 480" className="w-full h-full max-h-[500px]">
            <defs>
              {/* Pulsing Gradient for active corridors */}
              <linearGradient id="corridorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.4" />
              </linearGradient>

              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Background River / Landmark (Cauvery River schematic line) */}
            <path
              d="M 50,140 Q 220,110 400,160 T 780,210"
              fill="none"
              stroke="#1e3a8a"
              strokeWidth="10"
              strokeOpacity="0.4"
            />
            <text x="440" y="145" fill="#3b82f6" opacity="0.6" fontSize="11" fontWeight="bold" letterSpacing="2">
              CAUVERY RIVER CORRIDOR
            </text>

            {/* Inter-facility Network Road lines */}
            {facilities.map((f1, i) =>
              facilities.slice(i + 1).map((f2, j) => {
                const p1 = getCoordinates(f1.lat, f1.lng);
                const p2 = getCoordinates(f2.lat, f2.lng);
                const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
                if (dist > 180) return null; // Only connect reasonably close nodes

                return (
                  <line
                    key={`line-${i}-${j}`}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke="#334155"
                    strokeWidth="1"
                    strokeDasharray="2 3"
                    opacity="0.5"
                  />
                );
              })
            )}

            {/* Active AI Redistribution Transit Corridors */}
            {recommendations
              .filter(r => r.status === 'APPROVED' || r.status === 'PENDING_APPROVAL')
              .map((rec, idx) => {
                const s = facilities.find(f => f.id === rec.sourceId);
                const t = facilities.find(f => f.id === rec.targetId);
                if (!s || !t) return null;
                const p1 = getCoordinates(s.lat, s.lng);
                const p2 = getCoordinates(t.lat, t.lng);

                return (
                  <g key={`rec-flow-${idx}`}>
                    <line
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke="url(#corridorGrad)"
                      strokeWidth="3"
                      strokeDasharray="6 4"
                      filter="url(#glow)"
                      className="animate-pulse"
                    />
                    {/* Animated moving transfer beacon */}
                    <circle r="4" fill="#fbbf24">
                      <animateMotion
                        path={`M ${p1.x},${p1.y} L ${p2.x},${p2.y}`}
                        dur="3s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  </g>
                );
              })}

            {/* Facility Nodes */}
            {filteredFacilities.map(f => {
              const { x, y } = getCoordinates(f.lat, f.lng);
              const isSelected = selectedFac?.id === f.id;
              const status = getStatusColor(f.riskLevel);
              const isBloodBank = f.type === 'BLOOD_BANK';

              return (
                <g
                  key={f.id}
                  className="cursor-pointer transition-transform hover:scale-110"
                  onClick={() => {
                    setSelectedFac(f);
                    if (onSelectFacility) onSelectFacility(f);
                  }}
                >
                  {/* Selection Ring */}
                  {isSelected && (
                    <circle
                      cx={x}
                      cy={y}
                      r={isBloodBank ? 22 : 18}
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="2"
                      strokeDasharray="3 3"
                      className="animate-spin"
                    />
                  )}

                  {/* Outer pulse for critical nodes */}
                  {f.riskLevel === 'CRITICAL' && (
                    <circle cx={x} cy={y} r="20" fill={status.fill} opacity="0.3" className="animate-ping-slow" />
                  )}

                  {/* Main Node Shape */}
                  {isBloodBank ? (
                    // Diamond/Square for Blood Banks
                    <rect
                      x={x - 11}
                      y={y - 11}
                      width="22"
                      height="22"
                      rx="4"
                      transform={`rotate(45 ${x} ${y})`}
                      fill={isSelected ? '#ffffff' : status.fill}
                      stroke="#0f172a"
                      strokeWidth="2"
                    />
                  ) : (
                    // Circle for Hospitals
                    <circle
                      cx={x}
                      cy={y}
                      r="10"
                      fill={isSelected ? '#ffffff' : status.fill}
                      stroke="#0f172a"
                      strokeWidth="2"
                    />
                  )}

                  {/* Node Center Dot */}
                  <circle
                    cx={x}
                    cy={y}
                    r="4"
                    fill={isSelected ? '#dc2626' : '#ffffff'}
                  />

                  {/* Facility Label */}
                  <text
                    x={x}
                    y={y + (isBloodBank ? 24 : 20)}
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="10"
                    fontWeight="600"
                    className="select-none pointer-events-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
                  >
                    {f.name.replace('Hospital', 'Hosp').replace('Government', 'Govt').replace('Speciality', '')}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Node Detail Side Panel */}
        <div className="lg:col-span-4 p-5 bg-white flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-200">
          {selectedFac ? (
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getStatusColor(selectedFac.riskLevel).badge}`}>
                    {selectedFac.riskLevel} STATUS
                  </span>
                  <span className="text-xs font-semibold text-slate-500 uppercase">
                    {selectedFac.type === 'BLOOD_BANK' ? 'Mother Blood Bank' : 'Network Hospital'}
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 text-lg mt-1">{selectedFac.name}</h4>
                <p className="text-xs text-slate-500">{selectedFac.category}</p>
                <p className="text-xs text-slate-600 mt-1 flex items-start gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                  {selectedFac.address}
                </p>
              </div>

              {/* Total Units & Critical Groups */}
              <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                <div>
                  <span className="text-[11px] text-slate-500 font-medium">Total On-Hand</span>
                  <p className="text-xl font-extrabold text-slate-900">{selectedFac.totalUnits} <span className="text-xs font-normal text-slate-500">units</span></p>
                </div>
                <div>
                  <span className="text-[11px] text-slate-500 font-medium">Daily Avg Burn</span>
                  <p className="text-xl font-extrabold text-slate-900">~{selectedFac.dailyConsumptionAvg} <span className="text-xs font-normal text-slate-500">u/day</span></p>
                </div>
              </div>

              {/* Blood Inventory Distribution */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-slate-700 uppercase">Live Blood Inventory</span>
                  <span className="text-[11px] text-slate-500">8 Groups</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {(Object.keys(selectedFac.inventory) as BloodGroup[]).map(bg => {
                    const count = selectedFac.inventory[bg];
                    const isCritical = selectedFac.criticalGroups.includes(bg) || (bg.includes('-') && count < 5) || count < 10;
                    return (
                      <div
                        key={bg}
                        className={`p-1.5 text-center rounded-lg border text-xs ${
                          isCritical
                            ? 'bg-red-50 border-red-200 text-red-900 font-bold'
                            : 'bg-slate-50 border-slate-200 text-slate-800'
                        }`}
                      >
                        <span className="text-[10px] text-slate-500 block">{bg}</span>
                        <span className="font-extrabold">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Facility Contacts */}
              <div className="space-y-1 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>{selectedFac.contact}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span className="truncate">{selectedFac.email}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400">
              <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Click any node on the map to inspect live facility telemetry</p>
            </div>
          )}

          {/* Quick Actions */}
          <div className="pt-4 border-t border-slate-200 flex gap-2">
            <button
              onClick={() => setActiveTab('redistribution')}
              className="flex-1 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors shadow-xs flex items-center justify-center gap-1.5"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
              Optimize Routes
            </button>
            <button
              onClick={() => setActiveTab('inventory')}
              className="px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors"
            >
              Inventory
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
