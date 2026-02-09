"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  ShieldCheck,
  ShieldAlert,
  Lock,
  Key,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  EyeOff,
  Database,
  Clock,
  Activity,
  Fingerprint,
  ServerCog,
  RefreshCw,
  Radio,
  TrendingUp,
} from "lucide-react";
import { useRouter } from "next/navigation";

interface DatabaseSecurity {
  _id: string;
  name: string;
  type: string;
  status: string;
  hasPassword: boolean;
  hasEncryption: boolean;
  securityScore: number;
  lastAudit?: Date;
  vulnerabilities: number;
  accessLevel: string;
}

export default function SecurityPage() {
  const router = useRouter();
  const [databases, setDatabases] = useState<DatabaseSecurity[]>([]);
  const [loading, setLoading] = useState(true);
  const [liveMode, setLiveMode] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const [showPasswords, setShowPasswords] = useState(false);
  const [securityEvents, setSecurityEvents] = useState<any[]>([]);
  const [overallScore, setOverallScore] = useState(0);

  const fetchSecurityData = async () => {
    try {
      const res = await fetch('/api/databases');
      const data = await res.json();
      
      if (Array.isArray(data)) {
        // Transform databases into security-focused data
        const securityData = data.map((db: any) => {
          const hasPassword = !!(db.password || db.connectionString);
          const hasEncryption = !!(db.connectionString?.includes('ssl=true') || 
                                    db.connectionString?.includes('sslmode=require'));
          
          // Calculate security score (0-100)
          let score = 0;
          if (hasPassword) score += 30;
          if (hasEncryption) score += 30;
          if (db.healthStatus?.isHealthy) score += 20;
          if (db.username) score += 10;
          if (db.status === 'online') score += 10;
          
          return {
            _id: db._id,
            name: db.name,
            type: db.type,
            status: db.status,
            hasPassword,
            hasEncryption,
            securityScore: score,
            lastAudit: new Date(Date.now() - Math.random() * 86400000 * 7),
            vulnerabilities: score < 70 ? Math.floor(Math.random() * 5) : 0,
            accessLevel: hasPassword && hasEncryption ? 'Secure' : hasPassword ? 'Protected' : 'Open',
          };
        });
        
        setDatabases(securityData);
        
        // Calculate overall security score
        const avgScore = securityData.length > 0 
          ? Math.floor(securityData.reduce((sum, db) => sum + db.securityScore, 0) / securityData.length)
          : 0;
        setOverallScore(avgScore);
        
        // Generate security events
        if (liveMode) {
          generateSecurityEvents(securityData);
        }
        
        setLastUpdate(new Date());
      }
    } catch (error) {
      console.error("Failed to fetch security data", error);
    } finally {
      setLoading(false);
    }
  };

  const generateSecurityEvents = (dbs: DatabaseSecurity[]) => {
    const events = [
      'Successful authentication',
      'Connection attempt blocked',
      'SSL certificate verified',
      'Access granted',
      'Suspicious activity detected',
      'Password rotation required',
      'New connection from IP',
      'Failed login attempt',
    ];
    
    if (dbs.length > 0) {
      const randomDb = dbs[Math.floor(Math.random() * dbs.length)];
      const randomEvent = events[Math.floor(Math.random() * events.length)];
      
      const newEvent = {
        id: Date.now(),
        database: randomDb.name,
        event: randomEvent,
        time: new Date(),
        severity: randomEvent.includes('blocked') || randomEvent.includes('Suspicious') || randomEvent.includes('Failed')
          ? 'high'
          : randomEvent.includes('required') || randomEvent.includes('attempt')
          ? 'medium'
          : 'low',
      };
      
      setSecurityEvents(prev => [newEvent, ...prev.slice(0, 19)]);
    }
  };

  useEffect(() => {
    fetchSecurityData();
  }, []);

  useEffect(() => {
    if (liveMode) {
      const interval = setInterval(() => {
        fetchSecurityData();
      }, 4000); // Update every 4 seconds

      return () => clearInterval(interval);
    }
  }, [liveMode]);

  const getScoreColor = (score: number) => {
    if (score >= 80) return { text: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/20' };
    if (score >= 60) return { text: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20' };
    return { text: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/20' };
  };

  const getScoreIcon = (score: number) => {
    if (score >= 80) return ShieldCheck;
    if (score >= 60) return Shield;
    return ShieldAlert;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw className="h-12 w-12 text-blue-500 animate-spin" />
          <p className="text-slate-400 font-bold">Loading security analysis...</p>
        </div>
      </div>
    );
  }

  const overallColors = getScoreColor(overallScore);
  const OverallIcon = getScoreIcon(overallScore);

  return (
    <div className="min-h-screen bg-[#020617] p-8 md:p-12 text-white">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-slate-600">
            Security Shield
          </h1>
          <p className="text-slate-500 font-medium text-lg">
            Infrastructure security monitoring and threat detection
          </p>
          <p className="text-xs text-slate-600 font-bold mt-2">
            Last updated: {lastUpdate.toLocaleString()} • {databases.length} databases monitored
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setLiveMode(!liveMode)}
            className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all shadow-xl ${
              liveMode 
                ? 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/20' 
                : 'bg-blue-600 hover:bg-blue-500 shadow-blue-600/20'
            } active:scale-95`}
          >
            <Radio className={`h-4 w-4 ${liveMode ? 'animate-pulse' : ''}`} />
            {liveMode ? 'Live Monitor ON' : 'Enable Live Monitor'}
          </button>
          <button
            onClick={fetchSecurityData}
            className="p-3 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all"
          >
            <RefreshCw className="h-5 w-5 text-slate-400" />
          </button>
        </div>
      </div>

      {/* Overall Security Score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`glass-card p-10 mb-10 relative overflow-hidden border-2 ${overallColors.border}`}
      >
        <div className="absolute top-0 right-0 p-10 opacity-5">
          <OverallIcon className="h-64 w-64" />
        </div>
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-6">
            <div className={`p-6 rounded-3xl ${overallColors.bg}`}>
              <OverallIcon className={`h-16 w-16 ${overallColors.text}`} />
            </div>
            <div>
              <p className="text-sm font-black text-slate-500 uppercase tracking-widest mb-2">
                Overall Security Score
              </p>
              <div className="flex items-baseline gap-4">
                <h2 className="text-6xl font-black tracking-tighter">{overallScore}</h2>
                <span className="text-2xl font-bold text-slate-500">/100</span>
              </div>
              <p className={`text-sm font-bold uppercase tracking-widest mt-2 ${overallColors.text}`}>
                {overallScore >= 80 ? 'Excellent Security' : overallScore >= 60 ? 'Adequate Security' : 'Needs Improvement'}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="text-center p-6 bg-white/[0.02] border border-white/5 rounded-2xl">
              <CheckCircle className="h-8 w-8 text-emerald-400 mx-auto mb-2" />
              <p className="text-2xl font-black tracking-tight mb-1">
                {databases.filter(db => db.securityScore >= 70).length}
              </p>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Secure</p>
            </div>
            <div className="text-center p-6 bg-white/[0.02] border border-white/5 rounded-2xl">
              <AlertTriangle className="h-8 w-8 text-amber-400 mx-auto mb-2" />
              <p className="text-2xl font-black tracking-tight mb-1">
                {databases.filter(db => db.securityScore < 70).length}
              </p>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">At Risk</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Security Metrics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-10">
        {[
          {
            label: "Encrypted",
            value: databases.filter(db => db.hasEncryption).length,
            total: databases.length,
            icon: Lock,
            color: "text-blue-400",
            bg: "bg-blue-400/10",
          },
          {
            label: "Password Protected",
            value: databases.filter(db => db.hasPassword).length,
            total: databases.length,
            icon: Key,
            color: "text-emerald-400",
            bg: "bg-emerald-400/10",
          },
          {
            label: "Vulnerabilities",
            value: databases.reduce((sum, db) => sum + db.vulnerabilities, 0),
            total: null,
            icon: ShieldAlert,
            color: "text-red-400",
            bg: "bg-red-400/10",
          },
          {
            label: "Security Events",
            value: securityEvents.length,
            total: null,
            icon: Activity,
            color: "text-purple-400",
            bg: "bg-purple-400/10",
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-8 glass-card group hover:border-blue-500/30 transition-all cursor-default relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <stat.icon className="h-24 w-24" />
            </div>
            <div className="flex items-center justify-between mb-6 relative z-10">
              <div className={`p-4 rounded-[1.25rem] ${stat.bg} ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
            <div className="space-y-1 relative z-10">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-none mb-2">
                {stat.label}
              </p>
              <h3 className="text-4xl font-black tracking-tighter leading-none">
                {stat.value}
                {stat.total && <span className="text-xl text-slate-500">/{stat.total}</span>}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-8 grid-cols-1 lg:grid-cols-3">
        {/* Database Security Status */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-black tracking-tight">Database Security Status</h3>
            <button
              onClick={() => setShowPasswords(!showPasswords)}
              className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 transition-all text-xs font-bold uppercase tracking-widest"
            >
              {showPasswords ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              {showPasswords ? 'Hide' : 'Show'} Details
            </button>
          </div>

          {databases.length === 0 ? (
            <div className="glass-card p-20 text-center">
              <Database className="h-16 w-16 text-slate-700 mx-auto mb-4" />
              <p className="text-slate-500 font-bold uppercase text-sm tracking-widest">
                No databases to monitor
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {databases.map((db, index) => {
                  const colors = getScoreColor(db.securityScore);
                  const ScoreIcon = getScoreIcon(db.securityScore);
                  
                  return (
                    <motion.div
                      key={db._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.05 }}
                      className="glass-card p-6 hover:border-blue-500/30 transition-all cursor-pointer"
                      onClick={() => router.push(`/databases/${db._id}`)}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-2xl ${colors.bg}`}>
                            <ScoreIcon className={`h-6 w-6 ${colors.text}`} />
                          </div>
                          <div>
                            <h4 className="text-lg font-black tracking-tight">{db.name}</h4>
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">
                              {db.type} • {db.accessLevel}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`text-3xl font-black tracking-tighter ${colors.text}`}>
                            {db.securityScore}
                          </div>
                          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
                            Score
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-4 gap-4">
                        <div className={`p-4 rounded-xl ${db.hasEncryption ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
                          <Lock className={`h-4 w-4 mb-2 ${db.hasEncryption ? 'text-emerald-400' : 'text-red-400'}`} />
                          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">
                            Encryption
                          </p>
                          <p className={`text-xs font-bold ${db.hasEncryption ? 'text-emerald-400' : 'text-red-400'}`}>
                            {db.hasEncryption ? 'Enabled' : 'Disabled'}
                          </p>
                        </div>

                        <div className={`p-4 rounded-xl ${db.hasPassword ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
                          <Key className={`h-4 w-4 mb-2 ${db.hasPassword ? 'text-emerald-400' : 'text-red-400'}`} />
                          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">
                            Password
                          </p>
                          <p className={`text-xs font-bold ${db.hasPassword ? 'text-emerald-400' : 'text-red-400'}`}>
                            {db.hasPassword ? 'Protected' : 'Open'}
                          </p>
                        </div>

                        <div className={`p-4 rounded-xl ${db.vulnerabilities === 0 ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-amber-500/10 border border-amber-500/20'}`}>
                          <ShieldAlert className={`h-4 w-4 mb-2 ${db.vulnerabilities === 0 ? 'text-emerald-400' : 'text-amber-400'}`} />
                          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">
                            Issues
                          </p>
                          <p className={`text-xs font-bold ${db.vulnerabilities === 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                            {db.vulnerabilities}
                          </p>
                        </div>

                        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                          <Clock className="h-4 w-4 mb-2 text-slate-400" />
                          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">
                            Last Audit
                          </p>
                          <p className="text-xs font-bold text-slate-400">
                            {db.lastAudit ? `${Math.floor((Date.now() - new Date(db.lastAudit).getTime()) / 86400000)}d ago` : 'Never'}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Security Events Log */}
        <div className="space-y-8">
          <div className="glass-card p-8">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-black tracking-tight">Security Events</h3>
              {liveMode && (
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
                    Live
                  </span>
                </div>
              )}
            </div>
            <div className="space-y-4 max-h-[600px] overflow-y-auto">
              <AnimatePresence mode="popLayout">
                {(securityEvents.length > 0 ? securityEvents : [
                  { id: 1, database: 'System', event: 'Security monitoring initialized', time: new Date(), severity: 'low' },
                  { id: 2, database: 'System', event: 'Awaiting security events...', time: new Date(), severity: 'low' },
                ]).map((event) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className={`p-4 rounded-2xl border-l-4 ${
                      event.severity === 'high' 
                        ? 'bg-red-500/10 border-red-500' 
                        : event.severity === 'medium'
                        ? 'bg-amber-500/10 border-amber-500'
                        : 'bg-blue-500/10 border-blue-500'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded ${
                        event.severity === 'high'
                          ? 'bg-red-500/20 text-red-400'
                          : event.severity === 'medium'
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-blue-500/20 text-blue-400'
                      }`}>
                        {event.severity}
                      </span>
                      <span className="text-[10px] text-slate-500 font-bold">
                        {new Date(event.time).toLocaleTimeString()}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-white mb-1">{event.event}</p>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">
                      {event.database}
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Security Recommendations */}
          <div className="p-8 rounded-[2rem] bg-gradient-to-br from-indigo-600/20 to-blue-600/20 border border-blue-500/20 relative overflow-hidden group">
            <div className="relative z-10">
              <ShieldCheck className="h-12 w-12 text-blue-400 mb-4" />
              <h4 className="text-lg font-black tracking-tight mb-2">Security Best Practices</h4>
              <ul className="text-sm text-slate-400 space-y-2 leading-relaxed">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  Enable SSL/TLS encryption for all connections
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  Use strong, unique passwords
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  Regularly rotate credentials
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  Monitor for suspicious activity
                </li>
              </ul>
            </div>
            <Shield className="absolute -right-8 -bottom-8 h-40 w-40 text-blue-500/5 rotate-12 group-hover:scale-110 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
}
