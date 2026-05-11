import Link from "next/link";
import { ArrowDown, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20" id="hero">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/assets/images/section/hero-1.jpg" alt="Hero Background" className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
      </div>

      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-600/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-3xl pointer-events-none animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8 animate-fade-up">
          <Sparkles size={16} className="text-primary-500" />
          <span className="text-sm font-semibold text-neutral-300">AI-Driven Agency</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <span className="text-gradient-1">Your AI Sprint Team</span>
          <br />
          <span className="text-gradient-1">on Demand</span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-neutral-400 mb-10 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          From discovery to deployment, we plug into your stack to prototype,
          validate, and launch AI experiences your users actually love.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
          <Link href="#services" className="btn-primary text-base px-8 py-4" id="hero-explore-services">
            Explore Services
          </Link>
          <Link href="#pricing" className="btn-secondary text-base px-8 py-4" id="hero-view-pricing">
            View Pricing Plans
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <Link
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-neutral-500 hover:text-white transition-colors group"
      >
        <span className="text-xs font-semibold tracking-wider uppercase">Scroll for more</span>
        <ArrowDown size={16} className="animate-bounce" />
      </Link>
    </section>
  );
}
