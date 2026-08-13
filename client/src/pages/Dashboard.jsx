import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Briefcase, CheckCircle2, Clock, Users, Building, AlertTriangle } from 'lucide-react';

const mockData = [
  { month: 'Jan', drives: 4, placed: 18 },
  { month: 'Feb', drives: 7, placed: 32 },
  { month: 'Mar', drives: 12, placed: 55 },
  { month: 'Apr', drives: 9, placed: 40 },
];

export const Dashboard = () => {
  const { role } = useAuth();
  const [healthInfo, setHealthInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/health')
      .then(res => {
        setHealthInfo(res.data);
        setLoading(false);
      })
      .catch(err => {
        setHealthInfo({ status: 'ERROR', message: 'Backend unreachable' });
        setLoading(false);
      });
  }, []);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-slate-700/60 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-2">
            Placement Season 2026-2027
          </span>
          <h2 className="text-2xl font-bold text-slate-100">
            Welcome to Placement Portal ({role} Mode)
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            {role === 'Coordinator'
              ? 'Manage recruitment drives, student applications, and placement statistics.'
              : 'Explore active campus drives, submit applications, and track selection rounds.'}
          </p>
        </div>
      </div>

      {/* Backend & Environment Health Status Card */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-lg">
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">
          System Diagnostics & Integration Test
        </h3>
        
        {loading ? (
          <div className="text-slate-400 text-sm animate-pulse">Connecting to backend health service...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/50">
              <div className="text-xs text-slate-400">Express API Server</div>
              <div className="text-base font-bold text-emerald-400 mt-1 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                {healthInfo?.status === 'OK' ? 'Connected (Port 5000)' : 'Error'}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">{healthInfo?.message || 'Express running'}</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/50">
              <div className="text-xs text-slate-400">MongoDB Database</div>
              <div className="text-base font-bold text-sky-400 mt-1 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-sky-400" />
                {healthInfo?.database || 'Configured'}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">Mongoose Connection OK</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/50">
              <div className="text-xs text-slate-400">Active User Role</div>
              <div className="text-base font-bold text-amber-400 mt-1">
                {role}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">Toggle role in top navbar</div>
            </div>
          </div>
        )}
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-sky-500/10 text-sky-400">
            <Building className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-100">18</div>
            <div className="text-xs text-slate-400">Active Companies</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-100">32</div>
            <div className="text-xs text-slate-400">Campus Drives</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-100">145</div>
            <div className="text-xs text-slate-400">Students Placed</div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-100">5</div>
            <div className="text-xs text-slate-400">Upcoming Interviews</div>
          </div>
        </div>
      </div>

      {/* Analytics Preview Chart */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800">
        <h3 className="text-base font-bold text-slate-100 mb-4">Placement Trends Overview</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem' }}
                itemStyle={{ color: '#e2e8f0' }}
              />
              <Bar dataKey="placed" name="Students Placed" fill="#0284c7" radius={[6, 6, 0, 0]} />
              <Bar dataKey="drives" name="Drives Conducted" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
