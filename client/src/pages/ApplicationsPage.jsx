import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { FileText } from 'lucide-react';

export const ApplicationsPage = () => {
  const { role } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-100">
          {role === 'Coordinator' ? 'Student Application Management' : 'My Placement Applications'}
        </h2>
        <p className="text-sm text-slate-400">
          {role === 'Coordinator'
            ? 'Review submitted applications, update candidate selection statuses, and export shortlists.'
            : 'Track status of your submitted drive applications and interview schedules.'}
        </p>
      </div>

      <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-3">
        <div className="w-12 h-12 rounded-xl bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
          <FileText className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-semibold text-slate-200">Application Tracking Module Ready</h3>
        <p className="text-sm text-slate-400 max-w-md mx-auto">
          Application workflow routes, Multer resume uploads, and status pipelines will be enabled in subsequent steps.
        </p>
      </div>
    </div>
  );
};

export default ApplicationsPage;
