import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('placement_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [role, setRole] = useState(() => user?.role || 'Student'); // 'Student' or 'Coordinator'
  const [loading, setLoading] = useState(false);

  const switchRole = (newRole) => {
    setRole(newRole);
    if (user) {
      const updatedUser = { ...user, role: newRole };
      setUser(updatedUser);
      localStorage.setItem('placement_user', JSON.stringify(updatedUser));
    }
  };

  const login = (userData, token) => {
    localStorage.setItem('placement_token', token);
    localStorage.setItem('placement_user', JSON.stringify(userData));
    setUser(userData);
    setRole(userData.role || 'Student');
  };

  const logout = () => {
    localStorage.removeItem('placement_token');
    localStorage.removeItem('placement_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, role, setRole: switchRole, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
