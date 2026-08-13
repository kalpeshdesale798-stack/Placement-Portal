import React from 'react';
import { BarChart3 } from 'lucide-react';

export const AnalyticsPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-100">Placement Analytics & Reports</h2>
        <p className="text-sm text-slate-400">Department-wise stats, package breakdown, and recruitment metrics.</p>
      </div>

      <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-3">
        <div className="w-12 h-12 rounded-xl bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
          <BarChart3 className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-semibold text-slate-200">Analytics Module Ready</h3>
        <p className="text-sm text-slate-400 max-w-md mx-auto">
          Recharts integration configured for real-time visualization of offer metrics and CTC distributions.
        </p>
      </div>
    </div>
  );
};

export default AnalyticsPage;
