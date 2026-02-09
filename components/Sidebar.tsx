"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Database, User, PieChart, Settings, Cloud, Zap, ShieldCheck, HelpCircle, Activity, Crown } from "lucide-react";
import { cn } from "@/lib/utils";
import { UserButton, useUser } from "@clerk/nextjs";
import { motion } from "framer-motion";
import Image from "next/image";

const routes = [
  {
    label: "Overview",
    icon: LayoutDashboard,
    href: "/dashboard",
    color: "text-blue-500",
  },
  {
    label: "Databases",
    icon: Database,
    href: "/databases",
    color: "text-emerald-500",
  },
  {
    label: "Health Monitor",
    icon: Activity,
    href: "/health",
    color: "text-rose-500",
  },
  {
    label: "Intelligence",
    icon: PieChart,
    href: "/statistics",
    color: "text-amber-500",
  },
  {
    label: "Security",
    icon: ShieldCheck,
    href: "/security",
    color: "text-indigo-500",
  },
  {
    label: "Plans",
    icon: Crown,
    href: "/plans",
    color: "text-amber-500",
  },
  {
    label: "Settings",
    icon: Settings,
    href: "/settings",
    color: "text-slate-500",
  },
];

export const Sidebar = () => {
  const pathname = usePathname();
  const { user } = useUser();

  return (
    <div className="flex flex-col h-full bg-[#020617] border-r border-white/5 text-white">
      <div className="px-8 py-10 flex-1 flex flex-col">
        <Link href="/dashboard" className="flex items-center gap-4 mb-12 group">
          <Image
            src="/images/CloudDB_Logo_BGR.png"
            alt="CloudBD Logo"
            width={80}
            height={80} />
        </Link>

        <div className="space-y-1 mb-10">
          <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-4">Main Navigation</p>
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                "group flex items-center p-4 w-full justify-start font-bold text-sm cursor-pointer rounded-2xl transition-all duration-300 relative overflow-hidden",
                pathname === route.href
                  ? "bg-white/[0.03] text-white border border-white/5 shadow-2xl shadow-blue-500/5"
                  : "text-slate-500 hover:text-slate-200 hover:bg-white/[0.02]"
              )}
            >
              {pathname === route.href && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute left-0 w-1 h-6 bg-blue-500 rounded-r-full"
                />
              )}
              <route.icon className={cn("h-5 w-5 mr-3 transition-transform group-hover:scale-110",
                pathname === route.href ? route.color : "text-slate-500"
              )} />
              {route.label}
            </Link>
          ))}
        </div>

        <div className="mt-auto space-y-4">
          <div className="p-5 rounded-3xl bg-gradient-to-br from-blue-600/10 to-indigo-600/10 border border-blue-500/10 relative overflow-hidden group">
            <Zap className="h-10 w-10 text-blue-500/20 absolute -right-2 -bottom-2 group-hover:scale-125 transition-transform" />
            <p className="text-xs font-bold text-blue-400 mb-1 uppercase tracking-widest">Upgrade to Pro</p>
            <p className="text-[11px] text-slate-400 mb-4 leading-relaxed line-clamp-2">Get access to high-latency edge proxies and 50GB storage.</p>
            <button className="w-full py-2 bg-blue-600 hover:bg-blue-500 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-600/20 active:scale-95">
              Unlock Features
            </button>
          </div>

          <Link href="/help" className="flex items-center gap-3 px-4 text-slate-500 hover:text-white transition-colors">
            <HelpCircle className="h-4 w-4" />
            <span className="text-xs font-bold uppercase tracking-widest">System Docs</span>
          </Link>
        </div>
      </div>

      <div className="p-6">
        <div className="p-4 rounded-[1.5rem] bg-white/[0.02] border border-white/5 backdrop-blur-3xl hover:bg-white/[0.04] transition-colors group">
          <div className="flex items-center gap-3">
            <div className="relative">
              <UserButton afterSignOutUrl="/" />
              <div className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 border border-[#0f172a] rounded-full" />
            </div>
            <div className="flex flex-col min-w-0">
              <p className="text-xs font-bold truncate group-hover:text-blue-400 transition-colors">
                {user?.fullName || "Operator"}
              </p>
              <p className="text-[10px] text-slate-600 font-bold truncate uppercase tracking-tighter">
                Tier: Enterprise
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
