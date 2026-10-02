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
  Building2,
  Calendar,
  Mail,
  Hash,
  BookOpen,
  Award,
  ShieldCheck,
  Menu,
  X,
  ArrowLeft,
  Loader2,
  AlertCircle,
  Edit3,
  Save,
  CheckCircle2,
  Lock
} from 'lucide-react';
import collegeLogo from '../../assets/kk-wagh-logo.png';
import { getStudentProfile, updateStudentProfile } from '../../services/studentService';

export default function StudentProfile() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('profile');
  const [student, setStudent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Edit Mode States
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Form Data
  const [formData, setFormData] = useState({
    name: '',
    prn: '',
    branch: '',
    year: '',
  });

  useEffect(() => {
    // Initial sync from cached localStorage data if present
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const parsed = JSON.parse(storedUser);
        setStudent(parsed);
        setFormData({
          name: parsed.name || '',
          prn: parsed.prn || '',
          branch: parsed.branch || '',
          year: parsed.year ? String(parsed.year) : '',
        });
      }
    } catch (err) {
      console.error('Failed to parse cached user', err);
    }

    let isMounted = true;
    const fetchProfile = async () => {
      try {
        setIsLoading(true);
        const data = await getStudentProfile();
        if (isMounted && data) {
          setStudent(data);
          setFormData({
            name: data.name || '',
            prn: data.prn || '',
            branch: data.branch || '',
            year: data.year ? String(data.year) : '',
          });
          setError(null);
          // Sync with localStorage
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
          setError(err.message || 'Failed to load profile data from server');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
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

  const handleNavClick = (id) => {
    setActiveNav(id);
    setIsMobileMenuOpen(false);
    if (id === 'dashboard') {
      navigate('/student/dashboard');
    } else if (id === 'profile') {
      navigate('/student/profile');
    }
  };

  const handleStartEdit = () => {
    setFormData({
      name: student?.name || '',
      prn: student?.prn || '',
      branch: student?.branch || '',
      year: student?.year ? String(student.year) : '',
    });
    setSaveError(null);
    setSuccessMessage(null);
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setFormData({
      name: student?.name || '',
      prn: student?.prn || '',
      branch: student?.branch || '',
      year: student?.year ? String(student.year) : '',
    });
    setSaveError(null);
    setIsEditing(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (saveError) {
      setSaveError(null);
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (isSaving) return;

    // Frontend validation
    const trimmedName = formData.name.trim();
    if (!trimmedName) {
      setSaveError('Full Name cannot be empty.');
      return;
    }

    if (formData.year) {
      const yearNum = Number(formData.year);
      if (!Number.isInteger(yearNum) || yearNum < 1 || yearNum > 4) {
        setSaveError('Academic Year must be between 1 and 4.');
        return;
      }
    }

    setIsSaving(true);
    setSaveError(null);
    setSuccessMessage(null);

    try {
      const updatedPayload = {
        name: trimmedName,
        prn: formData.prn.trim(),
        branch: formData.branch.trim(),
        year: formData.year ? Number(formData.year) : undefined,
      };

      const updatedData = await updateStudentProfile(updatedPayload);

      // Update state immediately
      setStudent(updatedData);
      setFormData({
        name: updatedData.name || '',
        prn: updatedData.prn || '',
        branch: updatedData.branch || '',
        year: updatedData.year ? String(updatedData.year) : '',
      });

      // Synchronize localStorage user object
      try {
        const storedUser = localStorage.getItem('user');
        const currentUser = storedUser ? JSON.parse(storedUser) : {};
        localStorage.setItem('user', JSON.stringify({ ...currentUser, ...updatedData }));
      } catch (err) {
        console.error('Failed to sync updated user to localStorage', err);
      }

      setIsEditing(false);
      setSuccessMessage('Profile updated successfully');

      // Auto-hide success message after 4 seconds
      setTimeout(() => {
        setSuccessMessage(null);
      }, 4000);
    } catch (err) {
      console.error('Error updating profile:', err);
      if (err.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
        return;
      }
      setSaveError(err.message || 'Failed to update profile. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const studentName = student?.name || 'Student';
  const studentEmail = student?.email || 'student@kkwagh.edu.in';
  const studentPRN = student?.prn || 'Not Provided';
  const studentBranch = student?.branch || 'Not Assigned';
  const studentYear = student?.year ? `Year ${student.year}` : 'Not Specified';
  const studentRole = student?.role || 'student';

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

  return (
    <div className="min-h-screen bg-[#f4f7fb] flex flex-col lg:flex-row font-['Poppins',sans-serif]">
      {/* ========================================================================= */}
      {/* SIDEBAR */}
      {/* ========================================================================= */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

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

          {/* Student Quick Pill */}
          <div className="mx-4 my-3 p-3 rounded-xl bg-white/10 border border-white/10 backdrop-blur-sm flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#ffcc00] text-[#1e3c72] font-bold flex items-center justify-center text-sm shadow-inner shrink-0">
              {studentName.charAt(0).toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-white truncate">{studentName}</p>
              <p className="text-[10px] text-blue-200 truncate">
                {student?.branch ? student.branch : 'Student'} {student?.year ? `• Year ${student.year}` : '• Batch 2026'}
              </p>
              {student?.prn && (
                <p className="text-[10px] text-[#ffcc00] font-mono truncate">PRN: {student.prn}</p>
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
                  onClick={() => handleNavClick(item.id)}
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
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => navigate('/student/dashboard')}
                className="hidden sm:flex items-center gap-1 text-xs text-[#1e3c72] hover:underline font-semibold"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Dashboard</span>
              </button>
              <span className="hidden sm:inline text-slate-300">|</span>
              <h1 className="text-base sm:text-lg font-bold text-[#1e3c72] leading-tight">
                Student Profile
              </h1>
            </div>
          </div>

          {/* Header Right */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              className="relative p-2 rounded-full text-slate-600 hover:text-[#1e3c72] hover:bg-slate-100 transition-colors"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#ffcc00] ring-2 ring-white animate-pulse" />
            </button>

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

        {/* Profile Content Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-5xl mx-auto w-full">
          {/* Success Banner */}
          {successMessage && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center justify-between shadow-sm animate-in fade-in duration-200">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-semibold">{successMessage}</span>
              </div>
              <button
                onClick={() => setSuccessMessage(null)}
                className="text-emerald-700 hover:text-emerald-900 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Fetch Error Banner */}
          {error && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Profile Overview Card */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
              {/* Avatar Initial */}
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-tr from-[#1e3c72] to-[#2a5298] text-[#ffcc00] font-bold text-4xl sm:text-5xl flex items-center justify-center shadow-lg border-4 border-white ring-2 ring-slate-100 shrink-0">
                {studentName.charAt(0).toUpperCase()}
              </div>

              {/* Header Info */}
              <div className="flex-1 text-center sm:text-left space-y-2 w-full">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#1e3c72]">
                      {studentName}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500">{studentEmail}</p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 text-[#1e3c72] border border-blue-200">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#1e3c72]" />
                      {studentRole === 'student' ? 'Verified Student' : studentRole}
                    </span>
                    {!isEditing && (
                      <button
                        onClick={handleStartEdit}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#1e3c72] hover:bg-[#2a5298] text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit Profile</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                  {student?.branch && (
                    <span className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-lg font-medium">
                      🎓 {student.branch}
                    </span>
                  )}
                  {student?.year && (
                    <span className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-lg font-medium">
                      📚 Year {student.year}
                    </span>
                  )}
                  {student?.prn && (
                    <span className="text-xs bg-amber-50 text-amber-900 border border-amber-200 px-3 py-1 rounded-lg font-mono font-semibold">
                      PRN: {student.prn}
                    </span>
                  )}
                  {isLoading && (
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Loader2 className="w-3 h-3 animate-spin" />
                      Updating...
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Personal & Academic Information Section */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 space-y-6">
            <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-[#1e3c72] flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#2a5298]" />
                  Personal & Academic Information
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {isEditing
                    ? 'Update your student details below. Email and role are permanent and cannot be modified.'
                    : 'Verified student credentials recorded in the central placement database'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded ${
                    isEditing ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {isEditing ? 'Editing Mode' : 'Read-Only Record'}
                </span>
              </div>
            </div>

            {/* Validation / Save Error Banner */}
            {saveError && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{saveError}</span>
              </div>
            )}

            {/* Edit Mode Form vs View Mode Grid */}
            {isEditing ? (
              <form onSubmit={handleFormSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Full Name (Editable) */}
                  <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 space-y-1.5">
                    <label
                      htmlFor="edit-name"
                      className="flex items-center gap-2 text-slate-700 text-xs font-semibold"
                    >
                      <User className="w-3.5 h-3.5 text-[#1e3c72]" />
                      <span>Full Name *</span>
                    </label>
                    <input
                      id="edit-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      disabled={isSaving}
                      required
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#1e3c72] focus:ring-1 focus:ring-[#1e3c72] transition-colors"
                    />
                  </div>

                  {/* College Email (Read-Only) */}
                  <div className="p-4 rounded-xl bg-slate-100/80 border border-slate-200 space-y-1.5">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
                      <div className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-slate-500" />
                        <span>College Email</span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10px] text-slate-500 font-medium">
                        <Lock className="w-3 h-3" /> Locked
                      </span>
                    </div>
                    <input
                      type="text"
                      value={studentEmail}
                      disabled
                      className="w-full p-2.5 bg-slate-200/60 border border-slate-300/80 rounded-lg text-xs font-medium text-slate-600 cursor-not-allowed"
                    />
                    <p className="text-[10px] text-slate-400">Institutional email cannot be modified.</p>
                  </div>

                  {/* PRN (Editable) */}
                  <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 space-y-1.5">
                    <label
                      htmlFor="edit-prn"
                      className="flex items-center gap-2 text-slate-700 text-xs font-semibold"
                    >
                      <Hash className="w-3.5 h-3.5 text-[#1e3c72]" />
                      <span>Permanent Registration Number (PRN)</span>
                    </label>
                    <input
                      id="edit-prn"
                      name="prn"
                      type="text"
                      value={formData.prn}
                      onChange={handleInputChange}
                      placeholder="e.g. 72014589C or TEST001"
                      disabled={isSaving}
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs font-mono font-bold text-[#1e3c72] focus:outline-none focus:border-[#1e3c72] focus:ring-1 focus:ring-[#1e3c72] transition-colors"
                    />
                  </div>

                  {/* Department / Branch (Editable) */}
                  <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 space-y-1.5">
                    <label
                      htmlFor="edit-branch"
                      className="flex items-center gap-2 text-slate-700 text-xs font-semibold"
                    >
                      <Building2 className="w-3.5 h-3.5 text-[#1e3c72]" />
                      <span>Department / Branch</span>
                    </label>
                    <input
                      id="edit-branch"
                      name="branch"
                      type="text"
                      value={formData.branch}
                      onChange={handleInputChange}
                      placeholder="e.g. Computer Engineering"
                      disabled={isSaving}
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#1e3c72] focus:ring-1 focus:ring-[#1e3c72] transition-colors"
                    />
                  </div>

                  {/* Academic Year (Editable) */}
                  <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 space-y-1.5">
                    <label
                      htmlFor="edit-year"
                      className="flex items-center gap-2 text-slate-700 text-xs font-semibold"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#1e3c72]" />
                      <span>Academic Year (1 - 4)</span>
                    </label>
                    <select
                      id="edit-year"
                      name="year"
                      value={formData.year}
                      onChange={handleInputChange}
                      disabled={isSaving}
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#1e3c72] focus:ring-1 focus:ring-[#1e3c72] transition-colors"
                    >
                      <option value="">Select Academic Year</option>
                      <option value="1">Year 1 (First Year / FE)</option>
                      <option value="2">Year 2 (Second Year / SE)</option>
                      <option value="3">Year 3 (Third Year / TE)</option>
                      <option value="4">Year 4 (Final Year / BE)</option>
                    </select>
                  </div>

                  {/* Portal Role (Read-Only) */}
                  <div className="p-4 rounded-xl bg-slate-100/80 border border-slate-200 space-y-1.5">
                    <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
                      <div className="flex items-center gap-2">
                        <Award className="w-3.5 h-3.5 text-slate-500" />
                        <span>Portal Role</span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10px] text-slate-500 font-medium">
                        <Lock className="w-3 h-3" /> Locked
                      </span>
                    </div>
                    <input
                      type="text"
                      value={studentRole}
                      disabled
                      className="w-full p-2.5 bg-slate-200/60 border border-slate-300/80 rounded-lg text-xs font-medium text-slate-600 capitalize cursor-not-allowed"
                    />
                    <p className="text-[10px] text-slate-400">Assigned during registration.</p>
                  </div>
                </div>

                {/* Form Action Buttons */}
                <div className="flex flex-wrap items-center justify-end gap-3 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    disabled={isSaving}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#1e3c72] hover:bg-[#2a5298] text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSaving ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-3.5 h-3.5" />
                        <span>Save Changes</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              /* View Mode Display */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Full Name */}
                <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
                  <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
                    <User className="w-3.5 h-3.5 text-[#1e3c72]" />
                    <span>Full Name</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900">{studentName}</p>
                </div>

                {/* College Email */}
                <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
                  <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
                    <Mail className="w-3.5 h-3.5 text-[#1e3c72]" />
                    <span>College Email</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 break-all">{studentEmail}</p>
                </div>

                {/* PRN */}
                <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
                  <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
                    <Hash className="w-3.5 h-3.5 text-[#1e3c72]" />
                    <span>Permanent Registration Number (PRN)</span>
                  </div>
                  <p className="text-sm font-mono font-bold text-[#1e3c72]">{studentPRN}</p>
                </div>

                {/* Department / Branch */}
                <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
                  <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
                    <Building2 className="w-3.5 h-3.5 text-[#1e3c72]" />
                    <span>Department / Branch</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900">{studentBranch}</p>
                </div>

                {/* Academic Year */}
                <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
                  <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
                    <Calendar className="w-3.5 h-3.5 text-[#1e3c72]" />
                    <span>Academic Year</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900">{studentYear}</p>
                </div>

                {/* Portal Role */}
                <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80">
                  <div className="flex items-center gap-2 text-slate-500 text-xs font-medium mb-1">
                    <Award className="w-3.5 h-3.5 text-[#1e3c72]" />
                    <span>Portal Role</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 capitalize">{studentRole}</p>
                </div>
              </div>
            )}

            {/* Institution Affiliation Badge */}
            <div className="mt-4 p-4 rounded-xl bg-blue-50/60 border border-blue-200/60 flex items-center justify-between text-xs text-[#1e3c72]">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-4 h-4 text-[#1e3c72] shrink-0" />
                <span className="font-medium">
                  K. K. Wagh Institute of Engineering Education & Research, Nashik
                </span>
              </div>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                Eligible for Drives
              </span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
