"use client";

import { motion } from "framer-motion";
import { SignUpButton } from "@clerk/nextjs";
import Link from "next/link";
import { Crown, Sparkles, Zap, Rocket, Building2, Check, ArrowRight } from "lucide-react";

interface PricingPlan {
  name: string;
  price: string;
  icon: any;
  color: string;
  features: string[];
  cta: string;
  popular: boolean;
}

export default function PricingSection() {
  const plans: PricingPlan[] = [
    { 
      name: 'Free', 
      price: '0', 
      icon: Sparkles,
      color: 'slate',
      features: ['3 databases', '5GB storage', '10K queries/mo', 'Basic monitoring'],
      cta: 'Start Free',
      popular: false
    },
    { 
      name: 'Pro', 
      price: '29', 
      icon: Zap,
      color: 'blue',
      features: ['25 databases', '50GB storage', '1M queries/mo', 'Advanced analytics', 'Priority support'],
      cta: 'Start Pro Trial',
      popular: true
    },
    { 
      name: 'Advance', 
      price: '99', 
      icon: Rocket,
      color: 'purple',
      features: ['100 databases', '200GB storage', '10M queries/mo', 'Custom domains', 'SLA guarantee'],
      cta: 'Start Advance',
      popular: false
    },
    { 
      name: 'Enterprise', 
      price: 'Custom', 
      icon: Building2,
      color: 'amber',
      features: ['Unlimited databases', 'Unlimited storage', 'White-label', 'Dedicated support', 'On-premise'],
      cta: 'Contact Sales',
      popular: false
    },
  ];

  return (
    <section id="pricing" className="py-32 relative">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full mb-6"
          >
            <Crown className="h-4 w-4 text-amber-400" />
            <span className="text-xs font-black uppercase tracking-widest text-amber-400">
              Flexible Pricing
            </span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Plans That Scale With You</h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-light">
            Start free, upgrade anytime. No credit card required to get started.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-4 max-w-7xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass-card p-8 relative ${plan.popular ? 'border-2 border-blue-500 shadow-2xl shadow-blue-500/20' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-blue-600 rounded-full text-xs font-black uppercase tracking-widest">
                  Popular
                </div>
              )}
              <plan.icon className={`h-8 w-8 text-${plan.color}-400 mb-4`} />
              <h3 className="text-2xl font-black mb-2">{plan.name}</h3>
              <div className="mb-6">
                {plan.price === 'Custom' ? (
                  <span className="text-3xl font-black">Custom</span>
                ) : (
                  <>
                    <span className="text-4xl font-black">${plan.price}</span>
                    <span className="text-slate-500 font-bold">/mo</span>
                  </>
                )}
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                    <span className="text-slate-300">{feature}</span>
                  </li>
                ))}
              </ul>
              <SignUpButton mode="modal">
                <button className={`w-full py-3 rounded-xl font-bold transition-all ${
                  plan.popular 
                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20' 
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}>
                  {plan.cta}
                </button>
              </SignUpButton>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link href="/plans" className="text-blue-400 hover:text-blue-300 font-bold text-sm inline-flex items-center gap-2">
            View detailed pricing comparison <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
