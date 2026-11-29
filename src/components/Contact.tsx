'use client';

import React, { useState } from 'react';
import { portfolioData } from '@/data/portfolioData';
import { Mail, Phone, MapPin, Send, Linkedin, Github, Instagram, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    const mailto = `mailto:${portfolioData.email}?subject=Portfolio Contact from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(formData.message + '\n\nReply to: ' + formData.email)}`;
    window.location.href = mailto;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-14 border-t-2 border-forest-900 bg-sage-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-forest-900 text-forest-900 font-mono text-xs font-bold mb-3 shadow-coder">
            <Mail className="w-3.5 h-3.5 text-sienna-600" />
            <span>ping -c 1 gourav</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-forest-900 tracking-tight">
            Direct Communication
          </h2>
          <p className="text-sm sm:text-base text-forest-900/80 mt-2 font-medium">
            Open to discussing Salesforce engineering, DevOps release pipelines, AI research collaborations, and opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
          
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white border-2 border-forest-900 rounded-2xl p-6 shadow-coder-lg space-y-4">
              <h3 className="text-lg font-black text-forest-900 font-mono">Channels</h3>

              <a
                href={`mailto:${portfolioData.email}`}
                className="flex items-center gap-3 text-forest-900 hover:text-sienna-600 transition group"
              >
                <div className="p-2.5 rounded-xl bg-sage-100 border-2 border-forest-900 text-sienna-600 group-hover:bg-sage-200 transition">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-forest-900/60">Email</div>
                  <div className="text-xs sm:text-sm font-bold font-mono break-all">{portfolioData.email}</div>
                </div>
              </a>

              <a
                href={`tel:${portfolioData.phone.replace(/[^0-9+]/g, '')}`}
                className="flex items-center gap-3 text-forest-900 hover:text-sienna-600 transition group"
              >
                <div className="p-2.5 rounded-xl bg-sage-100 border-2 border-forest-900 text-moss-600 group-hover:bg-sage-200 transition">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-forest-900/60">Phone</div>
                  <div className="text-sm font-bold font-mono">{portfolioData.phone}</div>
                </div>
              </a>

              <div className="flex items-center gap-3 text-forest-900">
                <div className="p-2.5 rounded-xl bg-sage-100 border-2 border-forest-900 text-forest-900">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-forest-900/60">Location</div>
                  <div className="text-sm font-bold font-mono">{portfolioData.location}</div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white border-2 border-forest-900 rounded-2xl p-6 shadow-coder-lg">
              <h4 className="text-sm font-black text-forest-900 font-mono mb-3">Online Profiles</h4>
              <div className="grid grid-cols-3 gap-2">
                <a
                  href={portfolioData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center gap-1 bg-white hover:bg-sage-100 text-forest-900 text-xs font-mono font-bold py-2.5 px-2 rounded-xl border-2 border-forest-900 shadow-coder hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                >
                  <Linkedin className="w-4 h-4 text-sienna-600" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={portfolioData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center gap-1 bg-white hover:bg-sage-100 text-forest-900 text-xs font-mono font-bold py-2.5 px-2 rounded-xl border-2 border-forest-900 shadow-coder hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                >
                  <Github className="w-4 h-4 text-forest-900" />
                  <span>GitHub</span>
                </a>
                <a
                  href={portfolioData.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center gap-1 bg-white hover:bg-sage-100 text-forest-900 text-xs font-mono font-bold py-2.5 px-2 rounded-xl border-2 border-forest-900 shadow-coder hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                >
                  <Instagram className="w-4 h-4 text-rose-600" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white border-2 border-forest-900 rounded-2xl p-6 sm:p-7 shadow-coder-lg">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-3">
                <CheckCircle className="w-12 h-12 text-moss-600 animate-in zoom-in-50" />
                <h3 className="text-xl font-black text-forest-900">Message Dispatched!</h3>
                <p className="text-xs sm:text-sm text-forest-900/80 max-w-sm font-medium">
                  Opening your default mail client with the prefilled draft. You can also email directly to <strong>{portfolioData.email}</strong>.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-mono font-bold text-sienna-600 hover:underline pt-2"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-black text-forest-900 font-mono mb-1">Send a Message</h3>
                <p className="text-xs text-forest-900/70 font-medium mb-4">
                  Leave a note and I will get back to you promptly.
                </p>

                <div className="space-y-1">
                  <label className="text-xs font-mono font-bold text-forest-900">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full bg-sage-50 border-2 border-forest-900 focus:border-sienna-600 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-forest-900 focus:outline-none shadow-sm font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono font-bold text-forest-900">Your Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jane@example.com"
                    className="w-full bg-sage-50 border-2 border-forest-900 focus:border-sienna-600 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-forest-900 focus:outline-none shadow-sm font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono font-bold text-forest-900">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hi Gourav, let's talk about Salesforce DevOps / AI opportunities..."
                    className="w-full bg-sage-50 border-2 border-forest-900 focus:border-sienna-600 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-forest-900 focus:outline-none shadow-sm font-medium resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-sienna-600 hover:bg-sienna-500 text-white font-mono text-xs sm:text-sm font-bold py-3 px-4 rounded-xl border-2 border-forest-900 shadow-coder hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
