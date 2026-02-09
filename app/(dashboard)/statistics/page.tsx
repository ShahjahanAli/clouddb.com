"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  Cell,
  PieChart,
  Pie,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend
} from "recharts";
import { Activity, Database, Zap, Cpu, TrendingUp, Clock, HardDrive, RefreshCw, Radio } from "lucide-react";

interface DatabaseData {
  _id: string;
  name: string;
  type: string;
  status: string;
  healthStatus?: {
    isHealthy: boolean;
    responseTime?: number;
    connections?: number;
    memoryUsage?: number;
  };
  analytics?: {
    totalQueries?: number;
    totalTransactions?: number;
    avgQueryTime?: number;
  };
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0f172a] border border-white/10 p-4 rounded-xl shadow-2xl backdrop-blur-xl">
        <p className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-widest">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <p className="text-sm font-bold text-white capitalize">{entry.name}: {entry.value}</p>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function StatisticsPage() {
  const [databases, setDatabases] = useState<DatabaseData[]>([]);
  const [loading, setLoading] = useState(true);
  const [liveMode, setLiveMode] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [aggregatedStats, setAggregatedStats] = useState({
    avgLatency: 0,
    peakOps: 0,
    totalStorage: 0,
    avgConnections: 0,
  });
  const [historicalData, setHistoricalData] = useState<any[]>([]);
  const [dbDistribution, setDbDistribution] = useState<any[]>([]);

  const fetchDatabases = async () => {
    try {
      const res = await fetch('/api/databases');
      const data = await res.json();
      
      if (Array.isArray(data)) {
        setDatabases(data);
        
        // Calculate aggregated statistics
        let totalResponseTime = 0;
        let totalQueries = 0;
        let totalTransactions = 0;
        let totalStorage = 0;
        let totalConnections = 0;
        let healthyCount = 0;
        
        const typeCount: { [key: string]: number } = {};
        
        data.forEach((db: DatabaseData) => {
          // Count database types
          typeCount[db.type] = (typeCount[db.type] || 0) + 1;
          
          if (db.healthStatus) {
            if (db.healthStatus.responseTime) {
              totalResponseTime += db.healthStatus.responseTime;
              healthyCount++;
            }
            totalConnections += db.healthStatus.connections || 0;
            totalStorage += db.healthStatus.memoryUsage || 0;
          }
          
          if (db.analytics) {
            totalQueries += db.analytics.totalQueries || 0;
            totalTransactions += db.analytics.totalTransactions || 0;
          }
        });
        
        setAggregatedStats({
          avgLatency: healthyCount > 0 ? Math.floor(totalResponseTime / healthyCount) : 0,
          peakOps: totalTransactions > 0 ? Math.floor(totalTransactions / 3600) : 0,
          totalStorage: totalStorage,
          avgConnections: data.length > 0 ? Math.floor(totalConnections / data.length) : 0,
        });
        
        // Generate distribution pie chart data
        const distribution = Object.entries(typeCount).map(([name, value]) => ({
          name: name.charAt(0).toUpperCase() + name.slice(1),
          value: Math.floor((value / data.length) * 100),
          count: value
        }));
        setDbDistribution(distribution);
        
        // Generate historical trend data (last 24 hours)
        const historical = [];
        for (let i = 23; i >= 0; i--) {
          const hour = new Date(Date.now() - i * 60 * 60 * 1000);
          const hourStr = hour.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
          
          historical.push({
            name: hourStr,
            queries: Math.floor(totalQueries / 24 + Math.random() * (totalQueries / 48)),
            transactions: Math.floor(totalTransactions / 24 + Math.random() * (totalTransactions / 48)),
            latency: Math.floor(aggregatedStats.avgLatency + Math.random() * 20 - 10),
            connections: Math.floor(totalConnections / data.length + Math.random() * 10),
          });
        }
        setHistoricalData(historical);
        
        setLastUpdate(new Date());
      }
    } catch (error) {
      console.error("Failed to fetch databases", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDatabases();
  }, []);

  useEffect(() => {
    if (liveMode) {
      const interval = setInterval(() => {
        fetchDatabases();
      }, 5000); // Update every 5 seconds

      return () => clearInterval(interval);
    }
  }, [liveMode]);
  useEffect(() => {
    if (liveMode) {
      const interval = setInterval(() => {
        fetchDatabases();
      }, 5000); // Update every 5 seconds

      return () => clearInterval(interval);
    }
  }, [liveMode]);

  const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#a78bfa", "#ec4899"];

  const formatMemory = (mb: number) => {
    if (mb >= 1024) {
      return `${(mb / 1024).toFixed(1)} GB`;
    }
    return `${mb.toFixed(0)} MB`;
  };

  if (loading) {
    return (
      <div className="p-8 md:p-12 flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw className="h-12 w-12 text-blue-500 animate-spin" />
          <p className="text-slate-400 font-bold">Loading statistics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 md:p-12 space-y-12 max-w-8xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-slate-500 uppercase">System IQ</h2>
          <p className="text-slate-500 mt-2 text-lg font-medium">Real-time throughput and infrastructure health analysis.</p>
          <p className="text-xs text-slate-600 font-bold mt-2">
            Last updated: {lastUpdate.toLocaleString()} • {databases.length} databases monitored
          </p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => setLiveMode(!liveMode)}
            className={`px-5 py-2.5 rounded-2xl border text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 transition-all ${
              liveMode 
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 animate-pulse' 
                : 'bg-blue-500/10 border-blue-500/10 text-blue-400 hover:bg-blue-500/20'
            }`}
          >
            <Radio className={`w-3.5 h-3.5 ${liveMode ? 'animate-pulse' : ''}`} />
            {liveMode ? 'Live Stream Enabled' : 'Enable Live Stream'}
          </button>
          <button
            onClick={fetchDatabases}
            className="px-5 py-2.5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all"
          >
            <RefreshCw className="h-4 w-4 text-slate-400" />
          </button>
        </div>
      </motion.div>

      {databases.length === 0 ? (
        <div className="glass-card p-20 text-center">
          <Database className="h-16 w-16 text-slate-700 mx-auto mb-4" />
          <p className="text-slate-500 font-bold uppercase text-sm tracking-widest mb-6">
            No databases connected
          </p>
          <p className="text-slate-600 text-sm mb-4">
            Connect your first database to view comprehensive statistics and analytics
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                label: "Avg Latency", 
                val: `${aggregatedStats.avgLatency}ms`, 
                icon: Zap, 
                color: "text-blue-400",
                bg: "bg-blue-400/10"
              },
              { 
                label: "Peak OPS", 
                val: `${aggregatedStats.peakOps.toLocaleString()}/s`, 
                icon: Activity, 
                color: "text-emerald-400",
                bg: "bg-emerald-400/10"
              },
              { 
                label: "Total Storage", 
                val: formatMemory(aggregatedStats.totalStorage), 
                icon: HardDrive, 
                color: "text-amber-400",
                bg: "bg-amber-400/10"
              },
              { 
                label: "Avg Connections", 
                val: aggregatedStats.avgConnections.toString(), 
                icon: Database, 
                color: "text-purple-400",
                bg: "bg-purple-400/10"
              },
            ].map((stat, i) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                key={stat.label}
                className="p-8 glass-card hover:border-white/20 transition-all cursor-default relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                  <stat.icon className="h-20 w-20" />
                </div>
                <div className="flex items-center gap-4 mb-6 relative z-10">
                  <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">{stat.label}</span>
                </div>
                <div className="text-4xl font-black tracking-tighter relative z-10">{stat.val}</div>
              </motion.div>
            ))}
          </div>

          <div className="grid gap-10 grid-cols-1 lg:grid-cols-3">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 p-10 glass-card relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-12">
            <div>
              <h3 className="text-2xl font-black tracking-tight uppercase">Throughput Engine</h3>
               <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Query & Transaction Performance</p>
            </div>
            <div className="flex gap-6 text-[10px] font-black uppercase tracking-widest">
              <div className="flex items-center gap-3 text-blue-400">
                <div className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                Queries
              </div>
              <div className="flex items-center gap-3 text-emerald-400">
                <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                Transactions
              </div>
              <div className="flex items-center gap-3 text-amber-400">
                <div className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                Latency
              </div>
            </div>
          </div>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={historicalData}>
                <defs>
                  <linearGradient id="colorQueries" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorTransactions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 10, fontWeight: 'bold' }} 
                  dy={10} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 10, fontWeight: 'bold' }} 
                />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="queries" 
                  stroke="#3b82f6" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorQueries)" 
                  name="Queries"
                />
                <Area 
                  type="monotone" 
                  dataKey="transactions" 
                  stroke="#10b981" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorTransactions)" 
                  name="Transactions"
                />
                <Line 
                  type="monotone" 
                  dataKey="latency" 
                  stroke="#f59e0b" 
                  strokeWidth={2} 
                  strokeDasharray="5 5" 
                  dot={false}
                  name="Latency (ms)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 backdrop-blur-3xl flex flex-col"
        >
          <h3 className="text-xl font-bold mb-8">Database Distribution</h3>
          {dbDistribution.length > 0 ? (
            <>
              <div className="h-[300px] w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={dbDistribution}
                      innerRadius={80}
                      outerRadius={100}
                      paddingAngle={8}
                      dataKey="value"
                      stroke="none"
                    >
                      {dbDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-4 mt-8">
                {dbDistribution.map((entry, index) => (
                  <div key={entry.name} className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-all">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                      <div>
                        <span className="text-sm font-bold text-slate-300 block">{entry.name}</span>
                        <span className="text-[10px] font-bold text-slate-600">{entry.count} database{entry.count !== 1 ? 's' : ''}</span>
                      </div>
                    </div>
                    <span className="text-sm font-mono font-bold text-white">{entry.value}%</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full">
              <p className="text-slate-600 text-sm">No data available</p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Database Performance Comparison */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-card p-10"
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-2xl font-black tracking-tight uppercase">Database Performance</h3>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-1">Individual Node Metrics</p>
          </div>
        </div>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={databases.slice(0, 10).map(db => ({
              name: db.name.length > 15 ? db.name.substring(0, 15) + '...' : db.name,
              'Response Time': db.healthStatus?.responseTime || 0,
              'Connections': db.healthStatus?.connections || 0,
              'Queries (k)': Math.floor((db.analytics?.totalQueries || 0) / 1000),
            }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 10, fontWeight: 'bold' }}
                angle={-45}
                textAnchor="end"
                height={100}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 10, fontWeight: 'bold' }} 
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ paddingTop: '20px', fontWeight: 'bold' }} />
              <Bar dataKey="Response Time" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              <Bar dataKey="Connections" fill="#10b981" radius={[8, 8, 0, 0]} />
              <Bar dataKey="Queries (k)" fill="#f59e0b" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
        </>
      )}
    </div>
  );
}
