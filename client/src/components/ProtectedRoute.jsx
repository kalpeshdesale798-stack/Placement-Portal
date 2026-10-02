import { Navigate, Outlet } from 'react-router-dom';

export default function ProtectedRoute({ allowedRoles, children }) {
  const token = localStorage.getItem('token');

  // Check if token exists
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Safely parse user from localStorage
  let user = null;
  try {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      user = JSON.parse(storedUser);
    }
  } catch (err) {
    console.error('Failed to parse user from localStorage in ProtectedRoute', err);
  }

  // If user object or role is missing/invalid, redirect to login
  if (!user || !user.role) {
    return <Navigate to="/login" replace />;
  }

  // Role-based authorization check
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === 'coordinator') {
      return <Navigate to="/coordinator/dashboard" replace />;
    }
    if (user.role === 'student') {
      return <Navigate to="/student/dashboard" replace />;
    }
    return <Navigate to="/login" replace />;
  }

  // Render children if provided, or nested Outlet
  return children ? children : <Outlet />;
}
