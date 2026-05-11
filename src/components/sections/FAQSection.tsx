"use client";
import { useState } from "react";

const faqs = [
  {
    question: "What's the typical timeline from idea to v1?",
    answer: "Typically 2–6 weeks depending on scope and complexity. We move from kickoff workshop to rapid prototyping and iteration, focusing on delivering a usable V1 quickly.",
  },
  {
    question: "What do we need to start?",
    answer: "A clear problem statement, success metrics, access to sample data, and a stakeholder who can make decisions. We'll run a kickoff workshop to align scope.",
  },
  {
    question: "Which models/stack do you use?",
    answer: "We use OpenAI models, open-source LLMs, and modern stacks like Python (FastAPI), Node.js, React, and vector databases. The stack is chosen based on performance, scalability, and cost.",
  },
  {
    question: "Are model/API costs included in pricing?",
    answer: "Development costs are included in project pricing, while model/API usage is typically billed separately based on usage. We provide estimates and optimize to keep costs low.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative py-24 lg:py-32" id="faq">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-4">
            FAQs
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gradient-2">
            Frequently Asked <br /> Questions
          </h2>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-4" id="faq-accordion">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                openIndex === i ? "border-primary-500/20 bg-primary-500/5" : "border-white/5 bg-white/[0.02]"
              }`}
              id={`faq-item-${i}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="text-base font-semibold text-white pr-4">{faq.question}</span>
                <span
                  className={`w-6 h-6 rounded-full border border-white/10 flex items-center justify-center flex-shrink-0 transition-transform ${
                    openIndex === i ? "rotate-45 border-primary-500/30" : ""
                  }`}
                >
                  <span className="text-neutral-400 text-sm">+</span>
                </span>
              </button>
              <div
                className={`transition-all duration-500 ease-in-out ${
                  openIndex === i ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-6">
                  <p className="text-sm text-neutral-400 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
