"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings,
  User,
  Lock,
  Bell,
  Palette,
  Key,
  Zap,
  Database,
  Mail,
  Shield,
  Globe,
  Moon,
  Sun,
  Monitor,
  Save,
  RefreshCw,
  Copy,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Trash2,
  Plus,
  CreditCard,
  TrendingUp,
  Gift,
  Calendar,
  Receipt,
  Crown,
  ArrowRight,
} from "lucide-react";
import { useUser } from "@clerk/nextjs";

interface ToggleSetting {
  id: string;
  enabled: boolean;
}

export default function SettingsPage() {
  const { user } = useUser();
  const [activeSection, setActiveSection] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  
  // Settings state
  const [settings, setSettings] = useState({
    directConnections: true,
    dataEncryption: true,
    betaFeatures: false,
    autoRefresh: true,
    emailNotifications: true,
    securityAlerts: true,
    performanceAlerts: false,
    maintenanceMode: false,
    sslVerification: true,
    connectionPooling: true,
    queryLogging: false,
    theme: "dark",
  });

  const toggleSetting = (key: string) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key as keyof typeof prev],
    }));
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const generateApiKey = () => {
    return `cdb_${Math.random().toString(36).substr(2, 9)}_${Math.random().toString(36).substr(2, 24)}`;
  };

  const sections = [
    { id: "profile", label: "Profile", icon: User },
    { id: "billing", label: "Billing & Plan", icon: CreditCard },
    { id: "security", label: "Security", icon: Shield },
    { id: "database", label: "Database", icon: Database },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "api", label: "API Keys", icon: Key },
    { id: "advanced", label: "Advanced", icon: Zap },
  ];

  return (
    <div className="min-h-screen bg-[#020617] p-8 md:p-12 text-white">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-slate-600">
            Settings & Preferences
          </h1>
          <p className="text-slate-500 font-medium text-lg">
            Manage your account, security, and application configuration
          </p>
        </div>
        <button
          onClick={handleSave}
          className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all shadow-xl ${
            saved 
              ? 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/20' 
              : 'bg-blue-600 hover:bg-blue-500 shadow-blue-600/20'
          } active:scale-95`}
        >
          {saved ? (
            <>
              <CheckCircle className="h-4 w-4" />
              Saved Successfully
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Save Changes
            </>
          )}
        </button>
      </div>

      <div className="grid gap-8 grid-cols-1 lg:grid-cols-4">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <div className="glass-card p-6 sticky top-8">
            <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4">
              Categories
            </p>
            <nav className="space-y-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                    activeSection === section.id
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <section.icon className="h-5 w-5" />
                  {section.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Profile Section */}
          {activeSection === "profile" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="glass-card p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-blue-500/10 rounded-2xl">
                    <User className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black tracking-tight">Profile Information</h2>
                    <p className="text-sm text-slate-500 font-medium">
                      Update your account details and preferences
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-400 mb-2 uppercase tracking-widest">
                      Full Name
                    </label>
                    <input
                      type="text"
                      defaultValue={user?.fullName || ""}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-400 mb-2 uppercase tracking-widest">
                      Email Address
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="email"
                        defaultValue={user?.primaryEmailAddress?.emailAddress || ""}
                        className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                        placeholder="your.email@example.com"
                      />
                      <div className="flex items-center gap-2 px-4 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                        <CheckCircle className="h-4 w-4 text-emerald-400" />
                        <span className="text-xs font-bold text-emerald-400">Verified</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-400 mb-2 uppercase tracking-widest">
                      Organization
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="Your company or organization"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-400 mb-2 uppercase tracking-widest">
                      Bio
                    </label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                      placeholder="Tell us about yourself..."
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Billing Section */}
          {activeSection === "billing" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Current Plan */}
              <div className="glass-card p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-blue-500/10 rounded-2xl">
                    <Crown className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black tracking-tight">Current Plan</h2>
                    <p className="text-sm text-slate-500 font-medium">
                      Manage your subscription and billing details
                    </p>
                  </div>
                </div>

                <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border-2 border-blue-500/20 mb-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-6 opacity-5">
                    <Crown className="h-32 w-32" />
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-3xl font-black tracking-tight">Free Plan</h3>
                          <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-xs font-black text-emerald-400">
                            Active
                          </span>
                        </div>
                        <p className="text-slate-400 text-sm">
                          Perfect for getting started and small projects
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-4xl font-black tracking-tighter mb-1">$0</div>
                        <p className="text-xs text-slate-500 font-bold">per month</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-4 mb-6">
                      <div className="p-4 bg-white/5 rounded-xl">
                        <Database className="h-5 w-5 text-blue-400 mb-2" />
                        <p className="text-2xl font-black mb-1">3</p>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">
                          Databases
                        </p>
                      </div>
                      <div className="p-4 bg-white/5 rounded-xl">
                        <TrendingUp className="h-5 w-5 text-emerald-400 mb-2" />
                        <p className="text-2xl font-black mb-1">5GB</p>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">
                          Storage
                        </p>
                      </div>
                      <div className="p-4 bg-white/5 rounded-xl">
                        <Zap className="h-5 w-5 text-amber-400 mb-2" />
                        <p className="text-2xl font-black mb-1">10K</p>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">
                          Queries/mo
                        </p>
                      </div>
                      <div className="p-4 bg-white/5 rounded-xl">
                        <User className="h-5 w-5 text-purple-400 mb-2" />
                        <p className="text-2xl font-black mb-1">1</p>
                        <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">
                          User
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20">
                        <ArrowRight className="h-4 w-4" />
                        Upgrade to Pro
                      </button>
                      <button className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl font-bold transition-all">
                        View All Plans
                      </button>
                    </div>
                  </div>
                </div>

                {/* Usage Stats */}
                <div className="grid grid-cols-3 gap-6">
                  <div className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-xs font-black text-slate-500 uppercase tracking-widest">
                        Databases Used
                      </p>
                      <Database className="h-4 w-4 text-slate-500" />
                    </div>
                    <div className="mb-3">
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-3xl font-black">2</span>
                        <span className="text-slate-500 font-bold">/ 3</span>
                      </div>
                      <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-600 rounded-full" style={{ width: '66%' }} />
                      </div>
                    </div>
                    <p className="text-xs text-slate-500">1 database remaining</p>
                  </div>

                  <div className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-xs font-black text-slate-500 uppercase tracking-widest">
                        Storage Used
                      </p>
                      <TrendingUp className="h-4 w-4 text-slate-500" />
                    </div>
                    <div className="mb-3">
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-3xl font-black">2.3GB</span>
                        <span className="text-slate-500 font-bold">/ 5GB</span>
                      </div>
                      <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-600 rounded-full" style={{ width: '46%' }} />
                      </div>
                    </div>
                    <p className="text-xs text-slate-500">2.7GB remaining</p>
                  </div>

                  <div className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-xs font-black text-slate-500 uppercase tracking-widest">
                        Queries This Month
                      </p>
                      <Zap className="h-4 w-4 text-slate-500" />
                    </div>
                    <div className="mb-3">
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-3xl font-black">8.5K</span>
                        <span className="text-slate-500 font-bold">/ 10K</span>
                      </div>
                      <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-600 rounded-full" style={{ width: '85%' }} />
                      </div>
                    </div>
                    <p className="text-xs text-amber-400">15% remaining</p>
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="glass-card p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-purple-500/10 rounded-2xl">
                    <CreditCard className="h-6 w-6 text-purple-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black tracking-tight">Payment Method</h2>
                    <p className="text-sm text-slate-500 font-medium">
                      Manage your payment methods and billing information
                    </p>
                  </div>
                </div>

                <div className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl mb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                        <CreditCard className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-sm text-slate-400">No payment method added</p>
                        <p className="text-xs text-slate-600">Add a card to upgrade your plan</p>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-xl text-sm font-bold transition-all">
                      Add Card
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-500 flex items-center gap-2">
                  <Shield className="h-3 w-3" />
                  Your payment information is encrypted and secure
                </p>
              </div>

              {/* Billing History */}
              <div className="glass-card p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-emerald-500/10 rounded-2xl">
                    <Receipt className="h-6 w-6 text-emerald-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black tracking-tight">Billing History</h2>
                    <p className="text-sm text-slate-500 font-medium">
                      View and download your invoices
                    </p>
                  </div>
                </div>

                <div className="text-center py-12">
                  <Receipt className="h-16 w-16 text-slate-700 mx-auto mb-4" />
                  <p className="text-slate-500 font-bold uppercase text-sm tracking-widest mb-2">
                    No billing history yet
                  </p>
                  <p className="text-xs text-slate-600">
                    Your invoices will appear here after your first payment
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Security Section */}
          {activeSection === "security" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="glass-card p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-red-500/10 rounded-2xl">
                    <Shield className="h-6 w-6 text-red-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black tracking-tight">Security Settings</h2>
                    <p className="text-sm text-slate-500 font-medium">
                      Manage authentication and access control
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <SettingToggle
                    label="Data Encryption"
                    description="Enable AES-256 encryption for all connection strings and sensitive data"
                    enabled={settings.dataEncryption}
                    onToggle={() => toggleSetting("dataEncryption")}
                    icon={Lock}
                  />

                  <SettingToggle
                    label="SSL Verification"
                    description="Verify SSL certificates for all database connections"
                    enabled={settings.sslVerification}
                    onToggle={() => toggleSetting("sslVerification")}
                    icon={Shield}
                  />

                  <SettingToggle
                    label="Security Alerts"
                    description="Get notified about suspicious activities and security events"
                    enabled={settings.securityAlerts}
                    onToggle={() => toggleSetting("securityAlerts")}
                    icon={AlertCircle}
                  />

                  <div className="pt-6 border-t border-white/5">
                    <button className="w-full flex items-center justify-between px-6 py-4 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 rounded-xl transition-all group">
                      <div className="flex items-center gap-3">
                        <Key className="h-5 w-5 text-blue-400" />
                        <div className="text-left">
                          <p className="font-bold text-white">Change Password</p>
                          <p className="text-xs text-slate-400">Update your account password</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-blue-400 group-hover:translate-x-1 transition-transform">
                        Update →
                      </span>
                    </button>
                  </div>

                  <div className="pt-2">
                    <button className="w-full flex items-center justify-between px-6 py-4 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-xl transition-all group">
                      <div className="flex items-center gap-3">
                        <Trash2 className="h-5 w-5 text-red-400" />
                        <div className="text-left">
                          <p className="font-bold text-white">Delete Account</p>
                          <p className="text-xs text-slate-400">Permanently remove your account and all data</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-red-400 group-hover:translate-x-1 transition-transform">
                        Delete →
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Database Section */}
          {activeSection === "database" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="glass-card p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-emerald-500/10 rounded-2xl">
                    <Database className="h-6 w-6 text-emerald-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black tracking-tight">Database Configuration</h2>
                    <p className="text-sm text-slate-500 font-medium">
                      Configure connection and performance settings
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <SettingToggle
                    label="Direct Connections"
                    description="Allow direct SSH tunneling for database connections"
                    enabled={settings.directConnections}
                    onToggle={() => toggleSetting("directConnections")}
                    icon={Globe}
                  />

                  <SettingToggle
                    label="Connection Pooling"
                    description="Enable connection pooling for better performance"
                    enabled={settings.connectionPooling}
                    onToggle={() => toggleSetting("connectionPooling")}
                    icon={Zap}
                  />

                  <SettingToggle
                    label="Query Logging"
                    description="Log all database queries for debugging and analysis"
                    enabled={settings.queryLogging}
                    onToggle={() => toggleSetting("queryLogging")}
                    icon={Database}
                  />

                  <SettingToggle
                    label="Auto Refresh"
                    description="Automatically refresh database status and metrics"
                    enabled={settings.autoRefresh}
                    onToggle={() => toggleSetting("autoRefresh")}
                    icon={RefreshCw}
                  />

                  <div className="pt-6 border-t border-white/5">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl">
                        <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2">
                          Connection Timeout
                        </p>
                        <input
                          type="number"
                          defaultValue="30"
                          className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
                        />
                        <p className="text-xs text-slate-500 mt-2">Seconds</p>
                      </div>

                      <div className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl">
                        <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-2">
                          Max Pool Size
                        </p>
                        <input
                          type="number"
                          defaultValue="10"
                          className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
                        />
                        <p className="text-xs text-slate-500 mt-2">Connections</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Notifications Section */}
          {activeSection === "notifications" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="glass-card p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-purple-500/10 rounded-2xl">
                    <Bell className="h-6 w-6 text-purple-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black tracking-tight">Notification Preferences</h2>
                    <p className="text-sm text-slate-500 font-medium">
                      Control how and when you receive notifications
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <SettingToggle
                    label="Email Notifications"
                    description="Receive email updates about your databases and account"
                    enabled={settings.emailNotifications}
                    onToggle={() => toggleSetting("emailNotifications")}
                    icon={Mail}
                  />

                  <SettingToggle
                    label="Security Alerts"
                    description="Get notified about security events and potential threats"
                    enabled={settings.securityAlerts}
                    onToggle={() => toggleSetting("securityAlerts")}
                    icon={Shield}
                  />

                  <SettingToggle
                    label="Performance Alerts"
                    description="Receive alerts when database performance degrades"
                    enabled={settings.performanceAlerts}
                    onToggle={() => toggleSetting("performanceAlerts")}
                    icon={Zap}
                  />

                  <div className="pt-6 border-t border-white/5">
                    <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4">
                      Email Frequency
                    </p>
                    <div className="grid grid-cols-3 gap-3">
                      {['Instant', 'Daily', 'Weekly'].map((freq) => (
                        <button
                          key={freq}
                          className={`px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                            freq === 'Instant'
                              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                              : 'bg-white/5 text-slate-400 hover:bg-white/10'
                          }`}
                        >
                          {freq}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Appearance Section */}
          {activeSection === "appearance" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="glass-card p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-amber-500/10 rounded-2xl">
                    <Palette className="h-6 w-6 text-amber-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black tracking-tight">Appearance & Theme</h2>
                    <p className="text-sm text-slate-500 font-medium">
                      Customize the look and feel of your dashboard
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4">
                      Theme Mode
                    </p>
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { id: 'dark', label: 'Dark', icon: Moon },
                        { id: 'light', label: 'Light', icon: Sun },
                        { id: 'system', label: 'System', icon: Monitor },
                      ].map((theme) => (
                        <button
                          key={theme.id}
                          className={`flex flex-col items-center gap-3 p-6 rounded-2xl border-2 transition-all ${
                            settings.theme === theme.id
                              ? 'bg-blue-600 border-blue-500 text-white shadow-xl shadow-blue-600/20'
                              : 'bg-white/[0.02] border-white/5 text-slate-400 hover:border-white/20'
                          }`}
                        >
                          <theme.icon className="h-6 w-6" />
                          <span className="text-sm font-bold">{theme.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/5">
                    <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4">
                      Accent Color
                    </p>
                    <div className="flex gap-3">
                      {['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'].map((color) => (
                        <button
                          key={color}
                          className="w-12 h-12 rounded-xl border-2 border-white/10 hover:scale-110 transition-transform"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/5">
                    <div className="p-6 bg-gradient-to-br from-blue-600/10 to-indigo-600/10 border border-blue-500/20 rounded-2xl">
                      <Zap className="h-8 w-8 text-blue-400 mb-3" />
                      <h3 className="font-bold text-lg mb-2">Custom Themes</h3>
                      <p className="text-sm text-slate-400 mb-4">
                        Create and save custom color schemes for your dashboard
                      </p>
                      <button className="px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-600/20">
                        Unlock with Pro
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* API Keys Section */}
          {activeSection === "api" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="glass-card p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-indigo-500/10 rounded-2xl">
                    <Key className="h-6 w-6 text-indigo-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black tracking-tight">API Keys</h2>
                    <p className="text-sm text-slate-500 font-medium">
                      Manage API keys for programmatic access
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="font-bold text-sm">Production API Key</p>
                        <p className="text-xs text-slate-500">Created on Jan 15, 2026</p>
                      </div>
                      <button
                        onClick={() => setShowApiKey(!showApiKey)}
                        className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                      >
                        {showApiKey ? (
                          <EyeOff className="h-4 w-4 text-slate-400" />
                        ) : (
                          <Eye className="h-4 w-4 text-slate-400" />
                        )}
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={showApiKey ? generateApiKey() : '••••••••••••••••••••••••••••••••••'}
                        readOnly
                        className="flex-1 px-4 py-2 bg-black/20 border border-white/5 rounded-lg text-sm text-slate-400 font-mono"
                      />
                      <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                        <Copy className="h-4 w-4 text-slate-400" />
                      </button>
                      <button className="p-2 hover:bg-red-500/20 rounded-lg transition-colors">
                        <Trash2 className="h-4 w-4 text-red-400" />
                      </button>
                    </div>
                  </div>

                  <button className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold transition-all shadow-xl shadow-blue-600/20">
                    <Plus className="h-5 w-5" />
                    Generate New API Key
                  </button>

                  <div className="p-6 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-bold text-amber-400 mb-1">Keep your API keys secure</p>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Never share your API keys publicly or commit them to version control. 
                        Rotate keys regularly and revoke any compromised keys immediately.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Advanced Section */}
          {activeSection === "advanced" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="glass-card p-8">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-slate-500/10 rounded-2xl">
                    <Zap className="h-6 w-6 text-slate-400" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black tracking-tight">Advanced Settings</h2>
                    <p className="text-sm text-slate-500 font-medium">
                      Configure experimental and advanced features
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <SettingToggle
                    label="Beta Features"
                    description="Access experimental management tools and upcoming features"
                    enabled={settings.betaFeatures}
                    onToggle={() => toggleSetting("betaFeatures")}
                    icon={Zap}
                  />

                  <SettingToggle
                    label="Maintenance Mode"
                    description="Temporarily disable write operations for maintenance"
                    enabled={settings.maintenanceMode}
                    onToggle={() => toggleSetting("maintenanceMode")}
                    icon={Settings}
                  />

                  <div className="pt-6 border-t border-white/5">
                    <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4">
                      Danger Zone
                    </h3>
                    <div className="space-y-3">
                      <button className="w-full flex items-center justify-between px-6 py-4 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-xl transition-all group">
                        <div className="flex items-center gap-3">
                          <Trash2 className="h-5 w-5 text-red-400" />
                          <div className="text-left">
                            <p className="font-bold text-white">Clear All Cache</p>
                            <p className="text-xs text-slate-400">Remove all cached data and reset connections</p>
                          </div>
                        </div>
                        <span className="text-sm font-bold text-red-400">Clear</span>
                      </button>

                      <button className="w-full flex items-center justify-between px-6 py-4 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-xl transition-all group">
                        <div className="flex items-center gap-3">
                          <RefreshCw className="h-5 w-5 text-red-400" />
                          <div className="text-left">
                            <p className="font-bold text-white">Reset All Settings</p>
                            <p className="text-xs text-slate-400">Restore default configuration for all settings</p>
                          </div>
                        </div>
                        <span className="text-sm font-bold text-red-400">Reset</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

interface SettingToggleProps {
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
  icon: any;
}

function SettingToggle({ label, description, enabled, onToggle, icon: Icon }: SettingToggleProps) {
  return (
    <div className="flex items-start justify-between p-6 bg-white/[0.02] border border-white/5 rounded-2xl hover:border-blue-500/20 transition-all group">
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-xl ${enabled ? 'bg-blue-500/10' : 'bg-white/5'} transition-colors`}>
          <Icon className={`h-5 w-5 ${enabled ? 'text-blue-400' : 'text-slate-500'}`} />
        </div>
        <div>
          <p className="font-bold text-white mb-1">{label}</p>
          <p className="text-sm text-slate-500 leading-relaxed">{description}</p>
        </div>
      </div>
      <button
        onClick={onToggle}
        className={`relative w-12 h-6 rounded-full transition-all flex-shrink-0 ${
          enabled ? 'bg-blue-600' : 'bg-slate-600'
        }`}
      >
        <motion.div
          className="absolute top-1 w-4 h-4 bg-white rounded-full"
          animate={{ left: enabled ? '28px' : '4px' }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        />
      </button>
    </div>
  );
}
