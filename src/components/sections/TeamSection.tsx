"use client";
import Link from "next/link";

// Custom SVG Icons for brands missing in lucide-react
const GithubIcon = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const teamMembers = [
  {
    name: "Ava Collins",
    role: "Design Lead",
    image: "/assets/images/team/team-1.jpg",
    featured: true,
  },
  { name: "Noah Reed", role: "ML/Agent Lead", image: "/assets/images/team/team-2.jpg" },
  { name: "Lucas Hayes", role: "Solutions Architect", image: "/assets/images/team/team-3.jpg" },
  { name: "Jordan Brooks", role: "Data Engineer", image: "/assets/images/team/team-4.jpg" },
  { name: "Erin Park", role: "MLOps Engineer", image: "/assets/images/team/team-5.jpg" },
];

export default function TeamSection() {
  return (
    <section className="relative py-24 lg:py-32" id="team">
      {/* Dark background box */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/50 via-black to-neutral-900/50 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary-500/20 bg-primary-500/5 text-xs font-semibold text-primary-500 uppercase tracking-wider mb-4">
            Team Members
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white">
            The Squad Shipping <br /> Your AI
          </h2>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="team-grid">
          {/* Featured Member */}
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] overflow-hidden group" id="team-featured">
            <div className="h-80 relative overflow-hidden">
              <img src={teamMembers[0].image} alt={teamMembers[0].name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="p-6 text-center">
              <h3 className="text-lg font-semibold text-white">{teamMembers[0].name}</h3>
              <p className="text-sm text-neutral-400 mb-4">{teamMembers[0].role}</p>
              <div className="flex justify-center gap-3">
                <a href="#" className="w-9 h-9 rounded-full bg-white/5 hover:bg-primary-500/20 flex items-center justify-center transition-colors">
                  <LinkedinIcon size={14} className="text-neutral-400" />
                </a>
                <a href="#" className="w-9 h-9 rounded-full bg-white/5 hover:bg-primary-500/20 flex items-center justify-center transition-colors">
                  <GithubIcon size={14} className="text-neutral-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Other Members - 2 columns of 2 */}
          <div className="flex flex-col gap-6">
            {teamMembers.slice(1, 3).map((member, i) => (
              <div key={i} className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 flex items-center gap-4 group">
                <div className="w-16 h-16 rounded-xl relative overflow-hidden flex-shrink-0">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-white">{member.name}</h4>
                  <p className="text-xs text-neutral-400 truncate">{member.role}</p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <a href="#" className="w-7 h-7 rounded-full bg-white/5 hover:bg-primary-500/20 flex items-center justify-center transition-colors">
                    <GithubIcon size={12} className="text-neutral-400" />
                  </a>
                  <a href="#" className="w-7 h-7 rounded-full bg-white/5 hover:bg-primary-500/20 flex items-center justify-center transition-colors">
                    <LinkedinIcon size={12} className="text-neutral-400" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-6">
            {teamMembers.slice(3, 5).map((member, i) => (
              <div key={i} className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 flex items-center gap-4 group">
                <div className="w-16 h-16 rounded-xl relative overflow-hidden flex-shrink-0">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-white">{member.name}</h4>
                  <p className="text-xs text-neutral-400 truncate">{member.role}</p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <a href="#" className="w-7 h-7 rounded-full bg-white/5 hover:bg-primary-500/20 flex items-center justify-center transition-colors">
                    <GithubIcon size={12} className="text-neutral-400" />
                  </a>
                  <a href="#" className="w-7 h-7 rounded-full bg-white/5 hover:bg-primary-500/20 flex items-center justify-center transition-colors">
                    <LinkedinIcon size={12} className="text-neutral-400" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
