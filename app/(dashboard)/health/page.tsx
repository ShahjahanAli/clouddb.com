"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Activity, 
  Database, 
  Clock, 
  Zap, 
  AlertCircle, 
  CheckCircle, 
  RefreshCw,
  TrendingUp,
  Server,
  Gauge,
  Users,
  HardDrive
} from "lucide-react";
import { motion } from "framer-motion";

interface DatabaseHealth {
  _id: string;
  name: string;
  type: string;
  status: string;
  healthStatus?: {
    isHealthy: boolean;
    responseTime?: number;
    lastError?: string;
    uptime?: number;
    connections?: number;
    memoryUsage?: number;
  };
  lastHealthCheck?: string;
}

export default function MonitoringPage() {
  const router = useRouter();
  const [databases, setDatabases] = useState<DatabaseHealth[]>([]);
  const [loading, setLoading] = useState(true);
  const [checking, setChecking] = useState<string | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(false);

  const fetchDatabases = async () => {
    try {
      const res = await fetch('/api/databases');
      const data = await res.json();
      if (Array.isArray(data)) {
        setDatabases(data);
      }
    } catch (error) {
      console.error("Failed to fetch databases", error);
    } finally {
      setLoading(false);
    }
  };

  const checkHealth = async (dbId: string) => {
    setChecking(dbId);
    try {
      const res = await fetch(`/api/databases/${dbId}/health`);
      const healthData = await res.json();
      
      // Refresh the databases list to get updated health info
      await fetchDatabases();
    } catch (error) {
      console.error("Health check failed", error);
    } finally {
      setChecking(null);
    }
  };

  const checkAllHealth = async () => {
    for (const db of databases) {
      await checkHealth(db._id);
    }
  };

  useEffect(() => {
    fetchDatabases();
  }, []);

  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        checkAllHealth();
      }, 30000); // Check every 30 seconds

      return () => clearInterval(interval);
    }
  }, [autoRefresh, databases]);

  const formatUptime = (seconds?: number) => {
    if (!seconds) return "N/A";
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${days}d ${hours}h ${minutes}m`;
  };

  const formatMemory = (mb?: number) => {
    if (!mb) return "N/A";
    if (mb >= 1024) {
      return `${(mb / 1024).toFixed(2)} GB`;
    }
    return `${mb.toFixed(2)} MB`;
  };

  const getHealthColor = (isHealthy?: boolean) => {
    if (isHealthy === undefined) return "text-slate-500";
    return isHealthy ? "text-emerald-400" : "text-red-400";
  };

  const getHealthBg = (isHealthy?: boolean) => {
    if (isHealthy === undefined) return "bg-slate-500/10";
    return isHealthy ? "bg-emerald-400/10" : "bg-red-400/10";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw className="h-12 w-12 text-blue-500 animate-spin" />
          <p className="text-slate-400 font-bold">Loading monitoring data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#020617] p-8 md:p-12 text-white">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-slate-600">
            Database Health Monitor
          </h1>
          <p className="text-slate-500 font-medium text-lg">Real-time health status and performance metrics</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all shadow-xl ${
              autoRefresh 
                ? 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/20' 
                : 'bg-white/5 border border-white/5 hover:bg-white/10'
            }`}
          >
            <Activity className={`h-4 w-4 ${autoRefresh ? 'animate-pulse' : ''}`} />
            {autoRefresh ? 'Auto-Refresh ON' : 'Auto-Refresh OFF'}
          </button>
          <button
            onClick={checkAllHealth}
            disabled={checking !== null}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold transition-all shadow-xl shadow-blue-600/20 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw className={`h-4 w-4 ${checking ? 'animate-spin' : ''}`} />
            Check All
          </button>
        </div>
      </div>

      {/* Database List */}
      {databases.length === 0 ? (
        <div className="glass-card p-20 text-center">
          <Server className="h-16 w-16 text-slate-700 mx-auto mb-4" />
          <p className="text-slate-500 font-bold uppercase text-sm tracking-widest">No databases found</p>
          <button
            onClick={() => router.push('/databases')}
            className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold transition-all"
          >
            Add Database
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {databases.map((db, index) => (
            <motion.div
              key={db._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 hover:border-blue-500/30 transition-all"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
                <div className="flex items-center gap-4">
                  <div className={`p-4 rounded-2xl ${getHealthBg(db.healthStatus?.isHealthy)}`}>
                    <Database className={`h-6 w-6 ${getHealthColor(db.healthStatus?.isHealthy)}`} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black tracking-tight">{db.name}</h3>
                    <p className="text-slate-500 text-sm font-bold uppercase tracking-widest">{db.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    {db.healthStatus?.isHealthy ? (
                      <CheckCircle className="h-5 w-5 text-emerald-400" />
                    ) : db.healthStatus?.isHealthy === false ? (
                      <AlertCircle className="h-5 w-5 text-red-400" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-slate-500" />
                    )}
                    <span className={`font-black uppercase text-xs tracking-widest ${getHealthColor(db.healthStatus?.isHealthy)}`}>
                      {db.healthStatus?.isHealthy ? 'HEALTHY' : db.healthStatus?.isHealthy === false ? 'UNHEALTHY' : 'UNCHECKED'}
                    </span>
                  </div>
                  <button
                    onClick={() => checkHealth(db._id)}
                    disabled={checking === db._id}
                    className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <RefreshCw className={`h-4 w-4 ${checking === db._id ? 'animate-spin' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Health Metrics */}
              {db.healthStatus && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="h-4 w-4 text-amber-400" />
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Response Time</p>
                    </div>
                    <p className="text-2xl font-black tracking-tight">
                      {db.healthStatus.responseTime !== undefined ? `${db.healthStatus.responseTime}ms` : 'N/A'}
                    </p>
                  </div>

                  <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="h-4 w-4 text-blue-400" />
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Uptime</p>
                    </div>
                    <p className="text-2xl font-black tracking-tight">
                      {formatUptime(db.healthStatus.uptime || undefined)}
                    </p>
                  </div>

                  <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="h-4 w-4 text-emerald-400" />
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Connections</p>
                    </div>
                    <p className="text-2xl font-black tracking-tight">
                      {db.healthStatus.connections !== undefined && db.healthStatus.connections !== null 
                        ? db.healthStatus.connections 
                        : 'N/A'}
                    </p>
                  </div>

                  <div className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl">
                    <div className="flex items-center gap-2 mb-2">
                      <HardDrive className="h-4 w-4 text-purple-400" />
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Memory Usage</p>
                    </div>
                    <p className="text-2xl font-black tracking-tight">
                      {formatMemory(db.healthStatus.memoryUsage || undefined)}
                    </p>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {db.healthStatus?.lastError && (
                <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-black text-red-400 uppercase tracking-widest mb-1">Error</p>
                    <p className="text-sm text-red-300 font-medium">{db.healthStatus.lastError}</p>
                  </div>
                </div>
              )}

              {/* Last Health Check */}
              {db.lastHealthCheck && (
                <div className="mt-4 text-xs text-slate-500 font-bold">
                  Last checked: {new Date(db.lastHealthCheck).toLocaleString()}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
