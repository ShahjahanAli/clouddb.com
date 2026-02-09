"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Zap,
  Rocket,
  Building2,
  Star,
  Crown,
  Sparkles,
  ArrowRight,
  Info,
  Shield,
  Database,
  Users,
  TrendingUp,
  Infinity,
  Clock,
  Lock,
  Globe,
  HeadphonesIcon,
  Award,
  CircleDot,
} from "lucide-react";

interface PlanFeature {
  name: string;
  included: boolean;
  value?: string;
}

interface PricingTier {
  id: string;
  name: string;
  description: string;
  price: number;
  billingPeriod: string;
  icon: any;
  color: string;
  gradient: string;
  popular?: boolean;
  features: PlanFeature[];
  cta: string;
  limits: {
    databases: string;
    storage: string;
    queries: string;
    users: string;
  };
}

export default function PlansPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [currentPlan, setCurrentPlan] = useState("free");

  const plans: PricingTier[] = [
    {
      id: "free",
      name: "Free",
      description: "Perfect for getting started and small projects",
      price: 0,
      billingPeriod: "forever",
      icon: Sparkles,
      color: "text-slate-400",
      gradient: "from-slate-600/20 to-slate-800/20",
      features: [
        { name: "Up to 3 databases", included: true },
        { name: "5GB total storage", included: true },
        { name: "10K queries per month", included: true },
        { name: "Basic health monitoring", included: true },
        { name: "Community support", included: true },
        { name: "SSL encryption", included: true },
        { name: "Advanced analytics", included: false },
        { name: "Priority support", included: false },
        { name: "Custom domains", included: false },
        { name: "Team collaboration", included: false },
      ],
      cta: "Current Plan",
      limits: {
        databases: "3",
        storage: "5GB",
        queries: "10K/mo",
        users: "1",
      },
    },
    {
      id: "pro",
      name: "Pro",
      description: "For professionals and growing teams",
      price: billingCycle === "monthly" ? 29 : 24,
      billingPeriod: billingCycle === "monthly" ? "per month" : "per month, billed yearly",
      icon: Zap,
      color: "text-blue-400",
      gradient: "from-blue-600/20 to-indigo-600/20",
      popular: true,
      features: [
        { name: "Up to 25 databases", included: true },
        { name: "50GB total storage", included: true },
        { name: "1M queries per month", included: true },
        { name: "Advanced analytics", included: true },
        { name: "Real-time monitoring", included: true },
        { name: "Priority email support", included: true },
        { name: "Custom backup schedules", included: true },
        { name: "API access", included: true },
        { name: "Team collaboration (5 users)", included: true },
        { name: "Dedicated support", included: false },
      ],
      cta: "Upgrade to Pro",
      limits: {
        databases: "25",
        storage: "50GB",
        queries: "1M/mo",
        users: "5",
      },
    },
    {
      id: "advance",
      name: "Advance",
      description: "For scaling businesses with advanced needs",
      price: billingCycle === "monthly" ? 99 : 82,
      billingPeriod: billingCycle === "monthly" ? "per month" : "per month, billed yearly",
      icon: Rocket,
      color: "text-purple-400",
      gradient: "from-purple-600/20 to-pink-600/20",
      features: [
        { name: "Up to 100 databases", included: true },
        { name: "200GB total storage", included: true },
        { name: "10M queries per month", included: true },
        { name: "Advanced security features", included: true },
        { name: "Custom integrations", included: true },
        { name: "24/7 priority support", included: true },
        { name: "Advanced backup & recovery", included: true },
        { name: "Team collaboration (20 users)", included: true },
        { name: "Custom domains", included: true },
        { name: "SLA guarantee (99.9%)", included: true },
      ],
      cta: "Upgrade to Advance",
      limits: {
        databases: "100",
        storage: "200GB",
        queries: "10M/mo",
        users: "20",
      },
    },
    {
      id: "enterprise",
      name: "Enterprise",
      description: "Custom solutions for large organizations",
      price: 0,
      billingPeriod: "custom pricing",
      icon: Building2,
      color: "text-amber-400",
      gradient: "from-amber-600/20 to-orange-600/20",
      features: [
        { name: "Unlimited databases", included: true },
        { name: "Unlimited storage", included: true },
        { name: "Unlimited queries", included: true },
        { name: "Dedicated infrastructure", included: true },
        { name: "White-label solution", included: true },
        { name: "24/7 dedicated support", included: true },
        { name: "Custom SLA", included: true },
        { name: "Unlimited team members", included: true },
        { name: "On-premise deployment", included: true },
        { name: "Custom development", included: true },
      ],
      cta: "Contact Sales",
      limits: {
        databases: "∞",
        storage: "∞",
        queries: "∞",
        users: "∞",
      },
    },
  ];

  const features = [
    {
      icon: Database,
      title: "Multiple Databases",
      description: "Connect MongoDB, PostgreSQL, MySQL, and more from a single dashboard",
    },
    {
      icon: TrendingUp,
      title: "Real-time Analytics",
      description: "Monitor performance, queries, and health metrics in real-time",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level encryption, SSL/TLS, and advanced security monitoring",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Work together with role-based access control and permissions",
    },
    {
      icon: Globe,
      title: "Global CDN",
      description: "Lightning-fast connections with edge locations worldwide",
    },
    {
      icon: Award,
      title: "99.9% Uptime",
      description: "Industry-leading reliability with automatic failover",
    },
  ];

  return (
    <div className="min-h-screen bg-[#020617] p-8 md:p-12 text-white">
      {/* Header */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6"
        >
          <Star className="h-4 w-4 text-blue-400" />
          <span className="text-xs font-black uppercase tracking-widest text-blue-400">
            Flexible Pricing
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-6xl font-black tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-slate-600"
        >
          Choose Your Growth Plan
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-slate-400 font-medium max-w-2xl mx-auto"
        >
          Scale your database infrastructure with confidence. Start free, upgrade when you need more power.
        </motion.p>

        {/* Billing Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-center gap-4 mt-8"
        >
          <span
            className={`font-bold text-sm ${
              billingCycle === "monthly" ? "text-white" : "text-slate-500"
            }`}
          >
            Monthly
          </span>
          <button
            onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
            className={`relative w-16 h-8 rounded-full transition-all ${
              billingCycle === "yearly" ? "bg-blue-600" : "bg-slate-600"
            }`}
          >
            <motion.div
              className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg"
              animate={{ left: billingCycle === "yearly" ? "36px" : "4px" }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
          <div className="flex items-center gap-2">
            <span
              className={`font-bold text-sm ${
                billingCycle === "yearly" ? "text-white" : "text-slate-500"
              }`}
            >
              Yearly
            </span>
            <span className="px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-xs font-black text-emerald-400">
              Save 20%
            </span>
          </div>
        </motion.div>
      </div>

      {/* Pricing Cards */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-20 max-w-7xl mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
            className={`relative glass-card p-8 ${
              plan.popular ? "border-2 border-blue-500 shadow-2xl shadow-blue-500/20" : ""
            } hover:border-blue-500/50 transition-all group`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-blue-600 rounded-full text-xs font-black uppercase tracking-widest shadow-xl shadow-blue-600/50">
                Most Popular
              </div>
            )}

            <div className="flex items-center justify-between mb-6">
              <div className={`p-3 rounded-2xl bg-gradient-to-br ${plan.gradient}`}>
                <plan.icon className={`h-6 w-6 ${plan.color}`} />
              </div>
              {currentPlan === plan.id && (
                <div className="flex items-center gap-1 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                  <Check className="h-3 w-3 text-emerald-400" />
                  <span className="text-xs font-bold text-emerald-400">Active</span>
                </div>
              )}
            </div>

            <h3 className="text-2xl font-black tracking-tight mb-2">{plan.name}</h3>
            <p className="text-sm text-slate-500 mb-6 leading-relaxed">{plan.description}</p>

            <div className="mb-6">
              {plan.id !== "enterprise" ? (
                <>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-5xl font-black tracking-tighter">${plan.price}</span>
                    <span className="text-slate-500 font-bold text-sm">/mo</span>
                  </div>
                  <p className="text-xs text-slate-600 font-medium">{plan.billingPeriod}</p>
                </>
              ) : (
                <div className="mb-8">
                  <span className="text-3xl font-black tracking-tight">Custom</span>
                  <p className="text-xs text-slate-600 font-medium mt-1">{plan.billingPeriod}</p>
                </div>
              )}
            </div>

            {/* Limits */}
            <div className="grid grid-cols-2 gap-3 mb-6 p-4 bg-white/[0.02] border border-white/5 rounded-xl">
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">
                  Databases
                </p>
                <p className="text-lg font-black">{plan.limits.databases}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">
                  Storage
                </p>
                <p className="text-lg font-black">{plan.limits.storage}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">
                  Queries
                </p>
                <p className="text-lg font-black">{plan.limits.queries}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">
                  Users
                </p>
                <p className="text-lg font-black">{plan.limits.users}</p>
              </div>
            </div>

            <button
              disabled={currentPlan === plan.id}
              className={`w-full py-3 rounded-xl font-bold text-sm transition-all mb-6 ${
                plan.popular
                  ? "bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/20 text-white"
                  : plan.id === "enterprise"
                  ? "bg-amber-600 hover:bg-amber-500 shadow-lg shadow-amber-600/20 text-white"
                  : currentPlan === plan.id
                  ? "bg-white/5 text-slate-500 cursor-not-allowed"
                  : "bg-white/10 hover:bg-white/20 text-white"
              } active:scale-95 disabled:scale-100`}
            >
              {currentPlan === plan.id ? "Current Plan" : plan.cta}
            </button>

            {/* Features */}
            <div className="space-y-3 pt-6 border-t border-white/5">
              <p className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4">
                What's Included
              </p>
              {plan.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div
                    className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
                      feature.included
                        ? "bg-emerald-500/10 border border-emerald-500/20"
                        : "bg-slate-500/10 border border-slate-500/20"
                    }`}
                  >
                    {feature.included ? (
                      <Check className="h-3 w-3 text-emerald-400" />
                    ) : (
                      <span className="text-slate-600 text-xs">-</span>
                    )}
                  </div>
                  <span
                    className={`text-sm ${
                      feature.included ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    {feature.name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">
            Why CloudBD?
          </h2>
          <p className="text-lg text-slate-400">
            Enterprise-grade features for teams of all sizes
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="glass-card p-8 hover:border-blue-500/30 transition-all group"
            >
              <div className="p-4 bg-blue-500/10 rounded-2xl inline-block mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="h-8 w-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-black tracking-tight mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {[
            {
              q: "Can I change my plan at any time?",
              a: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any charges.",
            },
            {
              q: "What payment methods do you accept?",
              a: "We accept all major credit cards, PayPal, and wire transfers for Enterprise plans.",
            },
            {
              q: "Is there a free trial for paid plans?",
              a: "Yes! All paid plans come with a 14-day free trial. No credit card required.",
            },
            {
              q: "What happens when I exceed my plan limits?",
              a: "We'll notify you when you're approaching your limits. You can upgrade anytime or we'll temporarily throttle requests without data loss.",
            },
          ].map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
              className="glass-card p-6"
            >
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-500/10 rounded-lg flex-shrink-0">
                  <Info className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">{faq.q}</h4>
                  <p className="text-sm text-slate-400 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-20 p-12 rounded-[2rem] bg-gradient-to-br from-blue-600/20 to-indigo-600/20 border border-blue-500/20 text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <Crown className="h-16 w-16 text-blue-400 mx-auto mb-6" />
          <h2 className="text-4xl font-black tracking-tighter mb-4">
            Need a custom solution?
          </h2>
          <p className="text-lg text-slate-400 mb-8">
            Contact our sales team for Enterprise pricing and custom features tailored to your organization.
          </p>
          <div className="flex items-center justify-center gap-4">
            <button className="px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold text-white shadow-xl shadow-blue-600/20 transition-all active:scale-95">
              Contact Sales
            </button>
            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-2xl font-bold text-white transition-all active:scale-95">
              Schedule Demo
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
