'use client';

import React, { useState } from 'react';
import { portfolioData, Certification } from '@/data/portfolioData';
import { Award, CheckCircle2, ExternalLink, ShieldCheck, Tag, Sparkles } from 'lucide-react';

export default function Certifications() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Salesforce & Enterprise',
    'AI & Prompt Engineering',
    'Python & Data Science',
    'Cloud & Tools'
  ];

  const filteredCerts = selectedCategory === 'All'
    ? portfolioData.certifications
    : portfolioData.certifications.filter(c => c.category === selectedCategory);

  return (
    <section id="certifications" className="py-16 border-t-2 border-forest-900 bg-sage-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-forest-900 text-forest-900 font-mono text-xs font-bold mb-3 shadow-coder">
            <Award className="w-3.5 h-3.5 text-sienna-600" />
            <span>cat ~/credentials.json</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-forest-900 tracking-tight">
            Licenses & Certifications
          </h2>
          <p className="text-sm sm:text-base text-forest-900/80 mt-2 font-medium">
            Industry credentials and verified specializations across Salesforce, Claude AI, IBM, Google, and University of Michigan.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl font-mono text-xs font-bold border-2 border-forest-900 transition-all ${
                selectedCategory === cat
                  ? 'bg-forest-900 text-white shadow-coder translate-x-0.5 translate-y-0.5'
                  : 'bg-white text-forest-900 hover:bg-sage-100 shadow-coder'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {filteredCerts.map((cert, idx) => (
            <div
              key={idx}
              className="bg-white border-2 border-forest-900 rounded-2xl p-5 shadow-coder-lg flex flex-col justify-between hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-coder transition-all"
            >
              <div>
                {/* Header: Issuer & Date */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono font-bold bg-sage-100 text-forest-900 px-2.5 py-0.5 rounded-md border border-forest-900">
                    {cert.issuer}
                  </span>
                  <span className="text-[11px] font-mono text-forest-900/70 font-bold">
                    {cert.date}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-extrabold text-forest-900 leading-snug mb-2 flex items-start gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-moss-600 flex-shrink-0 mt-0.5" />
                  <span>{cert.title}</span>
                </h3>

                {/* Credential ID if present */}
                {cert.credentialId && (
                  <div className="text-[11px] font-mono text-forest-900/60 mb-3 flex items-center gap-1 font-semibold">
                    <span className="text-forest-900/40">ID:</span>
                    <span>{cert.credentialId}</span>
                  </div>
                )}

                {/* Skills Chips */}
                {cert.skills && cert.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {cert.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[10px] font-mono font-semibold bg-sage-50 text-forest-900/80 px-2 py-0.5 rounded border border-forest-900/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer: Verification link */}
              <div className="pt-3 border-t border-forest-900/10 flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-moss-600 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-moss-600" />
                  Verified
                </span>
                {cert.verificationUrl ? (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono font-bold text-sienna-600 hover:underline inline-flex items-center gap-1"
                  >
                    <span>Show credential</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-[11px] font-mono text-forest-900/40 italic">
                    Certified Record
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
