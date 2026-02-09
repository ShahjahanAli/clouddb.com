"use client";

import { motion } from "framer-motion";

interface Stat {
  label: string;
  val: string;
}

export default function StatsSection() {
  const stats: Stat[] = [
    { label: "Databases Managed", val: "50k+" },
    { label: "Queries Per Day", val: "1.2B" },
    { label: "Avg Response Time", val: "<15ms" },
    { label: "Uptime SLA", val: "99.99%" },
  ];

  return (
    <section className="py-20 border-y border-white/5 bg-white/[0.01]">
      <div className="container px-6 mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {stats.map((s) => (
            <motion.div 
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl md:text-5xl font-bold mb-2 tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-400">
                {s.val}
              </div>
              <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
