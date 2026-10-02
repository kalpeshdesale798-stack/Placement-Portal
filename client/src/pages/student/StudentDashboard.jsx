import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Briefcase,
  FileText,
  FileCheck,
  GraduationCap,
  Users,
  MessageSquareQuote,
  Bell,
  LogOut,
  Calendar,
  Building2,
  Clock,
  TrendingUp,
  Award,
  IndianRupee,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Menu,
  X,
  ChevronRight,
  ExternalLink,
  Sparkles,
  ArrowUpRight,
  Filter,
  Loader2
} from 'lucide-react';
import collegeLogo from '../../assets/kk-wagh-logo.png';
import { getStudentProfile } from '../../services/studentService';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('dashboard');
  const [student, setStudent] = useState(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [profileError, setProfileError] = useState(null);

  useEffect(() => {
    // Initial sync with cached localStorage data
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setStudent(JSON.parse(storedUser));
      }
    } catch (err) {
      console.error('Failed to parse cached user from localStorage', err);
    }

    let isMounted = true;
    const fetchProfile = async () => {
      try {
        setIsLoadingProfile(true);
        const data = await getStudentProfile();
        if (isMounted && data) {
          setStudent(data);
          setProfileError(null);
          // Update cached user in localStorage
          try {
            const storedUser = localStorage.getItem('user');
            const currentUser = storedUser ? JSON.parse(storedUser) : {};
            localStorage.setItem('user', JSON.stringify({ ...currentUser, ...data }));
          } catch (e) {
            console.error('Failed to update localStorage user', e);
          }
        }
      } catch (err) {
        console.error('Error fetching student profile:', err);
        if (err.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/login');
          return;
        }
        if (isMounted) {
          setProfileError(err.message || 'Failed to load live student profile');
        }
      } finally {
        if (isMounted) {
          setIsLoadingProfile(false);
        }
      }
    };

    fetchProfile();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const studentName = student?.name || 'Student';
  const studentEmail = student?.email || 'student@kkwagh.edu.in';
  const studentPRN = student?.prn || '';
  const studentBranch = student?.branch || '';
  const studentYear = student?.year ? `Year ${student.year}` : '';

  // Navigation Items
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'drives', label: 'Placement Drives', icon: Briefcase },
    { id: 'applications', label: 'Applications', icon: FileText },
    { id: 'resume', label: 'Resume', icon: FileCheck },
    { id: 'tests', label: 'Aptitude Tests', icon: GraduationCap },
    { id: 'alumni', label: 'Alumni Connect', icon: Users },
    { id: 'experiences', label: 'Interview Experiences', icon: MessageSquareQuote },
    { id: 'announcements', label: 'Announcements', icon: Bell },
  ];

  // Mock Placement Statistics
  const statistics = [
    {
      title: 'Placement Percentage',
      value: '88.4%',
      subtitle: '+4.2% from last academic year',
      icon: TrendingUp,
      accent: 'border-l-[#1e3c72]',
      iconBg: 'bg-blue-50 text-[#1e3c72]',
    },
    {
      title: 'Highest Package',
      value: '₹ 44.0 LPA',
      subtitle: 'Offered by Microsoft',
      icon: Award,
      accent: 'border-l-[#ffcc00]',
      iconBg: 'bg-amber-50 text-amber-600',
    },
    {
      title: 'Average Package',
      value: '₹ 8.65 LPA',
      subtitle: 'Across all engineering branches',
      icon: IndianRupee,
      accent: 'border-l-[#2a5298]',
      iconBg: 'bg-indigo-50 text-[#2a5298]',
    },
    {
      title: 'Companies Visited',
      value: '142+',
      subtitle: '28 upcoming this month',
      icon: Building2,
      accent: 'border-l-emerald-600',
      iconBg: 'bg-emerald-50 text-emerald-600',
    },
  ];

  // Mock Upcoming Placement Drives
  const upcomingDrives = [
    {
      id: 1,
      company: 'TCS Digital',
      role: 'System Engineer / Digital Innovator',
      package: '₹ 7.5 - 9.0 LPA',
      driveDate: '18 Oct 2026',
      eligibility: 'CGPA ≥ 7.0 | BE (CS/IT/E&TC) | No active backlogs',
      type: 'On-Campus',
      deadline: '14 Oct 2026',
    },
    {
      id: 2,
      company: 'Barclays Global Service Centre',
      role: 'Graduate Analyst (Software Development)',
      package: '₹ 13.5 LPA',
      driveDate: '22 Oct 2026',
      eligibility: 'CGPA ≥ 7.5 | All Engineering Branches',
      type: 'On-Campus',
      deadline: '17 Oct 2026',
    },
    {
      id: 3,
      company: 'NVIDIA Graphics',
      role: 'Associate Software & System Engineer',
      package: '₹ 21.0 LPA',
      driveDate: '28 Oct 2026',
      eligibility: 'CGPA ≥ 8.0 | BE (CS/IT) | 75% in 10th & 12th',
      type: 'Pool Campus',
      deadline: '23 Oct 2026',
    },
    {
      id: 4,
      company: 'Capgemini Technology Services',
      role: 'Senior Software Analyst',
      package: '₹ 7.5 LPA',
      driveDate: '02 Nov 2026',
      eligibility: 'CGPA ≥ 6.5 | All Branches | Max 1 backlog allowed',
      type: 'On-Campus',
      deadline: '28 Oct 2026',
    },
  ];

  // Mock Recent Applications
  const recentApplications = [
    {
      id: 1,
      company: 'Deloitte USI',
      role: 'Analyst - Technology Consulting',
      appliedDate: '28 Sep 2026',
      status: 'Shortlisted',
      statusColor: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      id: 2,
      company: 'Persistent Systems',
      role: 'Software Engineer',
      appliedDate: '24 Sep 2026',
      status: 'Selected',
      statusColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    {
      id: 3,
      company: 'LTIMindtree',
      role: 'Graduate Trainee Engineer',
      appliedDate: '15 Sep 2026',
      status: 'Applied',
      statusColor: 'bg-amber-50 text-amber-700 border-amber-200',
    },
    {
      id: 4,
      company: 'Amazon Web Services',
      role: 'Cloud Support Associate',
      appliedDate: '02 Sep 2026',
      status: 'Rejected',
      statusColor: 'bg-rose-50 text-rose-700 border-rose-200',
    },
  ];

  // Mock Document Status
  const documentStatus = [
    { name: 'Master Resume (T&P Format)', status: 'Verified', date: 'Uploaded on 12 Aug 2026' },
    { name: '10th SSC Marksheet', status: 'Verified', date: 'Uploaded on 15 Aug 2026' },
    { name: '12th / Diploma Marksheet', status: 'Verified', date: 'Uploaded on 15 Aug 2026' },
    { name: 'Semester 6 Marksheet', status: 'Pending', date: 'Submitted on 28 Sep 2026' },
    { name: 'Govt. Photo ID (Aadhar Card)', status: 'Verified', date: 'Uploaded on 15 Aug 2026' },
    { name: 'Semester 7 Provisional Grade Card', status: 'Not Uploaded', date: 'Action required' },
  ];

  // Mock Upcoming Aptitude Tests
  const upcomingTests = [
    {
      id: 1,
      title: 'TCS National Qualifier Mock Test',
      organizer: 'T&P Training Cell & Cocubes',
      date: '12 Oct 2026',
      time: '10:00 AM - 11:30 AM',
      duration: '90 Minutes',
      topics: 'Numerical Ability, Verbal Reasoning, Coding (Python/Java/C++)',
      status: 'Active Soon',
    },
    {
      id: 2,
      title: 'Barclays Technical Screening Practice Exam',
      organizer: 'Department of Computer Engineering',
      date: '16 Oct 2026',
      time: '02:00 PM - 03:00 PM',
      duration: '60 Minutes',
      topics: 'Data Structures, OOP, SQL, Problem Solving',
      status: 'Scheduled',
    },
  ];

  // Mock Announcements
  const announcements = [
    {
      id: 1,
      title: 'Barclays Hack-a-Hire 2026 Registration Open',
      date: '02 Oct 2026',
      author: 'T&P Cell, K.K. Wagh',
      tag: 'Urgent',
      tagColor: 'bg-red-100 text-red-700',
      description: 'All final year eligible students must register on the Barclays portal before 15th October 2026 to be considered for the on-campus hiring process.',
    },
    {
      id: 2,
      title: 'Resume Verification Deadline for Phase-1 Campus Placements',
      date: '30 Sep 2026',
      author: 'Prof. P. K. Shah (TPO)',
      tag: 'Important',
      tagColor: 'bg-amber-100 text-amber-700',
      description: 'Ensure all semester marksheets and your standardized resume are verified by your respective departmental placement coordinators by 10th October.',
    },
    {
      id: 3,
      title: 'Alumni Mentorship Session: Cracking SDE Roles at Product Giants',
      date: '27 Sep 2026',
      author: 'Alumni Relations Cell',
      tag: 'Webinar',
      tagColor: 'bg-blue-100 text-blue-700',
      description: 'Join our alumni session with Er. Aniket Shinde (SDE-2 at Microsoft) this Saturday at 5:00 PM on Google Meet. Link will be shared via email.',
    },
  ];

  // Mock Recent Interview Experiences
  const interviewExperiences = [
    {
      id: 1,
      studentName: 'Sneha Deshmukh',
      branch: 'Computer Engineering (2025 Batch)',
      company: 'Microsoft',
      role: 'Software Development Engineer',
      package: '₹ 44.0 LPA',
      difficulty: 'Medium - Hard',
      summary: '3 Technical rounds focusing on Trees, Dynamic Programming, and Low-Level Design, followed by 1 AA (As-Appropriate) Hiring Manager round.',
      tips: 'Master LeetCode Mediums on Graph & DP. Be thorough with your final year capstone project architecture.',
    },
    {
      id: 2,
      studentName: 'Rohan Kulkarni',
      branch: 'Information Technology (2025 Batch)',
      company: 'Barclays',
      role: 'Graduate Analyst',
      package: '₹ 13.5 LPA',
      difficulty: 'Medium',
      summary: 'Online assessment of 90 mins (MCQs + 2 coding questions) followed by 1 combined technical + core values behavioral interview.',
      tips: 'Strong grasp on OOP concepts, SQL joins, and Barclays core values (Respect, Integrity, Service, Excellence).',
    },
    {
      id: 3,
      studentName: 'Pranav Patil',
      branch: 'Electronics & Telecommunication (2025 Batch)',
      company: 'Persistent Systems',
      role: 'Software Engineer',
      package: '₹ 9.0 LPA',
      difficulty: 'Medium',
      summary: 'Martian Track assessment followed by 2 technical rounds on DBMS, Operating Systems, and Java basics.',
      tips: 'Revise core CS fundamentals and project implementation details thoroughly.',
    },
  ];

  const getDocStatusBadge = (status) => {
    switch (status) {
      case 'Verified':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Verified
          </span>
        );
      case 'Pending':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-full bg-amber-100 text-amber-800 border border-amber-200">
            <Clock className="w-3.5 h-3.5" />
            Pending
          </span>
        );
      case 'Not Uploaded':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-full bg-rose-100 text-rose-800 border border-rose-200">
            <AlertCircle className="w-3.5 h-3.5" />
            Not Uploaded
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f7fb] flex flex-col lg:flex-row font-['Poppins',sans-serif]">
      {/* ========================================================================= */}
      {/* SIDEBAR (Desktop Fixed / Mobile Slide-over) */}
      {/* ========================================================================= */}

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar Component */}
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
                  Placement Portal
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

          {/* Student Quick Pill (Sidebar) */}
          <div className="mx-4 my-3 p-3 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#ffcc00] text-[#1e3c72] font-bold flex items-center justify-center text-sm shadow-inner shrink-0">
              {studentName.charAt(0).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-white truncate">{studentName}</p>
              <p className="text-[10px] text-blue-200 truncate">
                {studentBranch ? studentBranch : 'Student'} {studentYear ? `• ${studentYear}` : '• Batch 2026'}
              </p>
              {studentPRN && (
                <p className="text-[10px] text-[#ffcc00] font-mono truncate">PRN: {studentPRN}</p>
              )}
            </div>
          </div>

          {/* Navigation Links */}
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
                    if (item.id === 'profile') {
                      navigate('/student/profile');
                    } else if (item.id === 'dashboard') {
                      navigate('/student/dashboard');
                    }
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
                  {item.id === 'announcements' && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-[#ffcc00] text-[#1e3c72]">
                      3
                    </span>
                  )}
                  {item.id === 'drives' && (
                    <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500 text-white">
                      4 New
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
                Student Placement Portal
              </h1>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                Training & Placement Cell • Academic Year 2026-27
              </p>
            </div>
          </div>

          {/* Header Right: Notifications & User Avatar */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Notification Button */}
            <button
              className="relative p-2 rounded-full text-slate-600 hover:text-[#1e3c72] hover:bg-slate-100 transition-colors"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#ffcc00] ring-2 ring-white animate-pulse" />
            </button>

            {/* User Profile Pill */}
            <div className="flex items-center gap-2.5 pl-3 border-l border-slate-200">
              <div className="w-9 h-9 rounded-full bg-[#1e3c72] text-white flex items-center justify-center font-bold text-sm shadow-sm shrink-0">
                {studentName.charAt(0).toUpperCase()}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-xs font-semibold text-slate-800 leading-tight">{studentName}</p>
                <p className="text-[11px] text-slate-500">{studentEmail}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Main Content Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {/* ========================================================================= */}
          {/* Welcome Banner */}
          {/* ========================================================================= */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1e3c72] via-[#2a5298] to-[#1e3c72] p-6 text-white shadow-lg">
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-[11px] font-semibold text-[#ffcc00] mb-2.5 border border-white/10">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Phase-1 Campus Placement Drive 2026 is Live</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-1.5">
                Welcome back, {studentName}! 👋
              </h2>

              {/* Student Identity Tags (Real DB Data) */}
              <div className="flex flex-wrap items-center gap-2 my-2.5">
                {studentBranch && (
                  <span className="inline-flex items-center gap-1 text-[11px] bg-white/15 px-2.5 py-0.5 rounded-full text-blue-100 border border-white/10 font-medium">
                    🎓 {studentBranch}
                  </span>
                )}
                {studentYear && (
                  <span className="inline-flex items-center gap-1 text-[11px] bg-white/15 px-2.5 py-0.5 rounded-full text-blue-100 border border-white/10 font-medium">
                    📚 {studentYear}
                  </span>
                )}
                {studentPRN && (
                  <span className="inline-flex items-center gap-1 text-[11px] bg-white/15 px-2.5 py-0.5 rounded-full text-[#ffcc00] border border-white/10 font-mono font-medium">
                    🆔 PRN: {studentPRN}
                  </span>
                )}
                {isLoadingProfile && (
                  <span className="inline-flex items-center gap-1 text-[10px] text-blue-200">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    Syncing live profile...
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                Stay updated with ongoing on-campus drives, track your job applications, and prepare
                with mock aptitude tests and real interview experiences.
              </p>
            </div>
            {/* Subtle decorative circles */}
            <div className="absolute right-0 top-0 -mt-10 -mr-10 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />
            <div className="absolute right-28 bottom-0 -mb-12 w-48 h-48 rounded-full bg-[#ffcc00]/10 pointer-events-none" />
          </div>

          {/* ========================================================================= */}
          {/* A. PLACEMENT STATISTICS */}
          {/* ========================================================================= */}
          <section>
            <div className="flex items-center justify-between mb-3.5">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#1e3c72]" />
                Placement Overview & Highlights
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {statistics.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={idx}
                    className={`bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-slate-200 border-l-4 ${stat.accent} transition-transform hover:-translate-y-0.5 duration-200`}
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                        {stat.title}
                      </p>
                      <div className={`p-2 rounded-lg ${stat.iconBg}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-[#1e3c72] mt-2 mb-1">{stat.value}</p>
                    <p className="text-[11px] text-slate-500 font-medium">{stat.subtitle}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 2-Column Grid for Drives and Applications */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* ========================================================================= */}
            {/* B. UPCOMING PLACEMENT DRIVES (2 Cols on lg) */}
            {/* ========================================================================= */}
            <section className="lg:col-span-2 bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                  <div>
                    <h3 className="text-base font-bold text-[#1e3c72] flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-[#2a5298]" />
                      Upcoming Placement Drives
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Opportunities open for your branch & batch
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#1e3c72] bg-blue-50 px-2.5 py-1 rounded-md">
                    {upcomingDrives.length} Drives Open
                  </span>
                </div>

                <div className="space-y-3.5">
                  {upcomingDrives.map((drive) => (
                    <div
                      key={drive.id}
                      className="p-4 rounded-xl border border-slate-200 hover:border-[#2a5298] hover:shadow-md transition-all duration-200 bg-[#fafcff]"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-bold text-slate-900">{drive.company}</h4>
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-[#1e3c72]">
                              {drive.type}
                            </span>
                          </div>
                          <p className="text-xs font-medium text-slate-700 mt-0.5">{drive.role}</p>
                        </div>
                        <div className="text-left sm:text-right">
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md inline-block">
                            {drive.package}
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-slate-200/70 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-600">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>
                            Drive Date: <strong>{drive.driveDate}</strong>
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          <span>
                            Apply Before: <strong className="text-rose-600">{drive.deadline}</strong>
                          </span>
                        </div>
                      </div>

                      <div className="mt-2.5 text-[11px] text-slate-500 bg-slate-100/80 p-2 rounded-lg">
                        <strong>Eligibility:</strong> {drive.eligibility}
                      </div>

                      <div className="mt-3 flex items-center justify-end gap-2">
                        <button className="px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-[#1e3c72] hover:bg-slate-200/60 rounded-lg transition-colors">
                          View Details
                        </button>
                        <button className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#1e3c72] hover:bg-[#2a5298] rounded-lg shadow-sm transition-colors flex items-center gap-1.5">
                          <span>Apply Now</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Right Column: Applications & Aptitude Test */}
            <div className="space-y-6">
              {/* ========================================================================= */}
              {/* C. RECENT APPLICATIONS */}
              {/* ========================================================================= */}
              <section className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                  <h3 className="text-sm font-bold text-[#1e3c72] flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#2a5298]" />
                    Recent Applications
                  </h3>
                  <span className="text-[11px] font-semibold text-slate-500">Track Status</span>
                </div>

                <div className="space-y-3">
                  {recentApplications.map((app) => (
                    <div
                      key={app.id}
                      className="p-3 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-bold text-slate-800">{app.company}</p>
                          <p className="text-[11px] text-slate-600">{app.role}</p>
                          <p className="text-[10px] text-slate-400 mt-1">
                            Applied on {app.appliedDate}
                          </p>
                        </div>
                        <span
                          className={`text-[10px] font-bold px-2 py-1 rounded-md border ${app.statusColor}`}
                        >
                          {app.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ========================================================================= */}
              {/* E. UPCOMING APTITUDE TEST */}
              {/* ========================================================================= */}
              <section className="bg-gradient-to-br from-indigo-900 to-[#1e3c72] text-white rounded-2xl p-5 shadow-md">
                <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[#ffcc00]" />
                    Upcoming Aptitude Test
                  </h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#ffcc00] text-[#1e3c72]">
                    Mandatory
                  </span>
                </div>

                {upcomingTests.slice(0, 1).map((test) => (
                  <div key={test.id} className="space-y-2.5">
                    <h4 className="text-sm font-bold text-white">{test.title}</h4>
                    <p className="text-[11px] text-blue-200">{test.organizer}</p>

                    <div className="bg-white/10 p-2.5 rounded-xl space-y-1 text-[11px] text-blue-100">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#ffcc00]" />
                        <span>Date: {test.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#ffcc00]" />
                        <span>Time: {test.time} ({test.duration})</span>
                      </div>
                    </div>

                    <p className="text-[10px] text-blue-200/90 leading-tight">
                      <strong>Topics:</strong> {test.topics}
                    </p>

                    <button className="w-full mt-2 py-2 px-3 bg-[#ffcc00] hover:bg-yellow-400 text-[#1e3c72] font-bold text-xs rounded-lg transition-colors shadow-sm flex items-center justify-center gap-1.5">
                      <span>View Test Instructions</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </section>
            </div>
          </div>

          {/* 2-Column Grid for Document Status and Announcements */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* ========================================================================= */}
            {/* D. DOCUMENT STATUS */}
            {/* ========================================================================= */}
            <section className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <div>
                  <h3 className="text-base font-bold text-[#1e3c72] flex items-center gap-2">
                    <FileCheck className="w-4 h-4 text-[#2a5298]" />
                    Document & Verification Status
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Required for campus placement eligibility
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {documentStatus.map((doc, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-slate-100 bg-[#fafcff] flex items-center justify-between gap-3"
                  >
                    <div className="overflow-hidden">
                      <p className="text-xs font-semibold text-slate-800 truncate">{doc.name}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">{doc.date}</p>
                    </div>
                    <div className="shrink-0">{getDocStatusBadge(doc.status)}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* ========================================================================= */}
            {/* F. ANNOUNCEMENTS */}
            {/* ========================================================================= */}
            <section className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <div>
                  <h3 className="text-base font-bold text-[#1e3c72] flex items-center gap-2">
                    <Bell className="w-4 h-4 text-[#2a5298]" />
                    T&P Cell Announcements
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Latest circulars and recruitment notices
                  </p>
                </div>
              </div>

              <div className="space-y-3.5">
                {announcements.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-blue-50/30 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-bold text-slate-900 leading-snug">{item.title}</h4>
                      <span
                        className={`text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0 ${item.tagColor}`}
                      >
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between text-[10px] text-slate-400 pt-1.5 border-t border-slate-200/50">
                      <span>By: {item.author}</span>
                      <span>{item.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* ========================================================================= */}
          {/* G. RECENT INTERVIEW EXPERIENCES */}
          {/* ========================================================================= */}
          <section className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <div>
                <h3 className="text-base font-bold text-[#1e3c72] flex items-center gap-2">
                  <MessageSquareQuote className="w-4 h-4 text-[#2a5298]" />
                  Recent Interview Experiences & Senior Tips
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Learn from successful alumni and placed seniors
                </p>
              </div>
              <span className="text-xs font-semibold text-[#1e3c72] hover:underline cursor-pointer hidden sm:block">
                View All Experiences &rarr;
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {interviewExperiences.map((exp) => (
                <div
                  key={exp.id}
                  className="rounded-xl border border-slate-200 p-4 bg-[#fafcff] flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-blue-100 text-[#1e3c72]">
                        {exp.company}
                      </span>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                        {exp.package}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900">{exp.role}</h4>
                    <p className="text-[10px] text-slate-500">
                      {exp.studentName} • {exp.branch}
                    </p>

                    <div className="mt-3 text-[11px] text-slate-600 bg-white p-2.5 rounded-lg border border-slate-100">
                      <p className="font-semibold text-slate-700 mb-1">Rounds Summary:</p>
                      <p className="line-clamp-3">{exp.summary}</p>
                    </div>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-200 text-[10px] text-slate-600">
                    <strong className="text-amber-700">💡 Pro Tip:</strong> {exp.tips}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
