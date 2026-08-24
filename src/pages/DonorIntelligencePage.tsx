import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BloodGroup } from '../types';
import {
  Users,
  Send,
  Sparkles,
  Phone,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Plus,
  Radio,
  MapPin,
  MessageSquare,
  ShieldCheck,
  X
} from 'lucide-react';

export const DonorIntelligencePage: React.FC = () => {
  const {
    donors,
    campaigns,
    createDonorCampaign,
    sendDonorNotification,
    showToast
  } = useApp();

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [targetGroup, setTargetGroup] = useState<BloodGroup>('O-');
  const [targetCount, setTargetCount] = useState<number>(45);
  const [campaignReason, setCampaignReason] = useState<string>(
    'Predicted 48h emergency deficit in regional trauma center'
  );
  const [selectedAudience, setSelectedAudience] = useState<string>('NEARBY');

  const bloodGroups: BloodGroup[] = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createDonorCampaign(targetGroup, targetCount, campaignReason);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-red-600" />
            <h2 className="text-xl font-bold text-slate-900">Donor Intelligence & Targeted Mobilization</h2>
          </div>
          <p className="text-xs text-slate-500">
            Predictive donor outreach triggers based on forward shortage forecasts rather than panic appeals
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>Create Smart Campaign</span>
        </button>
      </div>

      {/* Medical Governance / Eligibility Disclaimer */}
      <div className="bg-slate-100 border border-slate-200 p-3.5 rounded-xl flex items-start gap-3 text-xs text-slate-600">
        <ShieldCheck className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
        <p>
          <strong className="text-slate-900 font-semibold">Clinical Note:</strong> Donor intelligence coordinates registered voluntary blood donor outreach. It does not replace on-site clinical screening, hemoglobin testing, or medical history verification performed prior to phlebotomy.
        </p>
      </div>

      {/* 3 Core Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase">Potential O- Donor Pool</span>
            <p className="text-3xl font-black text-slate-900 mt-1">142 <span className="text-sm font-normal text-slate-500">donors</span></p>
            <p className="text-xs text-slate-500 mt-1">Verified Trichy registry</p>
          </div>
          <div className="p-3 bg-red-50 text-red-600 rounded-2xl border border-red-100">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase">Nearby Registered Donors</span>
            <p className="text-3xl font-black text-slate-900 mt-1">67 <span className="text-sm font-normal text-slate-500">within 5 km</span></p>
            <p className="text-xs text-emerald-600 font-semibold mt-1">Avg response time: 32 mins</p>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100">
            <MapPin className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase">Expected Campaign Response</span>
            <p className="text-3xl font-black text-emerald-600 mt-1">38% <span className="text-sm font-normal text-slate-500">conversion</span></p>
            <p className="text-xs text-slate-500 mt-1">~25 confirmed donations</p>
          </div>
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Smart Campaign Recommendation Card */}
      <div className="bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white rounded-2xl p-6 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-xs font-extrabold uppercase bg-white/20 text-white rounded-full border border-white/30 backdrop-blur-md">
              AI Recommendation
            </span>
            <span className="text-xs text-red-100 font-medium">Predicted O- Shortage</span>
          </div>
          <h3 className="text-lg font-bold text-white">
            "Based on predicted O− shortage in 5 days, initiate a targeted O− donor campaign."
          </h3>
          <p className="text-xs text-red-100 leading-relaxed">
            Targeting 45 repeat O- donors located within a 6 km radius of District Blood Bank and Kauvery Hospital will pre-emptively neutralize the 12-unit deficit without emergency triage stress.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => {
              setTargetGroup('O-');
              setTargetCount(45);
              setIsModalOpen(true);
            }}
            className="px-5 py-2.5 bg-white hover:bg-red-50 text-red-700 font-black text-xs rounded-xl shadow-lg transition-all flex items-center gap-1.5"
          >
            <Send className="w-4 h-4" />
            <span>Launch Campaign</span>
          </button>
        </div>
      </div>

      {/* Active Campaigns List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Active Outreach Campaigns</h3>
            <p className="text-xs text-slate-500">Live mobilization broadcasts and confirmed volunteer check-ins</p>
          </div>
          <span className="px-2.5 py-0.5 bg-slate-100 text-slate-800 text-xs font-bold rounded-full">
            {campaigns.length} Active
          </span>
        </div>

        <div className="space-y-3">
          {campaigns.map(c => (
            <div
              key={c.id}
              className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3">
                <span className="px-3 py-1.5 bg-red-600 text-white font-extrabold text-sm rounded-xl shrink-0">
                  {c.targetGroup}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-slate-900 text-sm">Target: {c.targetCount} units {c.targetGroup}</h4>
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-full">
                      {c.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-0.5">{c.reason}</p>
                  <span className="text-[11px] text-slate-400 block mt-1">Initiated: {c.createdAt}</span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs font-medium">
                <div className="text-right">
                  <span className="text-slate-500 block">Sent: {c.sentCount} SMS/WhatsApp</span>
                  <span className="text-emerald-600 font-bold">Responses: {c.responseCount} confirmed</span>
                </div>

                <button
                  onClick={() => sendDonorNotification(c.id)}
                  className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5"
                >
                  <Radio className="w-3.5 h-3.5 text-amber-400" />
                  <span>Send Notification</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Registered Donors Directory */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-base">Verified Voluntary Donor Registry</h3>
          <span className="text-xs text-slate-500">Sorted by Proximity & Response Probability</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase">
                <th className="py-3 pl-4">Donor Name</th>
                <th className="py-3">Blood Group</th>
                <th className="py-3">Location & Distance</th>
                <th className="py-3">Last Donation</th>
                <th className="py-3">Status</th>
                <th className="py-3">Historical Response</th>
                <th className="py-3 pr-4 text-right">Quick Contact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {donors.map(d => (
                <tr key={d.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 pl-4 font-bold text-slate-900">{d.name}</td>
                  <td className="py-3">
                    <span className="px-2 py-0.5 rounded-md bg-red-50 text-red-700 font-extrabold border border-red-200">
                      {d.bloodGroup}
                    </span>
                  </td>
                  <td className="py-3 text-slate-600">
                    {d.city} ({d.distanceKm} km away)
                  </td>
                  <td className="py-3 text-slate-500">{d.lastDonationDate}</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      d.eligibilityStatus === 'Eligible Now'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {d.eligibilityStatus}
                    </span>
                  </td>
                  <td className="py-3 font-semibold text-slate-700">{d.responseRatePercent}%</td>
                  <td className="py-3 pr-4 text-right">
                    <button
                      onClick={() => showToast(`SMS invite beacon dispatched to ${d.name}!`, 'success')}
                      className="px-2.5 py-1 bg-slate-100 hover:bg-red-50 hover:text-red-700 text-slate-700 font-bold text-xs rounded-lg transition-colors flex items-center gap-1 ml-auto"
                    >
                      <Phone className="w-3 h-3" />
                      <span>Contact</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Campaign Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full border border-slate-200 overflow-hidden">
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Send className="w-5 h-5 text-red-400" />
                <h3 className="font-bold text-base">Launch Smart Donor Mobilization</h3>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleCreateSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Target Blood Group</label>
                <div className="grid grid-cols-4 gap-2">
                  {bloodGroups.map(bg => (
                    <button
                      key={bg}
                      type="button"
                      onClick={() => setTargetGroup(bg)}
                      className={`py-2 rounded-xl border font-extrabold text-xs transition-all ${
                        targetGroup === bg ? 'bg-red-600 text-white border-red-600' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {bg}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Target Donors to Contact</label>
                <input
                  type="number"
                  min={5}
                  max={200}
                  value={targetCount}
                  onChange={e => setTargetCount(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900 outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Target Audience Segment</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
                    <input
                      type="radio"
                      name="audience"
                      checked={selectedAudience === 'NEARBY'}
                      onChange={() => setSelectedAudience('NEARBY')}
                    />
                    <span className="font-semibold text-slate-900">Nearby Registered Donors (&lt; 5 km)</span>
                  </label>
                  <label className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
                    <input
                      type="radio"
                      name="audience"
                      checked={selectedAudience === 'PREVIOUS'}
                      onChange={() => setSelectedAudience('PREVIOUS')}
                    />
                    <span className="font-semibold text-slate-900">Previous Reliable Donors (High Conversion)</span>
                  </label>
                  <label className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
                    <input
                      type="radio"
                      name="audience"
                      checked={selectedAudience === 'EMERGENCY'}
                      onChange={() => setSelectedAudience('EMERGENCY')}
                    />
                    <span className="font-semibold text-slate-900">Emergency Volunteer Rapid-Call List</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase mb-1">Campaign Alert Message</label>
                <textarea
                  value={campaignReason}
                  onChange={e => setCampaignReason(e.target.value)}
                  rows={2}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-900 outline-none"
                />
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-md"
                >
                  Broadcast Campaign
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
