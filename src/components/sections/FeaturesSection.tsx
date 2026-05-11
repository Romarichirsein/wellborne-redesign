import { Bot, ClipboardCheck, BookOpen, UserCheck, Shield, Plug } from "lucide-react";

const featuresLeft = [
  { icon: Bot, title: "Agent-Powered Workflows", text: "Turn repetitive tasks into autonomous flows—agents plan, execute, and report with guardrails, audit trails, and clear handoff to humans." },
  { icon: ClipboardCheck, title: "Eval-First Quality", text: "Measure accuracy, latency, safety, and cost from day one. Our evals and dashboards keep models reliable and budgets predictable." },
  { icon: BookOpen, title: "Private Knowledge RAG", text: "Make your docs, tickets, and wikis instantly useful with retrieval augmented generation—freshness, citations, and explainability built in." },
];

const featuresRight = [
  { icon: UserCheck, title: "Human-Centered AI UX", text: "Interfaces, prompts, and error states designed for trust and adoption—so the smart thing is also the obvious thing to do." },
  { icon: Shield, title: "Secure by Design", text: "PII handling, SSO/SAML, RBAC, secrets management, and compliance workflows—ship AI that's safe, auditable, and enterprise-ready." },
  { icon: Plug, title: "Seamless Integrations", text: "Plug into your stack (CRM, helpdesk, ERP, data warehouse) with webhooks and APIs to turn insights into action—fast." },
];

export default function FeaturesSection() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-4">
            Features
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gradient-2">All Features in One</h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="flex flex-col gap-8">
            {featuresLeft.map((f, i) => (
              <div key={i} className="group" id={`feature-left-${i}`}>
                <f.icon size={28} className="text-primary-500 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>

          {/* Center - Logo/Brand */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative">
              {/* Decorative circles */}
              <div className="absolute inset-0 w-48 h-48 mx-auto rounded-full border border-white/5 animate-pulse" />
              <div className="absolute inset-4 w-40 h-40 mx-auto rounded-full border border-primary-500/10" />
              <div className="w-48 h-48 rounded-full bg-gradient-to-br from-primary-500/10 to-transparent flex items-center justify-center">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-2xl shadow-primary-500/20">
                  <span className="text-3xl font-bold text-white">W</span>
                </div>
              </div>
              {/* Connecting lines */}
              <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-1/2 -left-16 w-16 h-px bg-gradient-to-r from-transparent to-primary-500/30" />
                <div className="absolute top-1/2 -right-16 w-16 h-px bg-gradient-to-l from-transparent to-primary-500/30" />
                <div className="absolute -top-8 left-1/2 w-px h-8 bg-gradient-to-b from-transparent to-primary-500/30" />
                <div className="absolute -bottom-8 left-1/2 w-px h-8 bg-gradient-to-t from-transparent to-primary-500/30" />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-8">
            {featuresRight.map((f, i) => (
              <div key={i} className="group" id={`feature-right-${i}`}>
                <f.icon size={28} className="text-primary-500 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
