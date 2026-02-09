"use client";

import { motion } from "framer-motion";
import { Activity, BarChart3, Shield, TrendingUp, Database, Eye } from "lucide-react";

interface FeatureCardProps {
  icon: any;
  title: string;
  desc: string;
  className?: string;
}

function FeatureCard({ icon: Icon, title, desc, className = "" }: FeatureCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -5, scale: 1.02 }}
      className={`p-8 rounded-[2rem] bg-white/[0.02] border border-white/10 hover:border-blue-500/50 hover:bg-white/[0.04] transition-all group ${className}`}
    >
      <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-xl font-bold mb-3 tracking-tight">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
}

export default function FeaturesSection() {
  return (
    <section id="features" className="py-32 relative">
      <div className="container px-6 mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Everything You Need to Manage Databases</h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-light">
            From health monitoring to security analysis, we've built the tools you need for production-grade database management.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-6 md:grid-rows-3 gap-6 h-auto md:h-[950px]">
          <FeatureCard 
            className="md:col-span-3 md:row-span-1"
            icon={Activity}
            title="Real-Time Health Monitoring"
            desc="Track database health, response times, connections, and memory usage with automatic 30-second refresh intervals."
          />
          <FeatureCard 
            className="md:col-span-3 md:row-span-1"
            icon={BarChart3}
            title="Advanced Analytics & Insights"
            desc="Visualize query volumes, transaction rates, and performance metrics with interactive charts and 24-hour historical data."
          />
          <FeatureCard 
            className="md:col-span-2 md:row-span-1"
            icon={Shield}
            title="Security Shield"
            desc="Monitor SSL/TLS encryption, password protection, vulnerabilities, and security events in real-time."
          />
          <FeatureCard 
            className="md:col-span-4 md:row-span-1"
            icon={TrendingUp}
            title="Live Dashboard with Metrics"
            desc="Beautiful animated dashboard showing total databases, active queries, average latency, and live activity feeds updated every 3 seconds."
          />
          <FeatureCard 
            className="md:col-span-3 md:row-span-1"
            icon={Database}
            title="Multi-Database Support"
            desc="Connect and manage MongoDB, PostgreSQL, and MySQL databases from a single unified interface with native protocol support."
          />
          <FeatureCard 
            className="md:col-span-3 md:row-span-1"
            icon={Eye}
            title="Table Explorer & Data Viewer"
            desc="Browse schemas, view table data, query rows, and explore your database structure with pagination and search."
          />
        </div>
      </div>
    </section>
  );
}
