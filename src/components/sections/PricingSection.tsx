"use client";
import { useState } from "react";
import { Users, Building, Check } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    icon: Users,
    name: "Starter Plan",
    audience: "For startups",
    monthlyPrice: "$1,000",
    yearlyPrice: "$9,900",
    description: "Prove value in two weeks with a clickable UX, tech spike, and a clear go/no-go roadmap.",
    features: ["Discovery workshop", "Opportunity brief", "Clickable UX", "1 data source & 1 integration"],
    dark: false,
  },
  {
    icon: Building,
    name: "Enterprise Plan",
    audience: "For organisations",
    monthlyPrice: "$1,700",
    yearlyPrice: "$19,900",
    description: "Compliance-ready delivery for complex orgs—multi-env releases, canaries, and change management.",
    features: ["Everything in Starter", "CI/CD, tracing, alerts, guardrails", "Full eval dashboard", "3 data source & 3 integration"],
    dark: true,
  },
];

export default function PricingSection() {
  const [annual, setAnnual] = useState(true);

  return (
    <section className="relative py-24 lg:py-32" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-4">
            Pricing Plans
          </div>
          <div className="flex flex-wrap items-end gap-4">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gradient-2 leading-tight">
              From pilot to enterprise <br />
              clear scope, transparent costs
            </h2>
            {/* Toggle */}
            <button
              onClick={() => setAnnual(!annual)}
              className="flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-1"
              id="pricing-toggle"
            >
              <span className={`text-sm font-medium ${!annual ? "text-white" : "text-neutral-500"}`}>Monthly</span>
              <div className={`w-10 h-5 rounded-full relative transition-colors ${annual ? "bg-primary-500" : "bg-neutral-700"}`}>
                <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${annual ? "left-5" : "left-0.5"}`} />
              </div>
              <span className={`text-sm font-medium ${annual ? "text-white" : "text-neutral-500"}`}>Annually</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="pricing-cards">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border p-8 lg:p-10 transition-all ${
                plan.dark
                  ? "border-primary-500/20 bg-gradient-to-br from-neutral-900 to-black"
                  : "border-white/5 bg-white/[0.02]"
              }`}
              id={`pricing-${plan.dark ? "enterprise" : "starter"}`}
            >
              {/* Top */}
              <div className="flex items-center gap-3 mb-8">
                <plan.icon size={20} className={plan.dark ? "text-primary-500" : "text-neutral-400"} />
                <span className="font-semibold text-white">{plan.name}</span>
                <div className="flex-1 h-px bg-white/5" />
                <span className="text-sm font-semibold text-neutral-500">{plan.audience}</span>
              </div>

              {/* Price */}
              <div className="flex items-end gap-3 mb-6">
                <span className="text-4xl lg:text-5xl font-bold text-white">
                  {annual ? plan.yearlyPrice : plan.monthlyPrice}
                </span>
                <span className="text-lg text-neutral-500 mb-1">/ {annual ? "year" : "month"}</span>
              </div>

              <Link
                href="#contact"
                className={`block text-center py-3.5 rounded-full font-medium transition-all mb-8 ${
                  plan.dark
                    ? "bg-primary-600 hover:bg-primary-500 text-white hover:scale-[1.02]"
                    : "border border-white/10 hover:border-primary-500/30 text-white hover:bg-white/5"
                }`}
              >
                Get Started
              </Link>

              <div className="h-px bg-white/5 mb-8" />

              {/* Features */}
              <div className="mb-3">
                <h4 className="font-semibold text-white text-sm mb-1">What&apos;s included</h4>
                <p className="text-sm text-neutral-400 mb-4">{plan.description}</p>
              </div>
              <ul className="space-y-3">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-3 text-sm">
                    <Check size={16} className="text-primary-500 flex-shrink-0" />
                    <span className="text-neutral-300">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
