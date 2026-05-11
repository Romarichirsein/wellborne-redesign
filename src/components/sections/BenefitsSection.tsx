import { Target, Gauge, Shield, Coins, Check, Lock, Palette } from "lucide-react";

const progressBars = [
  { icon: Target, label: "Accuracy", value: 60 },
  { icon: Gauge, label: "Latency", value: 100 },
  { icon: Shield, label: "Safety", value: 40 },
  { icon: Coins, label: "Cost", value: 80 },
];

export default function BenefitsSection() {
  return (
    <section className="relative py-24 lg:py-32" id="benefits">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-4">
            Benefits
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gradient-2">Why Choose Us</h2>
        </div>

        {/* Top row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          {/* Outcome over Output */}
          <div className="lg:col-span-7 rounded-2xl border border-white/5 bg-white/[0.02] p-8" id="benefit-outcome">
            <div className="space-y-4 mb-8">
              {progressBars.map((bar) => (
                <div key={bar.label} className="flex items-center gap-4">
                  <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary-600 to-primary-500 transition-all duration-1000"
                      style={{ width: `${bar.value}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-2 min-w-[120px] text-sm font-semibold text-neutral-300">
                    <bar.icon size={16} className="text-neutral-500" />
                    {bar.label}
                  </div>
                </div>
              ))}
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Outcome over Output</h3>
            <p className="text-sm text-neutral-400">
              We measure what matters — accuracy, latency, safety, and cost — so every sprint ships business value, not just features.
            </p>
          </div>

          {/* Eval-First */}
          <div className="lg:col-span-5 rounded-2xl border border-white/5 bg-white/[0.02] p-8" id="benefit-eval">
            <div className="flex items-center gap-6 mb-8">
              <img src="/assets/images/item/benefits-1.svg" alt="Eval" className="h-24 w-auto" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Eval-First Reliability</h3>
            <p className="text-sm text-neutral-400">
              From day one, we run offline/online evals, canary tests, and tracing. You see how models perform — and why.
            </p>
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Secure by Design */}
          <div className="lg:col-span-5 rounded-2xl border border-white/5 bg-white/[0.02] p-8" id="benefit-secure">
            <div className="flex justify-center mb-8">
              <img src="/assets/images/item/benefits-2.svg" alt="Secure" className="h-24 w-auto" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Secure by Design</h3>
            <p className="text-sm text-neutral-400">
              PII handling, SSO/SAML, RBAC, encryption, and audit trails — built in, not bolted on. Enterprise-ready from the start.
            </p>
          </div>

          {/* Design-Led AI */}
          <div className="lg:col-span-7 rounded-2xl border border-white/5 bg-white/[0.02] p-8" id="benefit-design">
            <div className="flex justify-center mb-8">
              <img src="/assets/images/item/benefits-3.png" alt="Design" className="h-24 w-auto" />
            </div>
            <div className="flex items-start gap-3">
              <Palette size={20} className="text-primary-500 mt-0.5" />
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Design-Led AI Experiences</h3>
                <p className="text-sm text-neutral-400">
                  We craft prompts, interfaces, and guardrails that feel intuitive — so adoption rises and support tickets fall.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
