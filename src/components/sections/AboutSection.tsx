"use client";
import { Star, Quote, MapPin } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="relative py-24 lg:py-32" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-4">
            About Us
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gradient-2 leading-tight">
            Human-Centered AI, <br /> Built for Production
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column - Location Card */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-neutral-800/50 to-neutral-800/20 border border-white/5 p-8 lg:p-12 h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-neutral-300 mb-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-sm">Available for worldwide project</span>
                </div>
                <h3 className="text-xl lg:text-2xl font-semibold text-white mb-6">
                  Based in <span className="text-primary-500">Montréal, Canada</span>
                </h3>
                <a href="#contact" className="btn-primary inline-flex text-sm">
                  Start a Project
                </a>
              </div>
              {/* Globe visual */}
              <div className="absolute bottom-0 right-0 w-48 h-48 lg:w-64 lg:h-64 opacity-20 pointer-events-none">
                <img src="/assets/images/item/earth.png" alt="Globe" className="w-full h-full object-contain animate-spin-slow" />
              </div>
            </div>
          </div>

          {/* Right Column - Reviews & Quote */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Trustpilot Reviews */}
            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
              <div className="flex items-center justify-between flex-wrap gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 text-sm text-neutral-300 mb-2">
                    <Star size={16} className="text-emerald-500 fill-emerald-500" />
                    <span className="font-semibold">Trustpilot</span>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-6 h-6 bg-neutral-700 rounded flex items-center justify-center">
                        <Star size={12} className="text-white fill-white" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-4xl font-semibold text-neutral-200">
                  120<span className="text-primary-500">+</span>
                </div>
              </div>
              <p className="text-sm font-semibold text-neutral-300">
                Trusted by 120+ clients across 4 industries — shipping AI from idea to production in 8–10 weeks
              </p>
            </div>

            {/* Quote */}
            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 flex-1">
              <div className="flex gap-4">
                <div className="w-16 h-16 rounded-xl relative overflow-hidden flex-shrink-0">
                  <img src="/assets/images/section/quotes-1.jpg" alt="Ava Collins" className="w-full h-full object-cover" />
                </div>
                <div>
                  <Quote size={20} className="text-neutral-600 mb-2" />
                  <p className="text-base font-semibold text-neutral-200 mb-4">
                    Good AI feels obvious—because the hard work is hidden.
                  </p>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-semibold text-neutral-300">Ava Collins</span>
                    <span className="w-4 h-px bg-neutral-600" />
                    <span className="text-neutral-500">Design Lead</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
