"use client";

import { motion } from "framer-motion";
import { SignUpButton } from "@clerk/nextjs";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-32 md:py-60 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-indigo-600/10 blur-[150px] -z-10" />
      <div className="container px-6 mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full mb-8">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span className="text-xs font-black uppercase tracking-widest text-emerald-400">
              Free Forever Plan • No Credit Card Required
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold mb-10 tracking-tight leading-tight">
            Start Managing Your<br /> Databases Today
          </h2>
          <p className="text-slate-400 text-xl md:text-2xl mb-14 max-w-2xl mx-auto font-light leading-relaxed">
            Join thousands of developers who trust CloudBD for production database management. 
            Get started in seconds with our free plan.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <SignUpButton mode="modal">
              <button className="px-12 py-6 bg-white text-black rounded-3xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-white/10 inline-flex items-center gap-3">
                Start Free <ArrowRight className="h-6 w-6" />
              </button>
            </SignUpButton>
            <Link href="/plans">
              <button className="px-12 py-6 bg-white/10 border border-white/10 hover:bg-white/20 rounded-3xl font-bold text-xl transition-all backdrop-blur-lg">
                View Pricing
              </button>
            </Link>
          </div>
          <p className="text-sm text-slate-600 mt-8">
            Start with 3 databases, 5GB storage, and 10K queries per month—completely free
          </p>
        </motion.div>
      </div>
    </section>
  );
}
