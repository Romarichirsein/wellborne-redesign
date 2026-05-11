"use client";
import { useState } from "react";

const services = [
  {
    id: 1,
    title: "AI Strategy\n& Mapping",
    description: "Identify high-ROI use cases and define a realistic, measurable AI roadmap.",
    tags: ["Stakeholder discovery", "Value model & KPI definition", "Data readiness assessment"],
  },
  {
    id: 2,
    title: "AI UX\n& Product Design",
    description: "Human-centered flows, prompts, and interfaces that build trust and adoption.",
    tags: ["Prototype flows", "Prompt UX patterns", "Usability testing with real users"],
  },
  {
    id: 3,
    title: "LLM / Agent\nDevelopment",
    description: "Domain-specific copilots and agents that plan, execute, and report.",
    tags: ["Multi-step planning", "Function calling & toolchains", "Guardrails and audit trails"],
  },
  {
    id: 4,
    title: "Data Engineering\n& Pipelines",
    description: "Reliable data flows from ingestion to features, built for scale and cost control.",
    tags: ["Data cleaning & chunking", "Hybrid search", "Freshness, citations, and re-ranking"],
  },
];

export default function ServicesSection() {
  const [activeService, setActiveService] = useState(0);

  return (
    <section className="relative py-24 lg:py-32 bg-white/[0.02] rounded-t-[3rem]" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Heading */}
          <div>
            <div className="sticky top-32">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-neutral-700 bg-white/5 text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-4">
                Services
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight mb-6">
                <span className="text-gradient-2">End-to-End</span>
                <br />
                <span className="text-gradient-2">AI Services</span>
              </h2>
              <p className="text-neutral-400 max-w-md">
                We turn ambiguous AI ideas into production features your users trust—combining strategy, design, engineering, and rigorous evaluation.
              </p>
            </div>
          </div>

          {/* Right - Accordion */}
          <div className="flex flex-col gap-4" id="services-accordion">
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`rounded-2xl border transition-all duration-500 overflow-hidden cursor-pointer ${
                  activeService === index
                    ? "border-primary-500/30 bg-primary-500/5"
                    : "border-white/5 bg-white/[0.02] hover:border-white/10"
                }`}
                onClick={() => setActiveService(index)}
                id={`service-item-${service.id}`}
              >
                {/* Title */}
                <div className="p-6 flex items-center justify-between">
                  <h3 className="text-lg lg:text-xl font-semibold text-white whitespace-pre-line">{service.title}</h3>
                  <span className="text-sm text-neutral-500 font-mono">({String(service.id).padStart(2, "0")})</span>
                </div>

                {/* Content */}
                <div
                  className={`transition-all duration-500 ease-in-out ${
                    activeService === index ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-6 pb-6">
                    <p className="text-sm text-neutral-400 mb-4">{service.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 text-xs font-semibold text-neutral-300 border border-white/10 rounded-full hover:border-primary-500/30 hover:text-white transition-colors cursor-pointer"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
