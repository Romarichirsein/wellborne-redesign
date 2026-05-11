"use client";
import Link from "next/link";
import { ArrowUp } from "lucide-react";

// Custom SVG Icons for brands missing in lucide-react
const XIcon = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
  </svg>
);

const FacebookIcon = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedinIcon = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const socialLinks = [
  { label: "Twitter / X", icon: XIcon, href: "https://x.com/" },
  { label: "Facebook", icon: FacebookIcon, href: "https://facebook.com/" },
  { label: "Instagram", icon: InstagramIcon, href: "https://instagram.com/" },
  { label: "Linkedin", icon: LinkedinIcon, href: "https://linkedin.com/" },
];

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Works", href: "#works" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" id="footer">
      {/* Large background logo text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.03]">
        <span className="text-[20vw] font-black text-white whitespace-nowrap">WELLBORNE</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center mb-16">
          {/* Logo */}
          <Link href="/" className="inline-flex items-center gap-3 mb-8 group">
            <img src="/assets/images/logo/logo-2.svg" alt="Wellborne Logo" className="w-auto h-10 group-hover:scale-110 transition-transform" />
            <span className="text-2xl font-bold text-white">Wellborne</span>
          </Link>

          <h3 className="text-xl font-semibold text-white mb-3">
            Get connected <br /> with Wellborne on social
          </h3>
          <p className="text-neutral-400 mb-8">Don&apos;t miss our new updates!</p>

          {/* Social Links */}
          <div className="flex flex-wrap justify-center gap-4" id="footer-social-links">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 px-5 py-3 rounded-full border border-white/10 hover:border-primary-500/50 hover:bg-primary-500/5 transition-all"
              >
                <span className="text-sm font-semibold text-neutral-300 group-hover:text-white transition-colors">
                  {social.label}
                </span>
                <div className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-primary-500/20 flex items-center justify-center transition-all">
                  <social.icon size={14} className="text-neutral-400 group-hover:text-primary-500 transition-colors" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <ul className="flex flex-wrap gap-6 items-center">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm font-semibold text-neutral-400 hover:text-white transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-primary-500 hover:after:w-full after:transition-all"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="text-sm text-neutral-500">© 2026 Wellborne. All Rights Reserved.</p>

          <a
            href="#"
            className="flex items-center gap-2 text-sm font-semibold text-neutral-400 hover:text-white transition-colors group"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <span>Back to top</span>
            <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>
      </div>
    </footer>
  );
}
