import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BloodGroup, ComponentType, InventoryItem } from '../types';
import {
  Boxes,
  Plus,
  Filter,
  Search,
  Clock,
  ArrowRightLeft,
  AlertTriangle,
  CheckCircle2,
  Trash2,
  X,
  FileSpreadsheet,
  Building2,
  Sparkles
} from 'lucide-react';

export const InventoryPage: React.FC = () => {
  const {
    inventory,
    facilities,
    addInventoryItem,
    updateInventoryStatus,
    markExpired,
    setActiveTab,
    showToast
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFacility, setSelectedFacility] = useState<string>('ALL');
  const [selectedGroup, setSelectedGroup] = useState<string>('ALL');
  const [selectedComponent, setSelectedComponent] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedExpiry, setSelectedExpiry] = useState<string>('ALL');

  // Add Inventory Modal State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newGroup, setNewGroup] = useState<BloodGroup>('O+');
  const [newComp, setNewComp] = useState<ComponentType>('PRBC (Red Blood Cells)');
  const [newFacId, setNewFacId] = useState<string>(facilities[0]?.id || 'fac-1');
  const [newColDate, setNewColDate] = useState('23 Aug 2026');
  const [newExpDays, setNewExpDays] = useState<number>(35);

  const bloodGroups: BloodGroup[] = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];
  const components: ComponentType[] = [
    'PRBC (Red Blood Cells)',
    'Whole Blood',
    'Platelets',
    'FFP (Fresh Frozen Plasma)',
    'Cryoprecipitate'
  ];

  const filteredInventory = inventory.filter(item => {
    if (searchQuery && !item.unitId.toLowerCase().includes(searchQuery.toLowerCase()) && !item.locationName.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    if (selectedFacility !== 'ALL' && item.locationId !== selectedFacility) {
      return false;
    }
    if (selectedGroup !== 'ALL' && item.bloodGroup !== selectedGroup) {
      return false;
    }
    if (selectedComponent !== 'ALL' && item.component !== selectedComponent) {
      return false;
    }
    if (selectedStatus !== 'ALL' && item.status !== selectedStatus) {
      return false;
    }
    if (selectedExpiry === 'EXPIRING_3D' && item.daysToExpiry > 3) {
      return false;
    }
    if (selectedExpiry === 'EXPIRING_7D' && item.daysToExpiry > 7) {
      return false;
    }
    return true;
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fac = facilities.find(f => f.id === newFacId);
    if (!fac) return;

    const expDate = new Date();
    expDate.setDate(expDate.getDate() + newExpDays);
    const expDateStr = `${expDate.getDate()} ${expDate.toLocaleString('default', { month: 'short' })} 2026`;

    addInventoryItem({
      bloodGroup: newGroup,
      component: newComp,
      collectionDate: newColDate,
      expiryDate: expDateStr,
      daysToExpiry: newExpDays,
      locationId: fac.id,
      locationName: fac.name,
      status: newExpDays <= 3 ? 'Approaching Expiry' : 'Available',
      fefoPriority: newExpDays <= 3 ? 'Urgent FEFO' : newExpDays <= 7 ? 'Standard FEFO' : 'Stable',
      volumeMl: newComp === 'Platelets' ? 300 : 450
    });

    setIsAddModalOpen(false);
  };

  const getStatusBadge = (status: InventoryItem['status']) => {
    switch (status) {
      case 'Available':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Approaching Expiry':
        return 'bg-amber-50 text-amber-700 border-amber-200 animate-pulse';
      case 'Reserved':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'In-Transit':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Expired':
        return 'bg-red-50 text-red-700 border-red-200 line-through';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const getFefoBadge = (priority: InventoryItem['fefoPriority']) => {
    if (priority === 'Urgent FEFO') {
      return (
        <span className="px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide bg-red-100 text-red-800 rounded-full border border-red-200">
          Urgent FEFO
        </span>
      );
    }
    if (priority === 'Standard FEFO') {
      return (
        <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide bg-amber-100 text-amber-800 rounded-full border border-amber-200">
          Standard FEFO
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 text-[10px] font-medium text-slate-500 rounded-full bg-slate-100">
        Stable
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Boxes className="w-5 h-5 text-red-600" />
            <h2 className="text-xl font-bold text-slate-900">Regional Blood Inventory & Cold-Chain</h2>
          </div>
          <p className="text-xs text-slate-500">
            Real-time batch serialization, RFID telemetry, and First-Expiry-First-Out (FEFO) audit trail
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Inbound Stock</span>
          </button>
        </div>
      </div>

      {/* FEFO Recommendation Banner */}
      <div className="bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border-l-4 border-amber-500 p-4 rounded-r-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-500 text-white rounded-xl shadow-xs">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-amber-950">
              FEFO Policy Recommendation: "Use units expiring soonest first."
            </h3>
            <p className="text-xs text-amber-900/80">
              Algorithm prioritized 87 units expiring within 5 days across 4 facilities for immediate surgical dispatch or proactive redistribution.
            </p>
          </div>
        </div>

        <button
          onClick={() => setSelectedExpiry('EXPIRING_3D')}
          className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl transition-all shadow-xs shrink-0"
        >
          Filter Urgent Expiries
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
            <Filter className="w-4 h-4 text-slate-400" />
            <span>Inventory Filter Matrix</span>
          </div>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedFacility('ALL');
              setSelectedGroup('ALL');
              setSelectedComponent('ALL');
              setSelectedStatus('ALL');
              setSelectedExpiry('ALL');
            }}
            className="text-xs text-slate-500 hover:text-red-600 hover:underline"
          >
            Reset Filters
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Unit ID or facility..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-red-500 outline-none"
            />
          </div>

          {/* Facility Filter */}
          <select
            value={selectedFacility}
            onChange={e => setSelectedFacility(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:bg-white outline-none cursor-pointer"
          >
            <option value="ALL">All Facilities (15)</option>
            {facilities.map(f => (
              <option key={f.id} value={f.id}>{f.name}</option>
            ))}
          </select>

          {/* Blood Group */}
          <select
            value={selectedGroup}
            onChange={e => setSelectedGroup(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:bg-white outline-none cursor-pointer"
          >
            <option value="ALL">All Blood Groups (8)</option>
            {bloodGroups.map(bg => (
              <option key={bg} value={bg}>{bg}</option>
            ))}
          </select>

          {/* Component Filter */}
          <select
            value={selectedComponent}
            onChange={e => setSelectedComponent(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:bg-white outline-none cursor-pointer"
          >
            <option value="ALL">All Components</option>
            {components.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={e => setSelectedStatus(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:bg-white outline-none cursor-pointer"
          >
            <option value="ALL">All Statuses</option>
            <option value="Available">Available</option>
            <option value="Approaching Expiry">Approaching Expiry</option>
            <option value="Reserved">Reserved</option>
            <option value="In-Transit">In-Transit</option>
            <option value="Expired">Expired</option>
          </select>

          {/* Expiry Horizon */}
          <select
            value={selectedExpiry}
            onChange={e => setSelectedExpiry(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:bg-white outline-none cursor-pointer"
          >
            <option value="ALL">All Expiry Windows</option>
            <option value="EXPIRING_3D">⚡ Expiring ≤ 3 Days</option>
            <option value="EXPIRING_7D">⚠️ Expiring ≤ 7 Days</option>
          </select>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-700">Serialized Blood Units</span>
            <span className="px-2 py-0.5 bg-slate-200 text-slate-700 text-xs font-bold rounded-full">
              {filteredInventory.length} units listed
            </span>
          </div>
          <span className="text-xs text-slate-500">Showing ISO Standard ISBT 128 Unit Barcodes</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider bg-slate-50/50">
                <th className="py-3 pl-4">Unit ID</th>
                <th className="py-3">Blood Group</th>
                <th className="py-3">Component</th>
                <th className="py-3">Collection Date</th>
                <th className="py-3">Expiry Date</th>
                <th className="py-3">Facility Location</th>
                <th className="py-3">FEFO Status</th>
                <th className="py-3">Status</th>
                <th className="py-3 pr-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredInventory.slice(0, 50).map(item => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3 pl-4 font-mono font-bold text-slate-900">
                    {item.unitId}
                  </td>
                  <td className="py-3">
                    <span className="px-2 py-1 rounded-md bg-red-50 text-red-700 font-extrabold border border-red-200">
                      {item.bloodGroup}
                    </span>
                  </td>
                  <td className="py-3 text-slate-700 font-medium">
                    {item.component}
                  </td>
                  <td className="py-3 text-slate-500">
                    {item.collectionDate}
                  </td>
                  <td className="py-3">
                    <div>
                      <span className={`font-semibold ${item.daysToExpiry <= 3 ? 'text-red-700' : 'text-slate-700'}`}>
                        {item.expiryDate}
                      </span>
                      <span className="text-[10px] text-slate-400 block">
                        ({item.daysToExpiry} days left)
                      </span>
                    </div>
                  </td>
                  <td className="py-3 text-slate-800 font-semibold">
                    {item.locationName}
                  </td>
                  <td className="py-3">
                    {getFefoBadge(item.fefoPriority)}
                  </td>
                  <td className="py-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getStatusBadge(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => setActiveTab('redistribution')}
                        title="Propose Redistribution Transfer"
                        className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <ArrowRightLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => markExpired(item.id)}
                        title="Mark as Expired Biohazard"
                        className="p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Stock Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full border border-slate-200 overflow-hidden">
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Plus className="w-5 h-5 text-red-400" />
                <h3 className="font-bold text-base">Register Inbound Blood Unit</h3>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Blood Group</label>
                <div className="grid grid-cols-4 gap-2">
                  {bloodGroups.map(bg => (
                    <button
                      key={bg}
                      type="button"
                      onClick={() => setNewGroup(bg)}
                      className={`py-2 rounded-xl border font-extrabold text-xs transition-all ${
                        newGroup === bg ? 'bg-red-600 text-white border-red-600' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {bg}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Blood Component</label>
                <select
                  value={newComp}
                  onChange={e => setNewComp(e.target.value as ComponentType)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900 outline-none"
                >
                  {components.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Assigned Facility</label>
                <select
                  value={newFacId}
                  onChange={e => setNewFacId(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900 outline-none"
                >
                  {facilities.map(f => (
                    <option key={f.id} value={f.id}>{f.name} ({f.type})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">Collection Date</label>
                  <input
                    type="text"
                    value={newColDate}
                    onChange={e => setNewColDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900 outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 uppercase mb-1">Shelf Life (Days)</label>
                  <input
                    type="number"
                    value={newExpDays}
                    onChange={e => setNewExpDays(Number(e.target.value))}
                    min={1}
                    max={42}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900 outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-md"
                >
                  Add Unit to Ledger
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
