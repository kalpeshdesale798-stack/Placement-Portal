import React from 'react';
import { useAuth } from '../hooks/useAuth';
import HealthBadge from './HealthBadge';
import { GraduationCap, ShieldCheck, UserCheck, Menu } from 'lucide-react';

export const Navbar = ({ onToggleSidebar }) => {
  const { role, setRole } = useAuth();

  return (
    <header className="glass-nav border-b border-slate-800 bg-slate-900/90 backdrop-blur-md px-4 py-3 sticky top-0 z-40">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <button 
            onClick={onToggleSidebar}
            className="p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 md:hidden"
            aria-label="Toggle Navigation"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 text-white shadow-lg shadow-sky-500/20">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-slate-100 text-lg tracking-tight leading-none">PlacementPortal</h1>
              <p className="text-xs text-slate-400 font-medium">Training & Placement Cell</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <HealthBadge />

          {/* Role Switcher Pill */}
          <div className="hidden sm:flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setRole('Student')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                role === 'Student'
                  ? 'bg-sky-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              Student View
            </button>
            <button
              onClick={() => setRole('Coordinator')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                role === 'Coordinator'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              T&P Coordinator
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
