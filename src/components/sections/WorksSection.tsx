import { ArrowUpRight } from "lucide-react";

const works = [
  {
    id: 1,
    title: "Support Copilot\nfor SaaS",
    description: "Draft replies and pulls account context; reduced first-response time by 38%.",
    image: "/assets/images/section/featured-works-1.jpg",
    deliverables: "AI strategy, AI UX flows,\nLLM agent, RAG",
    industry: "SaaS",
  },
  {
    id: 2,
    title: "Underwriting\nRisk Copilot",
    description: "Built a triage assistant to summarize claims; cut manual review time by 42%.",
    image: "/assets/images/section/featured-works-2.jpg",
    deliverables: "Use-case mapping, Prompt & UI patterns",
    industry: "Fintech",
  },
  {
    id: 3,
    title: "Clinical Note\nSummarizer",
    description: "Clinic-lobby assistant answering pre-visit questions; decreased front-desk calls by 28%.",
    image: "/assets/images/section/featured-works-3.jpg",
    deliverables: "PHI-safe RAG, HIPAA-aligned workflows",
    industry: "Healthcare",
  },
  {
    id: 4,
    title: "Catalog Intelligence\nEngine",
    description: "Launched a shopping copilot that understands attributes; raised add-to-cart by 12%.",
    image: "/assets/images/section/featured-works-4.jpg",
    deliverables: "Data cleaning & embeddings",
    industry: "Ecommerce/Retail",
  },
];

export default function WorksSection() {
  return (
    <section className="relative py-24 lg:py-32" id="works">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-4">
            Featured Works
          </div>
        </div>

        {/* Works Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" id="works-grid">
          {works.map((work, index) => (
            <div
              key={work.id}
              className="group rounded-2xl border border-white/5 bg-white/[0.02] overflow-hidden hover:border-primary-500/20 transition-all duration-500"
              id={`work-item-${work.id}`}
            >
              {/* Image with overlay */}
              <div className="relative h-64 lg:h-80 overflow-hidden">
                <img src={work.image} alt={work.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                {/* Dots indicator */}
                <div className="absolute bottom-4 left-4 flex gap-1.5">
                  {[...Array(4)].map((_, i) => (
                    <span
                      key={i}
                      className={`w-2 h-2 rounded-full ${i === index ? "bg-primary-500" : "bg-white/20"}`}
                    />
                  ))}
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full text-white font-semibold text-sm">
                    View Project <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 lg:p-8">
                <h3 className="text-xl lg:text-2xl font-semibold text-white mb-6 whitespace-pre-line">{work.title}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="text-neutral-500 uppercase text-xs font-semibold tracking-wider mb-1">Description</div>
                    <p className="font-semibold text-neutral-300">{work.description}</p>
                  </div>
                  <div>
                    <div className="text-neutral-500 uppercase text-xs font-semibold tracking-wider mb-1">Deliverables</div>
                    <p className="font-semibold text-neutral-300 whitespace-pre-line">{work.deliverables}</p>
                  </div>
                  <div>
                    <div className="text-neutral-500 uppercase text-xs font-semibold tracking-wider mb-1">Industry</div>
                    <p className="font-semibold text-neutral-300">{work.industry}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
