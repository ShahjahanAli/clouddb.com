"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Activity,
  TrendingUp,
  Database,
  Zap,
  ArrowLeft,
  RefreshCw,
  Clock,
  BarChart3,
  GitBranch,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface AnalyticsData {
  databaseId: string;
  databaseName: string;
  type: string;
  currentStats: {
    totalQueries: number;
    totalTransactions: number;
    avgQueryTime: number;
    connections: number;
    memoryUsage: number;
  };
  historicalData: Array<{
    timestamp: string;
    hour: string;
    queries: number;
    transactions: number;
    avgResponseTime: number;
  }>;
  lastUpdate: string;
}

export default function AnalyticsPage() {
  const params = useParams();
  const router = useRouter();
  const dbId = params.databaseId as string;
  
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d'>('24h');

  const fetchAnalytics = async () => {
    try {
      setRefreshing(true);
      const res = await fetch(`/api/databases/${dbId}/analytics`);
      const data = await res.json();
      setAnalytics(data);
    } catch (error) {
      console.error("Failed to fetch analytics", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (dbId) {
      fetchAnalytics();
    }
  }, [dbId]);

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  const formatMemory = (mb: number) => {
    if (mb >= 1024) {
      return `${(mb / 1024).toFixed(2)} GB`;
    }
    return `${mb.toFixed(2)} MB`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw className="h-12 w-12 text-blue-500 animate-spin" />
          <p className="text-slate-400 font-bold">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-400 font-bold mb-4">Failed to load analytics</p>
          <button
            onClick={() => router.push('/databases')}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold transition-all"
          >
            Back to Databases
          </button>
        </div>
      </div>
    );
  }

  const stats = [
    {
      title: "Total Queries",
      value: formatNumber(analytics.currentStats.totalQueries),
      icon: Database,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      trend: "+12.5%",
    },
    {
      title: "Transactions",
      value: formatNumber(analytics.currentStats.totalTransactions),
      icon: GitBranch,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
      trend: "+8.3%",
    },
    {
      title: "Avg Response",
      value: `${analytics.currentStats.avgQueryTime}ms`,
      icon: Zap,
      color: "text-amber-400",
      bg: "bg-amber-400/10",
      trend: "-5.2%",
    },
    {
      title: "Active Connections",
      value: analytics.currentStats.connections,
      icon: Activity,
      color: "text-purple-400",
      bg: "bg-purple-400/10",
      trend: "Stable",
    },
  ];

  return (
    <div className="min-h-screen bg-[#020617] p-8 md:p-12 text-white">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/databases')}
            className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-slate-600">
              {analytics.databaseName}
            </h1>
            <p className="text-slate-500 font-medium text-lg">
              Query & Transaction Analytics
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex bg-white/5 p-1 rounded-xl gap-1">
            {['24h', '7d', '30d'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range as any)}
                className={`px-4 py-2 text-xs font-black uppercase tracking-widest rounded-lg transition-all ${
                  timeRange === range
                    ? 'bg-white/10 text-white'
                    : 'text-slate-500 hover:text-white'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
          <button
            onClick={fetchAnalytics}
            disabled={refreshing}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold transition-all shadow-xl shadow-blue-600/20 active:scale-95 disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-10">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-8 glass-card group hover:border-blue-500/30 transition-all cursor-default relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <stat.icon className="h-24 w-24" />
            </div>
            <div className="flex items-center justify-between mb-8 relative z-10">
              <div className={`p-4 rounded-[1.25rem] ${stat.bg} ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] px-2.5 py-1 bg-white/5 rounded-lg text-slate-400 border border-white/5">
                {stat.trend}
              </span>
            </div>
            <div className="space-y-1 relative z-10">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-none mb-2">
                {stat.title}
              </p>
              <h3 className="text-4xl font-black tracking-tighter leading-none">
                {stat.value}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-8 grid-cols-1 lg:grid-cols-2 mb-8">
        {/* Queries Over Time */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-8"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-black tracking-tight mb-1">
                Query Volume
              </h3>
              <p className="text-slate-500 text-sm">Queries executed over time</p>
            </div>
            <BarChart3 className="h-8 w-8 text-blue-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={analytics.historicalData}>
              <defs>
                <linearGradient id="colorQueries" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
              <XAxis
                dataKey="hour"
                stroke="#64748b"
                style={{ fontSize: '12px', fontWeight: 'bold' }}
              />
              <YAxis
                stroke="#64748b"
                style={{ fontSize: '12px', fontWeight: 'bold' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: '1px solid #334155',
                  borderRadius: '12px',
                  fontWeight: 'bold',
                }}
              />
              <Area
                type="monotone"
                dataKey="queries"
                stroke="#3b82f6"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorQueries)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Transactions Over Time */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-8"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-black tracking-tight mb-1">
                Transaction Rate
              </h3>
              <p className="text-slate-500 text-sm">
                Transactions processed over time
              </p>
            </div>
            <GitBranch className="h-8 w-8 text-emerald-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={analytics.historicalData}>
              <defs>
                <linearGradient id="colorTransactions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
              <XAxis
                dataKey="hour"
                stroke="#64748b"
                style={{ fontSize: '12px', fontWeight: 'bold' }}
              />
              <YAxis
                stroke="#64748b"
                style={{ fontSize: '12px', fontWeight: 'bold' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: '1px solid #334155',
                  borderRadius: '12px',
                  fontWeight: 'bold',
                }}
              />
              <Area
                type="monotone"
                dataKey="transactions"
                stroke="#10b981"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorTransactions)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Combined Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-card p-8 mb-8"
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-2xl font-black tracking-tight mb-1">
              Performance Overview
            </h3>
            <p className="text-slate-500 text-sm">
              Combined query and transaction metrics
            </p>
          </div>
          <TrendingUp className="h-8 w-8 text-amber-400" />
        </div>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={analytics.historicalData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
            <XAxis
              dataKey="hour"
              stroke="#64748b"
              style={{ fontSize: '12px', fontWeight: 'bold' }}
            />
            <YAxis
              stroke="#64748b"
              style={{ fontSize: '12px', fontWeight: 'bold' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '12px',
                fontWeight: 'bold',
              }}
            />
            <Legend
              wrapperStyle={{ paddingTop: '20px', fontWeight: 'bold' }}
            />
            <Line
              type="monotone"
              dataKey="queries"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ fill: '#3b82f6', r: 4 }}
              activeDot={{ r: 6 }}
              name="Queries"
            />
            <Line
              type="monotone"
              dataKey="transactions"
              stroke="#10b981"
              strokeWidth={3}
              dot={{ fill: '#10b981', r: 4 }}
              activeDot={{ r: 6 }}
              name="Transactions"
            />
            <Line
              type="monotone"
              dataKey="avgResponseTime"
              stroke="#f59e0b"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: '#f59e0b', r: 3 }}
              name="Avg Response (ms)"
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Response Time Distribution */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="glass-card p-8"
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-2xl font-black tracking-tight mb-1">
              Response Time Distribution
            </h3>
            <p className="text-slate-500 text-sm">
              Average response time across the period
            </p>
          </div>
          <Clock className="h-8 w-8 text-purple-400" />
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={analytics.historicalData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.2} />
            <XAxis
              dataKey="hour"
              stroke="#64748b"
              style={{ fontSize: '12px', fontWeight: 'bold' }}
            />
            <YAxis
              stroke="#64748b"
              style={{ fontSize: '12px', fontWeight: 'bold' }}
              label={{ value: 'ms', angle: -90, position: 'insideLeft', fill: '#64748b' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid #334155',
                borderRadius: '12px',
                fontWeight: 'bold',
              }}
            />
            <Bar
              dataKey="avgResponseTime"
              fill="#a855f7"
              radius={[8, 8, 0, 0]}
              name="Response Time (ms)"
            />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Last Updated */}
      <div className="mt-8 text-center text-xs text-slate-500 font-bold">
        Last updated: {new Date(analytics.lastUpdate).toLocaleString()}
      </div>
    </div>
  );
}
