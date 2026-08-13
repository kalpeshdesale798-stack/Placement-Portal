import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { Briefcase, Plus, Filter } from 'lucide-react';

export const DrivesPage = () => {
  const { role } = useAuth();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100">
            {role === 'Coordinator' ? 'Campus Recruitment Drives' : 'Available Placement Drives'}
          </h2>
          <p className="text-sm text-slate-400">
            {role === 'Coordinator' 
              ? 'Post new opportunities, manage eligibility criteria, and track drive progress.' 
              : 'Browse active company recruitment drives and apply based on your eligibility.'}
          </p>
        </div>

        {role === 'Coordinator' && (
          <button className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm transition-all shadow-lg shadow-sky-600/20">
            <Plus className="w-4 h-4" />
            Create Drive Announcement
          </button>
        )}
      </div>

      <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-3">
        <div className="w-12 h-12 rounded-xl bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
          <Briefcase className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-semibold text-slate-200">Placement Drive Engine Ready</h3>
        <p className="text-sm text-slate-400 max-w-md mx-auto">
          Foundation setup is complete. Next module will implement MongoDB schemas for Companies, Placement Drives, and Eligibility filtering.
        </p>
      </div>
    </div>
  );
};

export default DrivesPage;
