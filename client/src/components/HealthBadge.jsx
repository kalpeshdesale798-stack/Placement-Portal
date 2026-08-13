import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Activity, CheckCircle2, AlertCircle } from 'lucide-react';

export const HealthBadge = () => {
  const [status, setStatus] = useState('checking'); // 'healthy', 'offline', 'checking'
  const [dbStatus, setDbStatus] = useState('');

  const checkHealth = async () => {
    try {
      const res = await api.get('/health');
      if (res.data && res.data.status === 'OK') {
        setStatus('healthy');
        setDbStatus(res.data.database || 'Connected');
      } else {
        setStatus('offline');
      }
    } catch (err) {
      setStatus('offline');
    }
  };

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/60 text-xs font-medium">
      <Activity className="w-3.5 h-3.5 text-slate-400 animate-pulse" />
      <span className="text-slate-400">Backend API:</span>
      {status === 'healthy' ? (
        <span className="inline-flex items-center gap-1 text-emerald-400">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          Online ({dbStatus})
        </span>
      ) : status === 'offline' ? (
        <span className="inline-flex items-center gap-1 text-rose-400">
          <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
          Disconnected
        </span>
      ) : (
        <span className="text-amber-400">Checking...</span>
      )}
    </div>
  );
};

export default HealthBadge;
