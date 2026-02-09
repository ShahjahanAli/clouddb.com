"use client";

import { motion } from "framer-motion";
import { SignUpButton } from "@clerk/nextjs";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="pt-32 pb-20 md:pt-56 md:pb-40 relative">
      <div className="container px-6 mx-auto text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-[0.2em] mb-12"
        >
          <Sparkles className="h-3 w-3 fill-current" />
          Now with Real-Time Analytics & Security Monitoring
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-[1.05] bg-clip-text text-transparent bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-white to-slate-500"
        >
          Database Management<br className="hidden md:block" /> Made Beautiful
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl mx-auto text-xl md:text-2xl text-slate-400 mb-14 leading-relaxed font-light"
        >
          Connect, monitor, and scale MongoDB, PostgreSQL, and MySQL databases from one stunning dashboard. 
          Real-time health checks, analytics, and security—all in your browser.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <SignUpButton mode="modal">
            <button className="w-full sm:w-auto px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all group active:scale-95 shadow-[0_0_40px_rgba(37,99,235,0.3)]">
              Get Started Free <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </SignUpButton>
          <Link href="/plans">
            <button className="w-full sm:w-auto px-10 py-5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-2xl font-bold text-lg transition-all active:scale-95 backdrop-blur-lg">
              View Pricing
            </button>
          </Link>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-6 text-sm text-slate-600 flex items-center justify-center gap-2"
        >
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          Free forever plan • No credit card required
        </motion.p>
      </div>

      {/* Decorative Terminal UI */}
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="mt-24 max-w-5xl mx-auto px-6 relative"
      >
        <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full -z-10" />
        <div className="bg-[#0f172a]/80 border border-white/10 rounded-[2.5rem] overflow-hidden backdrop-blur-3xl shadow-2xl">
          <div className="h-12 bg-white/5 border-b border-white/10 flex items-center px-6 gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/50" />
            <div className="w-3 h-3 rounded-full bg-amber-500/50" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
            <div className="ml-4 text-xs font-mono text-slate-500 truncate">CloudBD Dashboard → Production Environment</div>
          </div>
          <div className="p-8 md:p-12 h-[300px] md:h-[450px] font-mono text-sm overflow-hidden relative">
            <div className="space-y-4">
              <div className="flex gap-4">
                <span className="text-blue-500 tracking-tighter">❯</span>
                <span className="text-slate-300">cloudbd health --all</span>
              </div>
              <div className="text-emerald-400">✓ Checking health for 3 databases...</div>
              <div className="pl-8 space-y-2 text-slate-400">
                <div>• prod-mongodb-01     <span className="text-emerald-400">HEALTHY</span>  12ms  ↑ 99.99%</div>
                <div>• postgres-primary    <span className="text-emerald-400">HEALTHY</span>  8ms   ↑ 99.98%</div>
                <div>• mysql-analytics     <span className="text-emerald-400">HEALTHY</span>  15ms  ↑ 99.97%</div>
              </div>
              <div className="flex gap-4 pt-4">
                <span className="text-blue-500 tracking-tighter">❯</span>
                <span className="text-slate-300">cloudbd analytics --realtime</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                {[
                  { label: "AVG LATENCY", val: "12ms", color: "text-emerald-400" },
                  { label: "QUERIES", val: "8.4k/s", color: "text-blue-400" },
                  { label: "CONNECTIONS", val: "256", color: "text-indigo-400" },
                  { label: "SECURITY", val: "98/100", color: "text-amber-400" },
                ].map(s => (
                  <div key={s.label} className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <div className="text-[10px] text-slate-500 font-bold mb-1 uppercase tracking-widest">{s.label}</div>
                    <div className={`text-xl font-bold ${s.color}`}>{s.val}</div>
                  </div>
                ))}
              </div>
              <div className="flex gap-4 pt-4">
                <span className="text-blue-500 tracking-tighter animate-pulse">❯</span>
                <span className="text-slate-300">cloudbd monitor --live</span>
                <span className="text-slate-600 animate-pulse">█</span>
              </div>
            </div>
            {/* Fade Overlay */}
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#0f172a] to-transparent pointer-events-none" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
