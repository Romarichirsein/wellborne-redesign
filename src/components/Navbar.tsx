"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    sub: [
      { label: "All Services", href: "/services" },
      { label: "AI Strategy", href: "/services" },
    ],
  },
  { label: "Works", href: "/works" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300" id="navbar">
      <div className="glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group" id="logo-link">
              <img src="/assets/images/logo/logo-2.svg" alt="Wellborne Logo" className="w-auto h-8 group-hover:scale-110 transition-transform" />
              <span className="text-lg font-semibold text-white tracking-tight">Wellborne</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1" id="desktop-nav">
              {navLinks.map((link) => (
                <div key={link.label} className="relative group">
                  <Link
                    href={link.href}
                    className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-neutral-300 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                    onMouseEnter={() => link.sub && setOpenSub(link.label)}
                    onMouseLeave={() => setOpenSub(null)}
                  >
                    {link.label}
                    {link.sub && <ChevronDown size={14} className="opacity-50" />}
                  </Link>
                  {link.sub && openSub === link.label && (
                    <div
                      className="absolute top-full left-0 mt-1 min-w-[200px] glass rounded-xl p-2 animate-fade-up"
                      onMouseEnter={() => setOpenSub(link.label)}
                      onMouseLeave={() => setOpenSub(null)}
                    >
                      {link.sub.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          className="block px-4 py-2.5 text-sm text-neutral-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <Link href="#contact" className="hidden lg:inline-flex btn-primary text-sm" id="cta-start-project">
                Start a Project
              </Link>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 text-neutral-300 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                aria-label="Toggle menu"
                id="mobile-menu-toggle"
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-16 bg-black/95 backdrop-blur-xl z-40 transition-all duration-500 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        id="mobile-menu"
      >
        <nav className="max-w-7xl mx-auto px-6 py-8 flex flex-col gap-2">
          {navLinks.map((link, i) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-2xl font-semibold text-neutral-200 hover:text-white py-3 border-b border-white/5 transition-all hover:pl-2"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="btn-primary text-center mt-6 text-lg"
          >
            Start a Project
          </Link>
        </nav>
      </div>
    </header>
  );
}
