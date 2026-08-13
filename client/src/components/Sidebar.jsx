import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { NAV_LINKS } from '../utils/constants';
import { 
  LayoutDashboard, 
  Briefcase, 
  FileText, 
  User, 
  BarChart3, 
  UserCheck, 
  ShieldCheck 
} from 'lucide-react';

const iconMap = {
  'Dashboard': LayoutDashboard,
  'Overview': LayoutDashboard,
  'Drive Announcements': Briefcase,
  'Manage Drives': Briefcase,
  'My Applications': FileText,
  'Student Applications': FileText,
  'Resume & Profile': User,
  'Analytics & Reports': BarChart3,
};

export const Sidebar = ({ isOpen, onClose }) => {
  const { role, setRole } = useAuth();
  const links = NAV_LINKS[role] || NAV_LINKS.Student;

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          onClick={onClose} 
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-30 md:hidden"
        />
      )}

      <aside className={`
        fixed md:sticky top-[61px] left-0 h-[calc(100vh-61px)] w-64 bg-slate-900 border-r border-slate-800 
        transition-transform duration-300 z-30 flex flex-col justify-between p-4 overflow-y-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="space-y-6">
          {/* Active Role Indicator Card */}
          <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/60 shadow-inner">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">Active Portal Mode</p>
            <div className="flex items-center gap-2">
              {role === 'Coordinator' ? (
                <>
                  <ShieldCheck className="w-5 h-5 text-indigo-400" />
                  <div>
                    <h2 className="text-xs font-bold text-indigo-300">T&P Coordinator</h2>
                    <p className="text-[10px] text-slate-400">Admin & Drive Management</p>
                  </div>
                </>
              ) : (
                <>
                  <UserCheck className="w-5 h-5 text-sky-400" />
                  <div>
                    <h2 className="text-xs font-bold text-sky-300">Student Candidate</h2>
                    <p className="text-[10px] text-slate-400">Applications & Eligibility</p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            <div className="px-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
              Main Menu
            </div>
            {links.map((item) => {
              const Icon = iconMap[item.label] || LayoutDashboard;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) => `
                    flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all
                    ${isActive 
                      ? 'bg-sky-600/20 text-sky-300 border border-sky-500/30 shadow-sm' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'}
                  `}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Mobile Switcher & Helper */}
        <div className="pt-4 border-t border-slate-800 space-y-3">
          <div className="sm:hidden space-y-1.5">
            <span className="text-[11px] text-slate-500 font-semibold uppercase">Switch Role</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setRole('Student')}
                className={`py-1.5 px-2 rounded-lg text-xs font-medium text-center ${
                  role === 'Student' ? 'bg-sky-600 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                Student
              </button>
              <button
                onClick={() => setRole('Coordinator')}
                className={`py-1.5 px-2 rounded-lg text-xs font-medium text-center ${
                  role === 'Coordinator' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'
                }`}
              >
                Coordinator
              </button>
            </div>
          </div>
          
          <div className="text-[11px] text-slate-500 text-center">
            Placement Management System v1.0
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
