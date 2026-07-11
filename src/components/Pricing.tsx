/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Check, Sparkles, ShieldCheck, Zap } from "lucide-react";

interface PricingProps {
  onSelectTier: (tierName: string, cycle: "monthly" | "yearly") => void;
  showToast: (message: string, type?: "success" | "info" | "error") => void;
}

export default function Pricing({ onSelectTier, showToast }: PricingProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly");

  const plans = [
    {
      name: "Starter",
      tagline: "Ideal for solo-founders & side-projects",
      priceMonthly: 2000,
      priceYearly: 1600,
      icon: <Zap className="w-5 h-5 text-indigo-500" />,
      features: [
        "Uncapped dynamic SVG logo creations",
        "Standard vector code copy & download",
        "Normal high-definition PNG and JPG exports",
        "Commercial branding use rights",
        "Local state favorites persistence"
      ],
      cta: "Start Crafting Free",
      popular: false
    },
    {
      name: "Pro Core",
      tagline: "Perfect for scaling startups & agencies",
      priceMonthly: 5000,
      priceYearly: 4000,
      icon: <Sparkles className="w-5 h-5 text-pink-500" />,
      features: [
        "Everything included in Starter",
        "Secure server-side Gemini AI analysis",
        "Aesthetic brand color meaning analysis",
        "Generates unlimited text design prompts",
        "Aesthetic luxury serif monogram crest frames",
        "Priority premium server rendering speeds",
        "Advanced typography fonts integrations"
      ],
      cta: "Go Pro Professional",
      popular: true
    },
    {
      name: "Enterprise",
      tagline: "Engineered for high-volume corporate teams",
      priceMonthly: 12000,
      priceYearly: 10000,
      icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />,
      features: [
        "Everything included in Pro Core",
        "Dedicated brand success advisor",
        "Custom SVG path nodes uploads",
        "Patent & Trademark legal assistance",
        "Multi-member collaborative team accounts",
        "API webhook exports integrations",
        "99.9% uptime SLA commitments"
      ],
      cta: "Contact Corporate Sales",
      popular: false
    }
  ];

  const handleSubscribe = (tier: string) => {
    onSelectTier(tier, billingCycle);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow w-full relative z-10">
      
      {/* Visual glowing backers */}
      <div className="absolute top-[30%] left-[10%] w-72 h-72 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[30%] right-[10%] w-80 h-80 bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
        <span className="text-xs font-bold font-mono tracking-widest text-blue-500 uppercase">
          SUBSCRIPTION MODELS
        </span>
        <h1 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-slate-900 dark:text-white">
          SaaS Pricing Plans
        </h1>
        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
          Unlock commercial brand generation with zero royalties. Choose a structure designed to scale alongside your startup or corporate agency.
        </p>

        {/* Billing cycle toggle */}
        <div className="pt-6 flex items-center justify-center">
          <div className="flex items-center space-x-3 border border-slate-200 dark:border-white/5 bg-white/50 dark:bg-black/40 backdrop-blur-sm p-1.5 rounded-2xl relative overflow-hidden">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all focus:outline-none cursor-pointer ${
                billingCycle === "monthly"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all focus:outline-none cursor-pointer relative ${
                billingCycle === "yearly"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              }`}
            >
              Yearly Billing
              <span className="absolute -top-3.5 -right-3.5 px-2 py-0.5 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 text-[8px] font-bold text-white uppercase tracking-widest leading-none scale-90 shadow-md">
                -20%
              </span>
            </button>
          </div>
        </div>

      </div>

      {/* Three tier grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
        {plans.map((plan) => {
          const activePrice = billingCycle === "yearly" ? plan.priceYearly : plan.priceMonthly;

          return (
            <div
              key={plan.name}
              className={`rounded-3xl border p-6 sm:p-8 flex flex-col justify-between transition-all relative overflow-hidden ${
                plan.popular
                  ? "border-blue-500 bg-white dark:bg-[#0A0A0B] shadow-2xl scale-[1.02] z-10"
                  : "border-slate-200 dark:border-white/5 bg-white/40 dark:bg-black/30 hover:bg-white dark:hover:bg-[#0A0A0B] hover:shadow-xl hover:border-white/10"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-[9px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                  MOST POPULAR Choice
                </div>
              )}

              <div className="space-y-6">
                
                {/* Plan Header */}
                <div className="space-y-2.5 text-left">
                  <div className="p-3 w-fit rounded-2xl bg-slate-100 dark:bg-white/5 text-slate-800 dark:text-slate-200">
                    {plan.icon}
                  </div>
                  <h3 className="text-xl font-black text-slate-950 dark:text-white">{plan.name} Plan</h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-medium">{plan.tagline}</p>
                </div>

                {/* Price Display */}
                <div className="text-left border-y border-slate-100 dark:border-white/5 py-4 flex items-baseline space-x-1.5">
                  <span className="text-3xl sm:text-4xl font-sans font-black text-slate-950 dark:text-white">
                    Rs. {activePrice.toLocaleString()}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-400 uppercase">
                    / seat / {billingCycle === "yearly" ? "mo billed annually" : "mo"}
                  </span>
                </div>

                {/* Features Checklist */}
                <ul className="space-y-3 text-left">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start space-x-2.5 text-xs text-slate-500 dark:text-slate-400">
                      <Check className="w-4 h-4 text-blue-500 shrink-0 mt-0.5 stroke-[3px]" />
                      <span className="font-medium leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>

              </div>

              {/* Action Subscribe Button */}
              <button
                onClick={() => handleSubscribe(plan.name)}
                className={`w-full py-4 rounded-xl text-xs font-bold transition-all cursor-pointer mt-8 hover:scale-[1.01] active:scale-[0.99] ${
                  plan.popular
                    ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/20"
                    : "bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-800 dark:text-white border border-slate-200 dark:border-white/10"
                }`}
              >
                {plan.cta}
              </button>

            </div>
          );
        })}
      </div>

    </section>
  );
}
