"use client";
import { Mail, Headphones, Paperclip } from "lucide-react";
import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent! We'll be in touch shortly.");
    setFormData({ name: "", phone: "", message: "" });
  };

  return (
    <section className="relative py-24 lg:py-32" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden border border-white/5">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-purple-500/5 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Left - Info */}
            <div className="p-8 lg:p-12 xl:p-16">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-4">
                Contact
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gradient-2 leading-tight mb-12">
                Let&apos;s Build<br />Intelligent Things
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                    <Mail size={20} className="text-primary-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm mb-1">E-mail address</h4>
                    <p className="text-neutral-400">hello@wellborne.ai</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                    <Headphones size={20} className="text-primary-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm mb-1">Phone number</h4>
                    <p className="text-neutral-400">+1 (647) 555 0172</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Form */}
            <div className="p-8 lg:p-12 xl:p-16 bg-white/[0.02]">
              <form onSubmit={handleSubmit} className="space-y-6" id="contact-form">
                <h3 className="text-xl font-semibold text-white mb-6">Fill this form below</h3>

                <div>
                  <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-neutral-600 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all text-sm"
                    required
                    id="contact-name"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    placeholder="Enter your Email"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-neutral-600 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all text-sm"
                    required
                    id="contact-email"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                    More About The Project
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-neutral-600 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all text-sm resize-none"
                    id="contact-message"
                  />
                </div>

                <div className="flex items-center gap-2 text-sm text-neutral-500 cursor-pointer hover:text-neutral-300 transition-colors">
                  <Paperclip size={16} />
                  <span className="font-semibold">Add an Attachment</span>
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary text-base py-4"
                  id="contact-submit"
                >
                  Submit Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
