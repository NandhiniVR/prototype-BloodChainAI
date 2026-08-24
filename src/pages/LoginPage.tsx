import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { Shield, Sparkles, Droplet, ArrowRight, Lock, Mail, CheckCircle2 } from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { login, loginDemo } = useApp();
  const [email, setEmail] = useState('coordinator.trichy@bloodchain.ai');
  const [password, setPassword] = useState('••••••••••••');
  const [role, setRole] = useState<UserRole>('Regional Coordinator');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, role);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-800/40 relative z-10">
        {/* Left Side: Brand Narrative & Intelligence Pitch */}
        <div className="md:col-span-5 bg-gradient-to-br from-red-700 via-red-800 to-rose-950 p-8 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-white/5 rounded-full blur-xl pointer-events-none" />

          <div>
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-2xl mb-4 border border-white/20 shadow-inner">
              🩸
            </div>
            <h1 className="text-2xl font-black tracking-tight text-white">
              BloodChain <span className="text-red-300">AI</span>
            </h1>
            <p className="text-xs font-semibold text-red-200 uppercase tracking-widest mt-1">
              Predict. Prevent. Redistribute.
            </p>

            <div className="mt-6 text-sm text-red-100/90 leading-relaxed">
              AI-powered blood supply intelligence and proactive decision-support platform for regional healthcare command centers.
            </div>
          </div>

          <div className="space-y-3 my-8">
            <div className="flex items-center gap-2.5 text-xs text-red-100">
              <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
              <span>48-72h Shortage Prediction Ahead of Time</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-red-100">
              <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
              <span>FEFO Expiry & Wastage Minimization</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-red-100">
              <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
              <span>Multi-Facility Linear Redistribution Optimizer</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-red-100">
              <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
              <span>Emergency Digital Twin Shock Simulator</span>
            </div>
          </div>

          <div className="pt-4 border-t border-white/15 text-[11px] text-red-200">
            Trichy District Healthcare Network • 18 Facilities Connected
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="md:col-span-7 p-8 sm:p-10 flex flex-col justify-between bg-white">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Sign in to Command Center</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Authorized medical personnel and logistics dispatch
                </p>
              </div>
              <span className="p-2 bg-slate-100 text-slate-600 rounded-xl">
                <Shield className="w-5 h-5" />
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-100 outline-none transition-all"
                    placeholder="name@hospital.org"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-100 outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Operational Role Selector
                </label>
                <select
                  value={role}
                  onChange={e => setRole(e.target.value as UserRole)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:bg-white focus:border-red-500 focus:ring-2 focus:ring-red-100 outline-none transition-all cursor-pointer"
                >
                  <option value="Regional Coordinator">Regional Healthcare Coordinator</option>
                  <option value="Blood Bank Admin">Blood Bank Administrator</option>
                  <option value="Hospital Admin">Hospital Administrator</option>
                  <option value="Emergency Response Lead">Emergency Response Lead (108 Command)</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

          {/* Demo Mode Instant Launch */}
          <div className="mt-8 pt-6 border-t border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Hackathon / Judge Demo Mode
              </span>
              <span className="px-2 py-0.5 text-[10px] font-extrabold bg-amber-100 text-amber-800 rounded-full">
                Instant Access
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => loginDemo('Regional Coordinator')}
                className="p-2.5 bg-slate-50 hover:bg-red-50 hover:border-red-200 border border-slate-200 rounded-xl text-left transition-all group"
              >
                <p className="text-xs font-bold text-slate-900 group-hover:text-red-700">Regional Admin</p>
                <p className="text-[10px] text-slate-500">Full command center</p>
              </button>

              <button
                type="button"
                onClick={() => loginDemo('Blood Bank Admin')}
                className="p-2.5 bg-slate-50 hover:bg-red-50 hover:border-red-200 border border-slate-200 rounded-xl text-left transition-all group"
              >
                <p className="text-xs font-bold text-slate-900 group-hover:text-red-700">Blood Bank Lead</p>
                <p className="text-[10px] text-slate-500">Inventory & FEFO</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
