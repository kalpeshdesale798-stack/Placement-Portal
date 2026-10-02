import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import skyBg from '../assets/sky_bg.jpg';
import collegeLogo from '../assets/kk-wagh-logo.png';

export default function LoginPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (error) {
      setError('');
    }
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    if (error) {
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoading) return;

    // Frontend validation: Check if email ends with @kkwagh.edu.in
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail) {
      setError('Please enter your college email.');
      return;
    }

    if (!trimmedEmail.endsWith('@kkwagh.edu.in')) {
      setError('Please use your official college email.');
      return;
    }

    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: trimmedEmail,
          password: password,
          role: activeTab,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed. Please try again.');
      }

      // Store JWT token and user info in localStorage
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));

      // Navigate based on user role
      if (data.user?.role === 'coordinator') {
        navigate('/coordinator/dashboard');
      } else {
        navigate('/student/dashboard');
      }
    } catch (err) {
      setError(err.message || 'An error occurred during login. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-center bg-no-repeat bg-cover p-4 font-['Poppins',sans-serif]"
      style={{ backgroundImage: `url(${skyBg})` }}
    >
      <div
        className="w-full max-w-[320px] rounded-[20px] shadow-[0_8px_25px_rgba(0,0,0,0.3)] backdrop-blur-md p-[30px_25px] text-center box-border"
        style={{ background: 'linear-gradient(145deg, #ffffff, #f5f7fa)' }}
      >
        {/* Main Heading */}
        <h1 className="text-[#1e3c72] text-[24px] font-bold mb-3 tracking-tight">
          Placement Portal
        </h1>

        {/* College Logo */}
        <img
          src={collegeLogo}
          alt="KK Wagh Logo"
          className="h-[70px] mx-auto mb-[15px] block object-contain"
        />

        {/* Role Tabs */}
        <div className="flex w-full border-b-2 border-[#ddd] mb-[20px]">
          <button
            type="button"
            onClick={() => {
              setActiveTab('student');
              if (error) setError('');
            }}
            className={`flex-1 pb-2 text-[14px] font-semibold cursor-pointer transition-all duration-200 text-center bg-transparent relative z-10 -mb-[2px] border-b-[3px] ${
              activeTab === 'student'
                ? 'text-[#1e3c72] border-[#ffcc00]'
                : 'text-[#555] border-transparent hover:text-[#1e3c72]'
            }`}
          >
            Student
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('coordinator');
              if (error) setError('');
            }}
            className={`flex-1 pb-2 text-[14px] font-semibold cursor-pointer transition-all duration-200 text-center bg-transparent relative z-10 -mb-[2px] border-b-[3px] ${
              activeTab === 'coordinator'
                ? 'text-[#1e3c72] border-[#ffcc00]'
                : 'text-[#555] border-transparent hover:text-[#1e3c72]'
            }`}
          >
            T&P Coordinator
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>
          {/* Email Input */}
          <div className="mb-[15px] text-left">
            <label
              htmlFor="college-email"
              className="block text-[14px] text-[#333] font-medium mb-[6px]"
            >
              College Email
            </label>
            <input
              id="college-email"
              type="email"
              value={email}
              onChange={handleEmailChange}
              placeholder="Enter your college email"
              disabled={isLoading}
              className="w-full p-[10px] border border-[#ccc] rounded-[8px] text-[14px] text-[#333] bg-white focus:outline-none focus:border-[#2a5298] transition-colors box-border disabled:bg-gray-100 disabled:cursor-not-allowed"
              required
            />
            {error && (
              <p className="text-red-600 text-[13px] font-medium mt-1 mb-0">
                {error}
              </p>
            )}
          </div>

          {/* Password Input */}
          <div className="mb-[20px] text-left">
            <label
              htmlFor="password"
              className="block text-[14px] text-[#333] font-medium mb-[6px]"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={handlePasswordChange}
              placeholder="Enter your password"
              disabled={isLoading}
              className="w-full p-[10px] border border-[#ccc] rounded-[8px] text-[14px] text-[#333] bg-white focus:outline-none focus:border-[#2a5298] transition-colors box-border disabled:bg-gray-100 disabled:cursor-not-allowed"
              required
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-[10px] bg-[#2a5298] hover:bg-[#1e3c72] text-white font-semibold text-[14px] rounded-[8px] transition-colors duration-200 border-none ${
              isLoading ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'
            }`}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* Footer Links */}
        <div className="mt-[18px] text-[13px] text-[#2a5298] flex items-center justify-center gap-2 font-medium">
          <a
            href="#forgot-password"
            onClick={(e) => e.preventDefault()}
            className="text-[#2a5298] no-underline hover:underline"
          >
            Forgot Password?
          </a>
          <span className="text-[#2a5298]">|</span>
          <a
            href="#signup"
            onClick={(e) => e.preventDefault()}
            className="text-[#2a5298] no-underline hover:underline"
          >
            Sign Up
          </a>
        </div>
      </div>
    </div>
  );
}
