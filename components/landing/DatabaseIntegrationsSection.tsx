"use client";

import { Database } from "lucide-react";

export default function DatabaseIntegrationsSection() {
  const databases = ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'MariaDB', 'SQLite'];

  return (
    <section className="py-20 border-y border-white/5 bg-white/[0.01]">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-6">Works with Your Stack</p>
          <h3 className="text-2xl font-bold mb-4">Native Support for Popular Databases</h3>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-12 opacity-60">
          {databases.map((db) => (
            <div key={db} className="flex items-center gap-3">
              <Database className="h-6 w-6 text-blue-400" />
              <span className="text-xl font-bold">{db}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
