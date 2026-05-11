import { Search, Zap, UserCheck } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Discover & Scope",
    text: "Align on problems, data reality, and success metrics. Opportunity brief, KPI model, phased roadmap, effort/cost ranges.",
    time: "3-7 DAYS",
    step: "01",
    total: "03",
  },
  {
    icon: Zap,
    title: "Prototype",
    text: "De-risk unknowns and validate value quickly. Clickable UX, tech spike repo, initial eval rubric, demo.",
    time: "1-2 WEEKS",
    step: "02",
    total: "03",
  },
  {
    icon: UserCheck,
    title: "Validate & Evals",
    text: "Prove accuracy, usability, safety, and cost. Eval dashboard, acceptance thresholds, decision to iterate/ship.",
    time: "1 WEEK",
    step: "03",
    total: "03",
  },
];

export default function ProcessSection() {
  return (
    <section className="relative py-24 lg:py-32" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left - Heading */}
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-4">
              Process
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
              <span className="text-gradient-2">From Idea</span>
              <br />
              <span className="text-gradient-2">to Production</span>
            </h2>
          </div>

          {/* Right - Process Cards */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6" id="process-cards">
              {steps.map((step, i) => (
                <div
                  key={i}
                  className="group rounded-2xl border border-white/5 bg-white/[0.02] p-6 hover:border-primary-500/20 hover:bg-primary-500/5 transition-all duration-500 flex flex-col"
                  id={`process-card-${step.step}`}
                >
                  <step.icon
                    size={28}
                    className="text-primary-500 mb-6 group-hover:scale-110 transition-transform"
                  />
                  <h4 className="text-lg font-semibold text-white mb-3">{step.title}</h4>
                  <p className="text-sm text-neutral-400 flex-1 mb-6">{step.text}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-white/5">
                    <span className="text-xs font-semibold text-primary-500">{step.time}</span>
                    <span className="text-sm">
                      <span className="text-neutral-500">{step.step}</span>
                      <span className="text-neutral-700">/{step.total}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
