import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Building2,
  Briefcase,
  FileText,
  FileCheck,
  GraduationCap,
  Bell,
  MessageSquareQuote,
  TrendingUp,
  LogOut,
  Calendar,
  Clock,
  Award,
  IndianRupee,
  CheckCircle2,
  AlertCircle,
  Clock3,
  Menu,
  X,
  ChevronRight,
  ExternalLink,
  Sparkles,
  ArrowUpRight,
  PlusCircle,
  Filter,
  Search,
  Check,
  FileUp,
  ShieldCheck,
  BarChart3,
  UserCheck
} from 'lucide-react';
import collegeLogo from '../../assets/kk-wagh-logo.png';

export default function CoordinatorDashboard() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('dashboard');
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (err) {
      console.error('Failed to parse user from localStorage', err);
      setUser(null);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const coordinatorName = user?.name || 'T&P Coordinator';
  const coordinatorEmail = user?.email || 'coordinator@kkwagh.edu.in';

  // Navigation Items
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'companies', label: 'Companies', icon: Building2 },
    { id: 'drives', label: 'Placement Drives', icon: Briefcase },
    { id: 'applications', label: 'Applications', icon: FileText },
    { id: 'documents', label: 'Documents', icon: FileCheck },
    { id: 'tests', label: 'Aptitude Tests', icon: GraduationCap },
    { id: 'announcements', label: 'Announcements', icon: Bell },
    { id: 'experiences', label: 'Interview Experiences', icon: MessageSquareQuote },
    { id: 'statistics', label: 'Placement Statistics', icon: BarChart3 },
  ];

  // Mock Placement Overview Statistics
  const statistics = [
    {
      title: 'Total Students',
      value: '780',
      subtitle: 'Final Year Batch 2026',
      icon: Users,
      accent: 'border-l-[#1e3c72]',
      iconBg: 'bg-blue-50 text-[#1e3c72]',
    },
    {
      title: 'Students Placed',
      value: '682',
      subtitle: '98 double/triple offers',
      icon: UserCheck,
      accent: 'border-l-emerald-600',
      iconBg: 'bg-emerald-50 text-emerald-600',
    },
    {
      title: 'Placement Percentage',
      value: '87.4%',
      subtitle: '+3.8% compared to last year',
      icon: TrendingUp,
      accent: 'border-l-[#ffcc00]',
      iconBg: 'bg-amber-50 text-amber-600',
    },
    {
      title: 'Companies Visited',
      value: '142',
      subtitle: '24 scheduled for Phase-2',
      icon: Building2,
      accent: 'border-l-[#2a5298]',
      iconBg: 'bg-indigo-50 text-[#2a5298]',
    },
    {
      title: 'Highest Package',
      value: '₹ 44.0 LPA',
      subtitle: 'Microsoft (On-Campus)',
      icon: Award,
      accent: 'border-l-purple-600',
      iconBg: 'bg-purple-50 text-purple-600',
    },
    {
      title: 'Average Package',
      value: '₹ 8.65 LPA',
      subtitle: 'Median: ₹ 7.20 LPA',
      icon: IndianRupee,
      accent: 'border-l-teal-600',
      iconBg: 'bg-teal-50 text-teal-600',
    },
  ];

  // Mock Company-wise Placements
  const companyPlacements = [
    {
      company: 'TCS (Digital & Ninja)',
      selected: 84,
      highestPackage: '₹ 9.0 LPA',
      avgPackage: '₹ 5.5 LPA',
      status: 'Completed',
    },
    {
      company: 'Infosys (Power Programmer / SE)',
      selected: 62,
      highestPackage: '₹ 9.5 LPA',
      avgPackage: '₹ 5.2 LPA',
      status: 'Completed',
    },
    {
      company: 'Persistent Systems',
      selected: 38,
      highestPackage: '₹ 9.0 LPA',
      avgPackage: '₹ 7.2 LPA',
      status: 'Completed',
    },
    {
      company: 'Barclays GSC',
      selected: 24,
      highestPackage: '₹ 13.5 LPA',
      avgPackage: '₹ 13.5 LPA',
      status: 'In Progress',
    },
    {
      company: 'NVIDIA Graphics',
      selected: 6,
      highestPackage: '₹ 21.0 LPA',
      avgPackage: '₹ 21.0 LPA',
      status: 'Completed',
    },
    {
      company: 'Microsoft',
      selected: 3,
      highestPackage: '₹ 44.0 LPA',
      avgPackage: '₹ 44.0 LPA',
      status: 'Completed',
    },
  ];

  // Mock Branch-wise Placement Statistics
  const branchStats = [
    { branch: 'Computer Engineering', placed: 210, total: 220, percentage: 95.4, color: 'bg-[#1e3c72]' },
    { branch: 'Information Technology', placed: 138, total: 145, percentage: 95.1, color: 'bg-[#2a5298]' },
    { branch: 'Artificial Intelligence & Data Science', placed: 68, total: 75, percentage: 90.6, color: 'bg-indigo-600' },
    { branch: 'Mechanical Engineering', placed: 142, total: 180, percentage: 78.8, color: 'bg-teal-600' },
    { branch: 'Electronics & Telecommunication', placed: 124, total: 160, percentage: 77.5, color: 'bg-amber-600' },
  ];

  // Mock Upcoming Placement Drives
  const upcomingDrives = [
    {
      id: 1,
      company: 'TCS Digital',
      role: 'System Engineer / Digital Innovator',
      package: '₹ 7.5 - 9.0 LPA',
      driveDate: '18 Oct 2026',
      eligibleStudents: 420,
      status: 'Registration Open',
      statusBadge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    },
    {
      id: 2,
      company: 'Barclays Global Service Centre',
      role: 'Graduate Analyst (Software)',
      package: '₹ 13.5 LPA',
      driveDate: '22 Oct 2026',
      eligibleStudents: 310,
      status: 'Shortlisting Active',
      statusBadge: 'bg-blue-100 text-blue-800 border-blue-200',
    },
    {
      id: 3,
      company: 'NVIDIA Graphics',
      role: 'Associate Systems Engineer',
      package: '₹ 21.0 LPA',
      driveDate: '28 Oct 2026',
      eligibleStudents: 185,
      status: 'Upcoming',
      statusBadge: 'bg-amber-100 text-amber-800 border-amber-200',
    },
    {
      id: 4,
      company: 'Capgemini Tech Services',
      role: 'Senior Software Analyst',
      package: '₹ 7.5 LPA',
      driveDate: '02 Nov 2026',
      eligibleStudents: 490,
      status: 'Registration Open',
      statusBadge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    },
  ];

  // Mock Recent Student Applications
  const recentApplications = [
    {
      id: 1,
      studentName: 'Aarav Sharma',
      prn: '72014589C',
      company: 'Barclays GSC',
      role: 'Graduate Analyst',
      date: '01 Oct 2026',
      status: 'Shortlisted',
      statusBadge: 'bg-blue-100 text-blue-800',
    },
    {
      id: 2,
      studentName: 'Snehal Patil',
      prn: '72014602J',
      company: 'TCS Digital',
      role: 'System Engineer',
      date: '30 Sep 2026',
      status: 'Applied',
      statusBadge: 'bg-amber-100 text-amber-800',
    },
    {
      id: 3,
      studentName: 'Rohan Deshmukh',
      prn: '72014711K',
      company: 'Persistent Systems',
      role: 'Software Engineer',
      date: '28 Sep 2026',
      status: 'Selected',
      statusBadge: 'bg-emerald-100 text-emerald-800',
    },
    {
      id: 4,
      studentName: 'Neha Kulkarni',
      prn: '72014833E',
      company: 'NVIDIA Graphics',
      role: 'Systems Engineer',
      date: '26 Sep 2026',
      status: 'Rejected',
      statusBadge: 'bg-rose-100 text-rose-800',
    },
  ];

  // Mock Document Verification Activity
  const verificationCounts = {
    verified: 584,
    pending: 38,
    actionRequired: 14,
  };

  const recentVerifications = [
    {
      studentName: 'Pooja Jadhav',
      docType: 'Semester 6 Marksheet',
      branch: 'Computer Engg',
      status: 'Pending',
      time: '15 mins ago',
    },
    {
      studentName: 'Kunal Shinde',
      docType: 'Master Placement Resume',
      branch: 'IT',
      status: 'Verified',
      time: '1 hour ago',
    },
    {
      studentName: 'Aditya Joshi',
      docType: '12th HSC Marksheet',
      branch: 'AI & DS',
      status: 'Pending',
      time: '3 hours ago',
    },
    {
      studentName: 'Tanvi More',
      docType: 'Govt Photo ID (Aadhar)',
      branch: 'E&TC',
      status: 'Verified',
      time: 'Yesterday',
    },
  ];

  // Mock Announcements
  const announcements = [
    {
      id: 1,
      title: 'Barclays Hack-a-Hire 2026 Campus Registration Notice',
      date: '02 Oct 2026',
      audience: 'Final Year CS / IT / AI-DS',
      tag: 'Urgent',
      tagColor: 'bg-red-100 text-red-700',
    },
    {
      id: 2,
      title: 'Mandatory Resume Verification Drive for Phase-1 Campus Placements',
      date: '30 Sep 2026',
      audience: 'All Registered Final Year Students',
      tag: 'Important',
      tagColor: 'bg-amber-100 text-amber-700',
    },
    {
      id: 3,
      title: 'Upcoming Technical Pre-Placement Talk: NVIDIA Embedded AI Team',
      date: '28 Sep 2026',
      audience: 'CS / E&TC Students',
      tag: 'Event',
      tagColor: 'bg-blue-100 text-blue-700',
    },
  ];

  // Mock Coordinator Activities
  const recentActivities = [
    {
      id: 1,
      action: 'Published new placement drive',
      details: 'TCS Digital 2026 On-Campus Hiring Drive created and scheduled for 18 Oct.',
      time: '2 hours ago',
      icon: Briefcase,
      iconColor: 'bg-blue-100 text-[#1e3c72]',
    },
    {
      id: 2,
      action: 'Shortlisted 42 eligible candidates',
      details: 'Barclays GSC Technical Round 1 shortlist list released to students.',
      time: '5 hours ago',
      icon: UserCheck,
      iconColor: 'bg-emerald-100 text-emerald-700',
    },
    {
      id: 3,
      action: 'Verified batch documents',
      details: 'Approved 26 Master Resumes for Department of Computer Engineering.',
      time: 'Yesterday at 4:30 PM',
      icon: ShieldCheck,
      iconColor: 'bg-purple-100 text-purple-700',
    },
    {
      id: 4,
      action: 'Published placement circular',
      details: 'Sent notice regarding mandatory Phase-1 mock aptitude test schedule.',
      time: '2 days ago',
      icon: Bell,
      iconColor: 'bg-amber-100 text-amber-700',
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f7fb] flex flex-col lg:flex-row font-['Poppins',sans-serif]">
      {/* ========================================================================= */}
      {/* SIDEBAR (Desktop Fixed / Mobile Slide-over) */}
      {/* ========================================================================= */}

      {/* Mobile Backdrop Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#1e3c72] text-white flex flex-col justify-between shadow-2xl transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:h-screen lg:sticky lg:top-0 ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header / Logo */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shadow-md">
                <img src={collegeLogo} alt="KK Wagh Logo" className="h-8 w-8 object-contain" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white tracking-wide leading-tight">
                  T&P Portal
                </h2>
                <p className="text-[11px] text-blue-200 font-medium">K.K. Wagh, Nashik</p>
              </div>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="lg:hidden text-white/80 hover:text-white p-1 rounded-md"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Coordinator Profile Pill (Sidebar) */}
          <div className="mx-4 my-3 p-3 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#ffcc00] text-[#1e3c72] font-bold flex items-center justify-center text-sm shadow-inner">
              {coordinatorName.charAt(0).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-white truncate">{coordinatorName}</p>
              <p className="text-[10px] text-blue-200 truncate">T&P Coordinator • Placement Cell</p>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1 custom-scrollbar">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveNav(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all duration-150 group ${
                    isActive
                      ? 'bg-white/15 text-white shadow-sm border-l-4 border-[#ffcc00]'
                      : 'text-blue-100/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`w-4 h-4 transition-colors ${
                        isActive ? 'text-[#ffcc00]' : 'text-blue-200 group-hover:text-white'
                      }`}
                    />
                    <span>{item.label}</span>
                  </div>
                  {item.id === 'documents' && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-amber-500 text-white">
                      38 Pending
                    </span>
                  )}
                  {item.id === 'drives' && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500 text-white">
                      4 Active
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Sidebar Footer / Logout */}
          <div className="p-4 border-t border-white/10">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-lg bg-red-600/20 hover:bg-red-600 text-red-200 hover:text-white text-xs font-semibold transition-all duration-200 border border-red-500/30"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* ========================================================================= */}
      {/* MAIN CONTENT AREA */}
      {/* ========================================================================= */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label="Open sidebar menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-[#1e3c72] leading-tight">
                T&P Coordinator Portal
              </h1>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                Central Placement Cell • Academic Year 2026-27
              </p>
            </div>
          </div>

          {/* Header Right: Notification & Profile Badge */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Notification Button */}
            <button
              className="relative p-2 rounded-full text-slate-600 hover:text-[#1e3c72] hover:bg-slate-100 transition-colors"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#ffcc00] ring-2 ring-white animate-pulse" />
            </button>

            {/* Profile Avatar Pill */}
            <div className="flex items-center gap-2.5 pl-3 border-l border-slate-200">
              <div className="w-9 h-9 rounded-full bg-[#1e3c72] text-white flex items-center justify-center font-bold text-sm shadow-sm">
                {coordinatorName.charAt(0).toUpperCase()}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-xs font-semibold text-slate-800 leading-tight">{coordinatorName}</p>
                <p className="text-[11px] text-slate-500">{coordinatorEmail}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* Welcome Banner */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1e3c72] via-[#2a5298] to-[#1e3c72] p-6 text-white shadow-lg">
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-[11px] font-semibold text-[#ffcc00] mb-2.5 border border-white/10">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Placement Season 2026-27 • Live Management</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-1.5">
                Welcome back, {coordinatorName}! 📋
              </h2>
              <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                Monitor student verification, coordinate on-campus recruitment drives, track branch-wise statistics, and publish official placement notices.
              </p>
            </div>
            {/* Subtle decorative circles */}
            <div className="absolute right-0 top-0 -mt-10 -mr-10 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />
            <div className="absolute right-28 bottom-0 -mb-12 w-48 h-48 rounded-full bg-[#ffcc00]/10 pointer-events-none" />
          </div>

          {/* ========================================================================= */}
          {/* A. PLACEMENT OVERVIEW */}
          {/* ========================================================================= */}
          <section>
            <div className="flex items-center justify-between mb-3.5">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#1e3c72]" />
                Placement Overview & Statistics
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
              {statistics.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={idx}
                    className={`bg-white rounded-xl p-4 shadow-sm border border-slate-200 border-l-4 ${stat.accent} transition-transform hover:-translate-y-0.5 duration-200`}
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] font-semibold text-slate-600 uppercase tracking-wider">
                        {stat.title}
                      </p>
                      <div className={`p-1.5 rounded-lg ${stat.iconBg}`}>
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                    </div>
                    <p className="text-xl font-bold text-[#1e3c72] mt-2 mb-0.5">{stat.value}</p>
                    <p className="text-[10px] text-slate-500 font-medium leading-tight">{stat.subtitle}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Grid: Company-wise Placements & Branch-wise Statistics */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* ========================================================================= */}
            {/* B. COMPANY-WISE PLACEMENTS (2 Cols on lg) */}
            {/* ========================================================================= */}
            <section className="lg:col-span-2 bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                  <div>
                    <h3 className="text-base font-bold text-[#1e3c72] flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-[#2a5298]" />
                      Company-wise Placements
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Recruitment summary across major hiring partners
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#1e3c72] bg-blue-50 px-2.5 py-1 rounded-md">
                    Top Recruiters
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-600">
                    <thead className="bg-slate-50 text-[11px] uppercase font-bold text-slate-700 border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-3">Company</th>
                        <th className="py-2.5 px-3 text-center">Selected</th>
                        <th className="py-2.5 px-3 text-right">Highest Package</th>
                        <th className="py-2.5 px-3 text-right">Avg. Package</th>
                        <th className="py-2.5 px-3 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {companyPlacements.map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3 px-3 font-semibold text-slate-800">{item.company}</td>
                          <td className="py-3 px-3 text-center font-bold text-[#1e3c72]">
                            {item.selected} Students
                          </td>
                          <td className="py-3 px-3 text-right font-bold text-emerald-700">
                            {item.highestPackage}
                          </td>
                          <td className="py-3 px-3 text-right text-slate-700 font-medium">
                            {item.avgPackage}
                          </td>
                          <td className="py-3 px-3 text-center">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                                item.status === 'Completed'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-blue-100 text-blue-800'
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* ========================================================================= */}
            {/* C. BRANCH-WISE PLACEMENT STATISTICS (1 Col on lg) */}
            {/* ========================================================================= */}
            <section className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <div>
                  <h3 className="text-base font-bold text-[#1e3c72] flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-[#2a5298]" />
                    Branch-wise Statistics
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Department placement percentages
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {branchStats.map((branch, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800">{branch.branch}</span>
                      <span className="font-bold text-[#1e3c72]">{branch.percentage}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-2 rounded-full ${branch.color}`}
                        style={{ width: `${branch.percentage}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-500">
                      <span>{branch.placed} Placed</span>
                      <span>Total: {branch.total}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Grid: Upcoming Drives and Recent Applications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* ========================================================================= */}
            {/* D. UPCOMING PLACEMENT DRIVES */}
            {/* ========================================================================= */}
            <section className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <div>
                  <h3 className="text-base font-bold text-[#1e3c72] flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-[#2a5298]" />
                    Upcoming Placement Drives
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Active schedules and registration status
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#1e3c72] bg-blue-50 px-2.5 py-1 rounded-md">
                  {upcomingDrives.length} Scheduled
                </span>
              </div>

              <div className="space-y-3.5">
                {upcomingDrives.map((drive) => (
                  <div
                    key={drive.id}
                    className="p-3.5 rounded-xl border border-slate-200 bg-[#fafcff] hover:border-[#2a5298] transition-all"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-bold text-slate-900">{drive.company}</h4>
                          <span
                            className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${drive.statusBadge}`}
                          >
                            {drive.status}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600 mt-0.5">{drive.role}</p>
                      </div>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                        {drive.package}
                      </span>
                    </div>

                    <div className="mt-2.5 pt-2 border-t border-slate-200/70 flex items-center justify-between text-[11px] text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>Date: <strong>{drive.driveDate}</strong></span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-slate-400" />
                        <span>Eligible: <strong>{drive.eligibleStudents}</strong></span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ========================================================================= */}
            {/* E. RECENT STUDENT APPLICATIONS */}
            {/* ========================================================================= */}
            <section className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <div>
                  <h3 className="text-base font-bold text-[#1e3c72] flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#2a5298]" />
                    Recent Student Applications
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Latest submissions received across drives
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {recentApplications.map((app) => (
                  <div
                    key={app.id}
                    className="p-3 rounded-xl border border-slate-100 bg-[#fafcff] flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
                  >
                    <div>
                      <p className="text-xs font-bold text-slate-900">{app.studentName}</p>
                      <p className="text-[11px] text-slate-600">
                        {app.company} • {app.role}
                      </p>
                      <p className="text-[10px] text-slate-400">PRN: {app.prn} • Applied: {app.date}</p>
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md ${app.statusBadge}`}>
                      {app.status}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Grid: Document Verification, Announcements, Recent Activities */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* ========================================================================= */}
            {/* F. DOCUMENT VERIFICATION */}
            {/* ========================================================================= */}
            <section className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <div>
                  <h3 className="text-base font-bold text-[#1e3c72] flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-[#2a5298]" />
                    Document Verification
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Student eligibility checks
                  </p>
                </div>
              </div>

              {/* Counts Badge Summary */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="bg-emerald-50 border border-emerald-200 p-2 rounded-xl text-center">
                  <p className="text-base font-bold text-emerald-800">{verificationCounts.verified}</p>
                  <p className="text-[10px] text-emerald-700 font-medium">Verified</p>
                </div>
                <div className="bg-amber-50 border border-amber-200 p-2 rounded-xl text-center">
                  <p className="text-base font-bold text-amber-800">{verificationCounts.pending}</p>
                  <p className="text-[10px] text-amber-700 font-medium">Pending</p>
                </div>
                <div className="bg-rose-50 border border-rose-200 p-2 rounded-xl text-center">
                  <p className="text-base font-bold text-rose-800">{verificationCounts.actionRequired}</p>
                  <p className="text-[10px] text-rose-700 font-medium">Action Req.</p>
                </div>
              </div>

              {/* Recent Verification Activity */}
              <div className="space-y-2.5">
                {recentVerifications.map((doc, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg border border-slate-100 bg-slate-50/70 flex items-center justify-between text-xs"
                  >
                    <div>
                      <p className="font-semibold text-slate-800">{doc.studentName}</p>
                      <p className="text-[10px] text-slate-500">
                        {doc.docType} • {doc.branch}
                      </p>
                    </div>
                    <div className="text-right">
                      <span
                        className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                          doc.status === 'Verified'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {doc.status}
                      </span>
                      <p className="text-[9px] text-slate-400 mt-0.5">{doc.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ========================================================================= */}
            {/* G. ANNOUNCEMENTS */}
            {/* ========================================================================= */}
            <section className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <div>
                  <h3 className="text-base font-bold text-[#1e3c72] flex items-center gap-2">
                    <Bell className="w-4 h-4 text-[#2a5298]" />
                    T&P Announcements
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Published campus placement notices
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {announcements.map((item) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-blue-50/30 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-bold text-slate-900 leading-snug">{item.title}</h4>
                      <span
                        className={`text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0 ${item.tagColor}`}
                      >
                        {item.tag}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
                      <span>Audience: {item.audience}</span>
                      <span>{item.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ========================================================================= */}
            {/* H. RECENT ACTIVITIES */}
            {/* ========================================================================= */}
            <section className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <div>
                  <h3 className="text-base font-bold text-[#1e3c72] flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#2a5298]" />
                    Recent Activities
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Coordinator actions log
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {recentActivities.map((act) => {
                  const Icon = act.icon;
                  return (
                    <div key={act.id} className="flex items-start gap-3 text-xs">
                      <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${act.iconColor}`}>
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="overflow-hidden">
                        <p className="font-semibold text-slate-800 leading-tight">{act.action}</p>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{act.details}</p>
                        <p className="text-[9px] text-slate-400 mt-1">{act.time}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
