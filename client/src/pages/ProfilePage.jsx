import React from 'react';
import { User } from 'lucide-react';

export const ProfilePage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-100">Student Profile & Resume</h2>
        <p className="text-sm text-slate-400">Academic details, CGPA, skills, and resume upload management.</p>
      </div>

      <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 text-center space-y-3">
        <div className="w-12 h-12 rounded-xl bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
          <User className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-semibold text-slate-200">Profile Management Ready</h3>
        <p className="text-sm text-slate-400 max-w-md mx-auto">
          Student profile model, Multer document uploads, and validation schema configured in backend.
        </p>
      </div>
    </div>
  );
};

export default ProfilePage;
