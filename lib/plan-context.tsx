"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";

export type PlanTier = "free" | "pro" | "advance" | "enterprise";

interface PlanLimits {
  databases: number;
  storage: number; // in GB
  queries: number; // per month
  users: number;
  analytics: boolean;
  realTimeMonitoring: boolean;
  prioritySupport: boolean;
  customBackups: boolean;
  apiAccess: boolean;
  teamCollaboration: boolean;
  customDomains: boolean;
  slaGuarantee: boolean;
  whiteLabel: boolean;
  onPremise: boolean;
}

interface PlanContext {
  currentPlan: PlanTier;
  limits: PlanLimits;
  usage: {
    databases: number;
    storage: number;
    queries: number;
    users: number;
  };
  setCurrentPlan: (plan: PlanTier) => void;
  canAddDatabase: () => boolean;
  canUseFeature: (feature: keyof PlanLimits) => boolean;
  getRemainingDatabases: () => number;
  getRemainingStorage: () => number;
  getRemainingQueries: () => number;
  getUpgradeMessage: (feature: string) => string;
}

const PlanContext = createContext<PlanContext | undefined>(undefined);

const planLimits: Record<PlanTier, PlanLimits> = {
  free: {
    databases: 3,
    storage: 5,
    queries: 10000,
    users: 1,
    analytics: false,
    realTimeMonitoring: false,
    prioritySupport: false,
    customBackups: false,
    apiAccess: false,
    teamCollaboration: false,
    customDomains: false,
    slaGuarantee: false,
    whiteLabel: false,
    onPremise: false,
  },
  pro: {
    databases: 25,
    storage: 50,
    queries: 1000000,
    users: 5,
    analytics: true,
    realTimeMonitoring: true,
    prioritySupport: true,
    customBackups: true,
    apiAccess: true,
    teamCollaboration: true,
    customDomains: false,
    slaGuarantee: false,
    whiteLabel: false,
    onPremise: false,
  },
  advance: {
    databases: 100,
    storage: 200,
    queries: 10000000,
    users: 20,
    analytics: true,
    realTimeMonitoring: true,
    prioritySupport: true,
    customBackups: true,
    apiAccess: true,
    teamCollaboration: true,
    customDomains: true,
    slaGuarantee: true,
    whiteLabel: false,
    onPremise: false,
  },
  enterprise: {
    databases: Infinity,
    storage: Infinity,
    queries: Infinity,
    users: Infinity,
    analytics: true,
    realTimeMonitoring: true,
    prioritySupport: true,
    customBackups: true,
    apiAccess: true,
    teamCollaboration: true,
    customDomains: true,
    slaGuarantee: true,
    whiteLabel: true,
    onPremise: true,
  },
};

export function PlanProvider({ children }: { children: React.ReactNode }) {
  const { user } = useUser();
  const [currentPlan, setCurrentPlan] = useState<PlanTier>("free");
  const [usage, setUsage] = useState({
    databases: 2,
    storage: 2.3,
    queries: 8500,
    users: 1,
  });

  // Load plan from user metadata or API
  useEffect(() => {
    if (user) {
      // In a real app, fetch this from your backend
      const userPlan = (user.publicMetadata?.plan as PlanTier) || "free";
      setCurrentPlan(userPlan);
    }
  }, [user]);

  // Load current usage from API
  useEffect(() => {
    // In a real app, fetch this from your backend
    // For now, using mock data
    const fetchUsage = async () => {
      // const response = await fetch('/api/usage');
      // const data = await response.json();
      // setUsage(data);
    };
    fetchUsage();
  }, []);

  const limits = planLimits[currentPlan];

  const canAddDatabase = () => {
    return usage.databases < limits.databases;
  };

  const canUseFeature = (feature: keyof PlanLimits): boolean => {
    const featureValue = limits[feature];
    return typeof featureValue === "boolean" ? featureValue : true;
  };

  const getRemainingDatabases = () => {
    return Math.max(0, limits.databases - usage.databases);
  };

  const getRemainingStorage = () => {
    return Math.max(0, limits.storage - usage.storage);
  };

  const getRemainingQueries = () => {
    return Math.max(0, limits.queries - usage.queries);
  };

  const getUpgradeMessage = (feature: string): string => {
    const upgradeMap: Record<PlanTier, string> = {
      free: "Upgrade to Pro to unlock this feature",
      pro: "Upgrade to Advance for more advanced features",
      advance: "Contact sales for Enterprise features",
      enterprise: "You have access to all features",
    };
    return upgradeMap[currentPlan];
  };

  return (
    <PlanContext.Provider
      value={{
        currentPlan,
        limits,
        usage,
        setCurrentPlan,
        canAddDatabase,
        canUseFeature,
        getRemainingDatabases,
        getRemainingStorage,
        getRemainingQueries,
        getUpgradeMessage,
      }}
    >
      {children}
    </PlanContext.Provider>
  );
}

export function usePlan() {
  const context = useContext(PlanContext);
  if (context === undefined) {
    throw new Error("usePlan must be used within a PlanProvider");
  }
  return context;
}

// Utility function to format plan names
export function formatPlanName(plan: PlanTier): string {
  const names: Record<PlanTier, string> = {
    free: "Free",
    pro: "Pro",
    advance: "Advance",
    enterprise: "Enterprise",
  };
  return names[plan];
}

// Utility function to get plan color
export function getPlanColor(plan: PlanTier): string {
  const colors: Record<PlanTier, string> = {
    free: "text-slate-400",
    pro: "text-blue-400",
    advance: "text-purple-400",
    enterprise: "text-amber-400",
  };
  return colors[plan];
}

// Utility function to get plan gradient
export function getPlanGradient(plan: PlanTier): string {
  const gradients: Record<PlanTier, string> = {
    free: "from-slate-600/20 to-slate-800/20",
    pro: "from-blue-600/20 to-indigo-600/20",
    advance: "from-purple-600/20 to-pink-600/20",
    enterprise: "from-amber-600/20 to-orange-600/20",
  };
  return gradients[plan];
}
