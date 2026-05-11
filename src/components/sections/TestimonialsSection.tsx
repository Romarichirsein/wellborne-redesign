"use client";
import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    text: "We shipped our first copilot in 7 weeks and cut support tickets by 31%. The eval dashboards made every decision obvious.",
    name: "Elena Ruiz",
    role: "Cantos SaaS's VP Product",
    rating: 5,
  },
  {
    text: "SSO/SAML and RBAC landed smoothly. Latency stayed <300 ms on p95—huge win for our agents.",
    name: "Marcus Tan",
    role: "VectorPay's CTO",
    rating: 0,
  },
  {
    text: "The best partner for agentic work. Multi-step planning, tool use, and audit trails—done right the first time.",
    name: "David Kim",
    role: "Northway's Ecommerce Director",
    rating: 0,
  },
];

const stats = [
  { label: "OUR GROWTH", value: "230", suffix: "K" },
  { label: "UPTIME FOR KEY FLOWS", value: "95", suffix: "%" },
  { label: "ON TIME DELIVERY", value: "99", suffix: "%" },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [currentStat, setCurrentStat] = useState(0);

  const nextTestimonial = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="relative py-24 lg:py-32" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Row */}
        <div className="mb-20">
          <div className="border-t border-white/5 pt-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary-500/20 bg-primary-500/5 text-xs font-semibold text-primary-500 uppercase tracking-wider mb-4">
                  Statistic
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight">
                  Human-centered <br /> AI, built for <br /> production
                </h2>
              </div>
              <div>
                <p className="text-neutral-400 mb-8">
                  We shipped our first copilot in 7 weeks and cut support tickets by 31%. The eval dashboards made every decision obvious.
                </p>
                {/* Stats slider */}
                <div className="flex items-end gap-8">
                  {stats.map((stat, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentStat(i)}
                      className={`text-left transition-all ${currentStat === i ? "opacity-100" : "opacity-30 hover:opacity-60"}`}
                      id={`stat-${i}`}
                    >
                      <div className="text-xs font-semibold text-neutral-400 mb-2 uppercase tracking-wider">{stat.label}</div>
                      <div className="flex items-end gap-1">
                        <span className="text-4xl lg:text-5xl font-semibold text-white">{stat.value}</span>
                        <span className="text-xl font-semibold text-primary-500 mb-1">{stat.suffix}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary-500/20 bg-primary-500/5 text-xs font-semibold text-primary-500 uppercase tracking-wider mb-4">
              Testimonials
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-8">
              What Our <br /> Clients Says
            </h2>

            {/* Testimonial Card */}
            <div className="relative">
              <div className="min-h-[200px]">
                {testimonials[current].rating > 0 ? (
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonials[current].rating)].map((_, i) => (
                      <Star key={i} size={16} className="text-primary-500 fill-primary-500" />
                    ))}
                  </div>
                ) : (
                  <Quote size={24} className="text-primary-500 mb-4" />
                )}
                <p className="text-lg text-white font-medium mb-6 leading-relaxed">
                  {testimonials[current].text}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-px h-4 bg-neutral-600" />
                  <span className="text-sm font-semibold text-neutral-400">{testimonials[current].name}</span>
                  <div className="w-3 h-px bg-neutral-600" />
                  <span className="text-sm text-neutral-500">{testimonials[current].role}</span>
                </div>
              </div>

              {/* Nav buttons */}
              <div className="flex items-center gap-3 mt-8">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 rounded-full border border-white/10 hover:border-primary-500/30 flex items-center justify-center transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={16} className="text-neutral-400" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 rounded-full border border-white/10 hover:border-primary-500/30 flex items-center justify-center transition-colors"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={16} className="text-neutral-400" />
                </button>
                {/* Dots */}
                <div className="flex gap-2 ml-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrent(i)}
                      className={`w-2 h-2 rounded-full transition-all ${current === i ? "bg-primary-500 w-6" : "bg-neutral-600"}`}
                      aria-label={`Go to testimonial ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right - Image panel */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="w-full h-[500px] rounded-2xl relative overflow-hidden border border-white/5 shadow-2xl">
              <img 
                src={`/assets/images/section/tes-${current + 1}.jpg`} 
                alt="Client testimonial" 
                className="w-full h-full object-cover transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-sm font-semibold text-white mb-1">{testimonials[current].name}</p>
                <p className="text-xs text-neutral-400">{testimonials[current].role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
