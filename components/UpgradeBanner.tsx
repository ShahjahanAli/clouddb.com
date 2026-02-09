"use client";

import { motion } from "framer-motion";
import { Crown, X, ArrowRight, Zap, Shield, TrendingUp } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { usePlan, formatPlanName, getPlanColor } from "@/lib/plan-context";

interface UpgradeBannerProps {
  feature?: string;
  message?: string;
  dismissible?: boolean;
}

export function UpgradeBanner({ 
  feature, 
  message, 
  dismissible = true 
}: UpgradeBannerProps) {
  const [isVisible, setIsVisible] = useState(true);
  const router = useRouter();
  const { currentPlan, getUpgradeMessage } = usePlan();

  if (!isVisible) return null;

  const defaultMessage = feature 
    ? `Upgrade to unlock ${feature}`
    : getUpgradeMessage(feature || "");

  const displayMessage = message || defaultMessage;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border border-blue-500/20 p-6 mb-6"
    >
      <div className="absolute top-0 right-0 p-6 opacity-5">
        <Crown className="h-32 w-32" />
      </div>
      
      <div className="relative z-10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-500/20 rounded-2xl">
            <Crown className="h-6 w-6 text-blue-400" />
          </div>
          <div>
            <h3 className="font-black text-lg tracking-tight mb-1">
              {displayMessage}
            </h3>
            <p className="text-sm text-slate-400">
              You're currently on the{" "}
              <span className={`font-bold ${getPlanColor(currentPlan)}`}>
                {formatPlanName(currentPlan)}
              </span>{" "}
              plan
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/plans")}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20 whitespace-nowrap"
          >
            View Plans
            <ArrowRight className="h-4 w-4" />
          </button>
          {dismissible && (
            <button
              onClick={() => setIsVisible(false)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="h-5 w-5 text-slate-400" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}

interface LimitReachedCardProps {
  type: "databases" | "storage" | "queries" | "users";
  current: number;
  limit: number;
  unit?: string;
}

export function LimitReachedCard({ type, current, limit, unit = "" }: LimitReachedCardProps) {
  const router = useRouter();
  const icons = {
    databases: Shield,
    storage: TrendingUp,
    queries: Zap,
    users: Crown,
  };

  const Icon = icons[type];
  const percentage = (current / limit) * 100;
  const isNearLimit = percentage >= 80;
  const isAtLimit = current >= limit;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`glass-card p-6 border-2 ${
        isAtLimit 
          ? 'border-red-500/50 bg-red-500/5' 
          : isNearLimit 
          ? 'border-amber-500/50 bg-amber-500/5'
          : 'border-blue-500/20'
      }`}
    >
      <div className="flex items-center gap-4 mb-4">
        <div className={`p-3 rounded-xl ${
          isAtLimit 
            ? 'bg-red-500/20' 
            : isNearLimit 
            ? 'bg-amber-500/20'
            : 'bg-blue-500/20'
        }`}>
          <Icon className={`h-6 w-6 ${
            isAtLimit 
              ? 'text-red-400' 
              : isNearLimit 
              ? 'text-amber-400'
              : 'text-blue-400'
          }`} />
        </div>
        <div className="flex-1">
          <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-1">
            {type}
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black">{current}{unit}</span>
            <span className="text-slate-500 font-bold">/ {limit}{unit}</span>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(percentage, 100)}%` }}
            className={`h-full rounded-full ${
              isAtLimit 
                ? 'bg-red-500' 
                : isNearLimit 
                ? 'bg-amber-500'
                : 'bg-blue-500'
            }`}
          />
        </div>
      </div>

      {isAtLimit ? (
        <div className="flex items-center justify-between p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
          <p className="text-sm font-bold text-red-400">Limit reached</p>
          <button
            onClick={() => router.push("/plans")}
            className="text-sm font-bold text-red-400 hover:text-red-300 transition-colors"
          >
            Upgrade →
          </button>
        </div>
      ) : isNearLimit ? (
        <div className="flex items-center justify-between p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
          <p className="text-sm font-bold text-amber-400">
            {Math.floor((limit - current))} {unit} remaining
          </p>
          <button
            onClick={() => router.push("/plans")}
            className="text-sm font-bold text-amber-400 hover:text-amber-300 transition-colors"
          >
            Upgrade →
          </button>
        </div>
      ) : (
        <p className="text-xs text-slate-500">
          {Math.floor(limit - current)}{unit} remaining
        </p>
      )}
    </motion.div>
  );
}
