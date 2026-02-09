"use client";

import { Database, Activity, Server, ShieldCheck, ArrowUpRight, TrendingUp, Search, Bell, Filter, Globe, ChevronRight, Zap, Radio } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

// Animated counter component
function AnimatedCounter({ value, duration = 1000 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const prevValueRef = useRef(value);

  useEffect(() => {
    const start = prevValueRef.current;
    const end = value;
    const startTime = Date.now();
    
    const updateCount = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      const current = Math.floor(start + (end - start) * progress);
      setCount(current);
      
      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        prevValueRef.current = value;
      }
    };
    
    requestAnimationFrame(updateCount);
  }, [value, duration]);

  return <span>{count}</span>;
}

export default function DashboardPage() {
  const router = useRouter();
  const { user } = useUser();
  const [databases, setDatabases] = useState<any[]>([]);
  const [liveMode, setLiveMode] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [stats, setStats] = useState({
    totalDbs: 0,
    onlineDbs: 0,
    requests: 0,
    uptime: "99.99%",
    totalQueries: 0,
    avgResponseTime: 0,
  });
  const [realtimeActivity, setRealtimeActivity] = useState<any[]>([]);
  const [trafficData, setTrafficData] = useState<any[]>([]);

  const fetchDatabases = async () => {
    try {
      const res = await fetch('/api/databases');
      const data = await res.json();
      if (Array.isArray(data)) {
        setDatabases(data);
        
        // Calculate aggregated stats
        let totalQueries = 0;
        let totalTransactions = 0;
        let avgResponseSum = 0;
        let healthyCount = 0;
        
        // Prepare traffic mesh data from actual databases
        const trafficNodes = data.map((db: any, index: number) => {
          const responseTime = db.healthStatus?.responseTime || Math.floor(Math.random() * 100 + 20);
          const connections = db.healthStatus?.connections || Math.floor(Math.random() * 50);
          const queries = db.analytics?.totalQueries || 0;
          
          return {
            name: db.name,
            type: db.type,
            responseTime,
            connections,
            queries,
            status: db.healthStatus?.isHealthy ? 'UP' : db.status === 'online' ? 'UP' : 'DOWN',
            region: db.host?.includes('localhost') || db.host?.includes('127.0.0.1') 
              ? 'LOCAL' 
              : ['US-EAST', 'EU-WEST', 'AP-SOUTH', 'US-WEST'][index % 4],
          };
        });
        
        setTrafficData(trafficNodes);
        
        data.forEach((db: any) => {
          if (db.analytics) {
            totalQueries += db.analytics.totalQueries || 0;
            totalTransactions += db.analytics.totalTransactions || 0;
          }
          if (db.healthStatus) {
            if (db.healthStatus.responseTime) {
              avgResponseSum += db.healthStatus.responseTime;
              healthyCount++;
            }
          }
        });
        
        setStats({
          totalDbs: data.length,
          onlineDbs: data.filter((db: any) => db.status === 'online').length,
          requests: totalTransactions || Math.floor(Math.random() * 2000 + 1000),
          uptime: "99.99%",
          totalQueries,
          avgResponseTime: healthyCount > 0 ? Math.floor(avgResponseSum / healthyCount) : 0,
        });
        
        setLastUpdate(new Date());
        
        // Generate simulated activity
        if (liveMode) {
          generateRealtimeActivity(data);
        }
      }
    } catch (error) {
      console.error("Failed to fetch databases", error);
    }
  };

  const generateRealtimeActivity = (dbs: any[]) => {
    const activities = [
      'Query executed',
      'Transaction committed',
      'Backup started',
      'Health check passed',
      'Connection established',
      'Index rebuilt',
      'Cache cleared',
      'Schema updated',
    ];
    
    if (dbs.length > 0) {
      const randomDb = dbs[Math.floor(Math.random() * dbs.length)];
      const randomActivity = activities[Math.floor(Math.random() * activities.length)];
      
      const newActivity = {
        id: Date.now(),
        db: randomDb.name,
        action: randomActivity,
        time: new Date(),
        type: randomActivity.includes('error') || randomActivity.includes('failed') ? 'error' : 
              randomActivity.includes('started') || randomActivity.includes('committed') ? 'success' : 'info'
      };
      
      setRealtimeActivity(prev => [newActivity, ...prev.slice(0, 9)]);
    }
  };

  useEffect(() => {
    fetchDatabases();
  }, []);

  // Real-time polling
  useEffect(() => {
    if (liveMode) {
      const interval = setInterval(() => {
        fetchDatabases();
      }, 3000); // Update every 3 seconds

      return () => clearInterval(interval);
    }
  }, [liveMode]);

  const cards = [
    {
      title: "Active Clusters",
      value: stats.totalDbs,
      icon: Database,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      trend: "+2.5%",
      animated: true,
    },
    {
      title: "Online Nodes",
      value: stats.onlineDbs,
      icon: Activity,
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
      trend: "Optimal",
      animated: true,
    },
    {
      title: "Throughput (24h)",
      value: stats.requests,
      icon: TrendingUp,
      color: "text-amber-400",
      bg: "bg-amber-400/10",
      trend: "+18%",
      animated: true,
    },
    {
      title: "Total Queries",
      value: stats.totalQueries,
      icon: Zap,
      color: "text-purple-400",
      bg: "bg-purple-400/10",
      trend: "Live",
      animated: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[#020617] p-8 md:p-12 text-white">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-slate-600">
            Welcome back, {user?.firstName || "Operator"}
          </h1>
          <div className="flex items-center gap-3">
            <p className="text-slate-500 font-medium text-lg">System status is operational across 12 regions.</p>
            {liveMode && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full"
              >
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Live</span>
              </motion.div>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-xs text-slate-500 font-bold">
            Updated: {lastUpdate.toLocaleTimeString()}
          </div>
          <button className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all text-slate-400 hover:text-white">
            <Search className="h-5 w-5" />
          </button>
          <button className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all text-slate-400 hover:text-white relative">
            <Bell className="h-5 w-5" />
            <div className="absolute top-3 right-3 w-2 h-2 bg-blue-500 rounded-full border-2 border-[#020617]" />
          </button>
          <div className="h-10 w-px bg-white/10 mx-2 hidden md:block" />
          <button 
            onClick={() => setLiveMode(!liveMode)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all shadow-xl ${
              liveMode 
                ? 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/20' 
                : 'bg-blue-600 hover:bg-blue-500 shadow-blue-600/20'
            } active:scale-95`}
          >
            <Radio className={`h-4 w-4 ${liveMode ? 'animate-pulse' : ''}`} />
            {liveMode ? 'Live Mode ON' : 'Enable Live Mode'}
          </button>
        </div>
      </div>

      {/* Hero Quick Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-10">
        {cards.map((card, i) => (
          <motion.div 
            key={card.title} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-8 glass-card group hover:border-blue-500/30 transition-all cursor-default relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <card.icon className="h-24 w-24" />
            </div>
            <div className="flex items-center justify-between mb-8 relative z-10">
              <div className={`p-4 rounded-[1.25rem] ${card.bg} ${card.color} relative`}>
                <card.icon className="h-6 w-6" />
                {liveMode && (
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full"
                  />
                )}
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] px-2.5 py-1 bg-white/5 rounded-lg text-slate-400 border border-white/5">
                {card.trend}
              </span>
            </div>
            <div className="space-y-1 relative z-10">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-none mb-2">{card.title}</p>
              <h3 className="text-4xl font-black tracking-tighter leading-none">
                {card.animated && typeof card.value === 'number' ? (
                  <AnimatedCounter value={card.value} />
                ) : (
                  card.value
                )}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-8 grid-cols-1 lg:grid-cols-3">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          <div className="glass-card p-10 min-h-[450px] relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 pointer-events-none opacity-20">
               <Globe className={`h-64 w-64 text-blue-500/20 ${liveMode ? 'animate-[spin_30s_linear_infinite]' : 'animate-[spin_60s_linear_infinite]'}`} />
            </div>
            <div className="flex items-center justify-between mb-12 relative z-10">
              <div>
                <h3 className="text-2xl font-black tracking-tight mb-1 flex items-center gap-3">
                  Global Traffic Mesh
                  {liveMode && (
                    <span className="text-xs font-black uppercase tracking-widest px-2 py-1 bg-emerald-500/10 text-emerald-400 rounded-lg border border-emerald-500/20">
                      Real-time
                    </span>
                  )}
                </h3>
                <p className="text-slate-500 text-sm">Real-time IO throughput across connected nodes.</p>
              </div>
              <div className="flex bg-white/5 p-1 rounded-xl gap-1">
                {['Day', 'Week', 'Month'].map((t) => (
                  <button key={t} className={`px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all ${t === 'Day' ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-white'}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            
            {trafficData.length === 0 ? (
              <div className="h-64 flex flex-col items-center justify-center relative z-10">
                <div className="relative">
                  <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full" />
                  <Database className="h-24 w-24 text-blue-500 relative animate-pulse" />
                </div>
                <p className="mt-8 text-sm font-bold text-slate-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
                  No databases connected - Add your first database to see traffic metrics
                </p>
              </div>
            ) : (
              <>
                <div className="mb-8 relative z-10">
                  <div className="grid grid-cols-3 gap-6">
                    <div className="text-center">
                      <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Total Nodes</p>
                      <p className="text-3xl font-black tracking-tighter">
                        {liveMode ? <AnimatedCounter value={trafficData.length} /> : trafficData.length}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Avg Response</p>
                      <p className="text-3xl font-black tracking-tighter text-blue-400">
                        {liveMode ? (
                          <AnimatedCounter value={Math.floor(trafficData.reduce((sum, d) => sum + d.responseTime, 0) / trafficData.length)} />
                        ) : (
                          Math.floor(trafficData.reduce((sum, d) => sum + d.responseTime, 0) / trafficData.length)
                        )}ms
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Active Connections</p>
                      <p className="text-3xl font-black tracking-tighter text-emerald-400">
                        {liveMode ? (
                          <AnimatedCounter value={trafficData.reduce((sum, d) => sum + d.connections, 0)} />
                        ) : (
                          trafficData.reduce((sum, d) => sum + d.connections, 0)
                        )}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
                  <AnimatePresence mode="popLayout">
                    {trafficData.slice(0, 8).map((node, index) => (
                      <motion.div 
                        key={node.name}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ delay: index * 0.05 }}
                        className="p-4 bg-white/5 border border-white/5 rounded-2xl group hover:bg-white/10 transition-all cursor-pointer hover:border-blue-500/30"
                        onClick={() => router.push(`/databases/${databases.find(db => db.name === node.name)?._id}`)}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{node.region}</p>
                          <span className={`text-[8px] font-black px-1.5 py-0.5 rounded ${
                            node.status === 'UP' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                          }`}>
                            {node.status}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-white mb-2 truncate" title={node.name}>
                          {node.name}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <Zap className="h-3 w-3 text-amber-400" />
                            <span className="text-sm font-bold">
                              {liveMode ? <AnimatedCounter value={node.responseTime} /> : node.responseTime}ms
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Activity className="h-3 w-3 text-blue-400" />
                            <span className="text-[10px] font-bold text-slate-400">
                              {liveMode ? <AnimatedCounter value={node.connections} /> : node.connections}
                            </span>
                          </div>
                        </div>
                        <div className="mt-2 pt-2 border-t border-white/5">
                          <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">
                            {node.type}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </>
            )}
          </div>

          <div className="glass-card p-10">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-2xl font-black tracking-tight">Active Datastores</h3>
              <button 
                onClick={() => router.push('/databases')}
                className="text-xs font-black uppercase tracking-widest text-blue-400 hover:text-blue-300 transition-colors"
              >
                Manage All
              </button>
            </div>
            <div className="space-y-4">
               {databases.length > 0 ? (
                 <div className="space-y-3">
                   {databases.slice(0, 4).map((db) => (
                     <button
                       key={db._id}
                       onClick={() => router.push(`/databases/${db._id}`)}
                       className="w-full flex items-center justify-between p-5 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.05] hover:border-blue-500/30 transition-all group"
                     >
                       <div className="flex items-center gap-4">
                          <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 group-hover:scale-110 transition-transform relative">
                             <Database className="h-5 w-5" />
                             {db.healthStatus?.isHealthy !== undefined && (
                               <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-[#020617] ${
                                 db.healthStatus.isHealthy ? 'bg-emerald-500' : 'bg-red-500'
                               }`} />
                             )}
                          </div>
                          <div className="text-left">
                             <p className="text-sm font-black uppercase tracking-tight">{db.name}</p>
                             <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{db.type} // {db.host?.split('.')[0] || 'N/A'}</p>
                          </div>
                       </div>
                       <ChevronRight className="h-4 w-4 text-slate-600 group-hover:text-white transition-colors" />
                     </button>
                   ))}
                 </div>
               ) : (
                <div className="flex flex-col items-center justify-center py-20 bg-white/[0.01] border border-dashed border-white/10 rounded-3xl">
                  <Server className="h-10 w-10 text-slate-700 mb-4" />
                  <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">No Active Clusters FOUND</p>
                </div>
               )}
            </div>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-8">
          <div className="glass-card p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-black tracking-tight">
                {liveMode ? 'Live Activity Feed' : 'Infrastructure Logs'}
              </h3>
              {liveMode && (
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Streaming</span>
                </div>
              )}
            </div>
            <div className="space-y-6 font-mono max-h-[400px] overflow-y-auto">
              <AnimatePresence mode="popLayout">
                {(liveMode && realtimeActivity.length > 0 ? realtimeActivity : [
                  { id: 1, type: 'SUCCESS', action: 'Cluster-01 backup completed', time: new Date(Date.now() - 2 * 60 * 60 * 1000), db: 'Production' },
                  { id: 2, type: 'INFO', action: 'New region provisioned: US-WEST-2', time: new Date(Date.now() - 5 * 60 * 60 * 1000), db: 'System' },
                  { id: 3, type: 'SUCCESS', action: 'Auth token rotated successfully', time: new Date(Date.now() - 24 * 60 * 60 * 1000), db: 'Security' },
                  { id: 4, type: 'WARN', action: 'Slight latency increase in AP-South', time: new Date(Date.now() - 48 * 60 * 60 * 1000), db: 'Monitoring' },
                ]).map((event, i) => (
                  <motion.div 
                    key={event.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                    className="group cursor-default border-l-2 border-white/5 pl-4 hover:border-blue-500 transition-all"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest ${
                        event.type === 'SUCCESS' || event.type === 'success' ? 'bg-emerald-500/10 text-emerald-400' : 
                        event.type === 'WARN' ? 'bg-amber-500/10 text-amber-500' : 'bg-blue-500/10 text-blue-400'
                      }`}>
                        {event.type}
                      </span>
                      <span className="text-[10px] text-slate-600 font-bold uppercase tracking-widest group-hover:text-slate-400 transition-colors">
                        {liveMode ? new Date(event.time).toLocaleTimeString() : 
                          Math.floor((Date.now() - new Date(event.time).getTime()) / 1000 / 60 / 60) + 'h ago'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed font-bold group-hover:text-slate-200 transition-colors mb-1">
                      {event.action}
                    </p>
                    {event.db && (
                      <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">
                        {event.db}
                      </p>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            <button className="w-full mt-10 py-5 glass-button rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg active:scale-95">
              Audit Ecosystem
            </button>
          </div>

          <div className="p-8 rounded-[2rem] bg-gradient-to-br from-indigo-600/20 to-blue-600/20 border border-blue-500/20 relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="text-lg font-black tracking-tight mb-2">Need Help?</h4>
              <p className="text-sm text-slate-400 mb-6 leading-relaxed">Our infrastructure team is available 24/7 for Enterprise customers.</p>
              <button className="w-full py-4 bg-white text-black rounded-2xl font-black uppercase text-[10px] tracking-widest active:scale-95 transition-all">
                Contact Ops Support
              </button>
            </div>
            <ShieldCheck className="absolute -right-8 -bottom-8 h-40 w-40 text-blue-500/5 rotate-12 group-hover:scale-110 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
}
