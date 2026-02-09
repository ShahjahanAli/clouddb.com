"use client";

import { motion } from "framer-motion";
import { Building2, ArrowRight, Check, Globe, Lock, Users, GitBranch } from "lucide-react";

export default function EnterpriseSection() {
  const features = [
    'Unlimited databases and storage',
    'White-label and custom branding',
    'On-premise deployment options',
    'Dedicated support team',
    'Custom SLA with 99.99% uptime',
    'Advanced security and compliance',
  ];

  const enterpriseFeatures = [
    { icon: Globe, title: 'Global Infrastructure', desc: '50+ edge locations worldwide' },
    { icon: Lock, title: 'SOC 2 Compliant', desc: 'Bank-level security standards' },
    { icon: Users, title: 'Team Management', desc: 'Role-based access control' },
    { icon: GitBranch, title: 'API Access', desc: 'Full REST API and webhooks' },
  ];

  return (
    <section id="enterprise" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 blur-[150px] -z-10" />
      <div className="container px-6 mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full mb-6">
              <Building2 className="h-4 w-4 text-purple-400" />
              <span className="text-xs font-black uppercase tracking-widest text-purple-400">
                Enterprise Grade
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Built for Scale</h2>
            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              CloudBD Enterprise gives you everything you need to manage databases at scale with advanced features, dedicated support, and custom SLAs.
            </p>
            <ul className="space-y-4 mb-8">
              {features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <Check className="h-4 w-4 text-emerald-400" />
                  </div>
                  <span className="text-slate-300">{feature}</span>
                </li>
              ))}
            </ul>
            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold transition-all shadow-lg shadow-blue-600/20 inline-flex items-center gap-2">
              Contact Sales <ArrowRight className="h-5 w-5" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8"
          >
            <div className="space-y-6">
              {enterpriseFeatures.map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 bg-white/[0.02] border border-white/5 rounded-xl hover:border-blue-500/20 transition-all">
                  <div className="p-3 bg-blue-500/10 rounded-xl flex-shrink-0">
                    <item.icon className="h-6 w-6 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
