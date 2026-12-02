'use client';

import React from 'react';
import { portfolioData } from '@/data/portfolioData';
import { ArrowRight, Download, Terminal, Sparkles, GitBranch, Github, Linkedin, Instagram, Mail, Code } from 'lucide-react';
import NekoCompanion from './NekoCompanion';

export default function Hero() {
  return (
    <section id="about" className="relative pt-8 pb-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Terminal Header Bar */}
        <div className="flex items-center justify-between bg-white border-2 border-forest-900 rounded-t-2xl px-4 py-2.5 shadow-coder">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded-full bg-rose-500 border border-forest-900" />
            <span className="w-3.5 h-3.5 rounded-full bg-amber-400 border border-forest-900" />
            <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 border border-forest-900" />
            <span className="font-mono text-xs font-bold text-forest-900 ml-2">
              bash — gourav@pwc: ~/portfolio
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-moss-600 font-bold">
            <GitBranch className="w-3.5 h-3.5" />
            <span>git:(main)</span>
            <span className="w-2 h-2 rounded-full bg-moss-600 animate-pulse ml-1" />
            <span>online</span>
          </div>
        </div>

        {/* Main Hero Body */}
        <div className="bg-sage-100 border-2 border-t-0 border-forest-900 rounded-b-2xl p-6 sm:p-10 shadow-coder-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-5">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border-2 border-forest-900 text-xs font-mono font-bold text-forest-900 shadow-coder">
                <span className="w-2.5 h-2.5 rounded-full bg-sienna-600" />
                <span>PwC Associate • Salesforce DevOps & Development</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-forest-900 tracking-tight leading-[1.15]">
                Hey, I'm <span className="bg-sienna-600 text-white px-2 py-0.5 rounded-lg border-2 border-forest-900 inline-block shadow-coder transform -rotate-1">Gourav</span> Pragvamsa
              </h1>

              {/* Generic Engaging Bio with Interests */}
              <p className="text-base sm:text-lg text-forest-900/90 leading-relaxed font-medium">
                Software Engineer and Associate at <strong className="font-extrabold text-forest-900 underline decoration-sienna-500 decoration-2">PwC</strong> specializing in Salesforce DevOps, release engineering, and cloud development. AI & Machine Learning graduate from <strong className="font-extrabold text-forest-900">GITAM (9.37 CGPA)</strong> with published peer-reviewed research.
              </p>

              <p className="text-xs sm:text-sm text-forest-900/80 leading-relaxed font-medium">
                Passionate about Deep Learning models, NLP, and scalable systems. Outside of tech, I love listening to music, reading books, playing musical keyboard, and exploring innovative software tools.
              </p>

              {/* Interests Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {portfolioData.interests.map((interest, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-mono font-bold bg-white text-forest-900 px-2.5 py-1 rounded-lg border border-forest-900 shadow-sm"
                  >
                    #{interest}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#neko-run"
                  className="flex items-center gap-2 bg-forest-900 hover:bg-forest-800 text-white font-mono text-xs sm:text-sm font-bold px-4 py-3 rounded-xl border-2 border-forest-900 shadow-coder hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                >
                  <span>Neko Run 🐾</span>
                  <ArrowRight className="w-4 h-4 text-sienna-500" />
                </a>
                <a
                  href="#code-playground"
                  className="flex items-center gap-2 bg-white hover:bg-sage-50 text-forest-900 font-mono text-xs sm:text-sm font-bold px-4 py-3 rounded-xl border-2 border-forest-900 shadow-coder hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                >
                  <Code className="w-4 h-4 text-moss-600" />
                  <span>SOQL Playground</span>
                </a>
                <a
                  href="./CV.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-sienna-600 hover:bg-sienna-500 text-white font-mono text-xs sm:text-sm font-bold px-4 py-3 rounded-xl border-2 border-forest-900 shadow-coder hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
                >
                  <Download className="w-4 h-4 text-white" />
                  <span>1-Page CV</span>
                </a>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
                {portfolioData.stats.map((stat, i) => (
                  <div
                    key={i}
                    className="bg-white border-2 border-forest-900 rounded-xl p-3 shadow-coder"
                  >
                    <div className="text-lg font-black text-forest-900 font-mono">{stat.value}</div>
                    <div className="text-[11px] font-bold text-forest-900/70 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>

            </div>

            {/* Right: Clean Avatar Showcase */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="w-full max-w-[340px] bg-white border-2 border-forest-900 rounded-2xl p-4 shadow-coder-lg relative">
                
                {/* Sticker badge */}
                <div className="absolute -top-3 -right-3 bg-sienna-600 text-white border-2 border-forest-900 text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg shadow-coder transform rotate-3">
                  gourav.profile
                </div>

                {/* Profile Frame */}
                <div className="relative aspect-square rounded-xl overflow-hidden border-2 border-forest-900 bg-sage-200">
                  <img
                    src="./profile_vibe.jpg"
                    alt="Pattaswamy Gourav Pragvamsa Profile Portrait"
                    className="w-full h-full object-cover"
                  />
                  
                  <div className="absolute bottom-2 left-2 bg-white/95 border border-forest-900 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold text-forest-900 shadow-sm flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span>status: active</span>
                  </div>
                </div>

                {/* Quick Social Icons under Avatar */}
                <div className="mt-3 grid grid-cols-4 gap-2">
                  <a
                    href={portfolioData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 flex items-center justify-center bg-sage-100 hover:bg-forest-900 hover:text-white text-forest-900 border border-forest-900 rounded-lg transition"
                    title="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={portfolioData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 flex items-center justify-center bg-sage-100 hover:bg-forest-900 hover:text-white text-forest-900 border border-forest-900 rounded-lg transition"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={portfolioData.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 flex items-center justify-center bg-sage-100 hover:bg-forest-900 hover:text-white text-forest-900 border border-forest-900 rounded-lg transition"
                    title="Instagram"
                  >
                    <Instagram className="w-4 h-4 text-rose-600" />
                  </a>
                  <a
                    href={`mailto:${portfolioData.email}`}
                    className="p-2 flex items-center justify-center bg-sage-100 hover:bg-forest-900 hover:text-white text-forest-900 border border-forest-900 rounded-lg transition"
                    title="Email"
                  >
                    <Mail className="w-4 h-4 text-sienna-600" />
                  </a>
                </div>

                <div className="mt-3 pt-3 border-t border-forest-900/15 flex items-center justify-between gap-2">
                  <NekoCompanion sectionKey="hero" variant="track" caption="Neko says hi! 🐾" />
                  <button
                    type="button"
                    data-paw-control="true"
                    onClick={() => window.dispatchEvent(new CustomEvent('activate-cat-paws'))}
                    className="w-11 h-11 rounded-full bg-sage-200 hover:bg-amber-100 border-2 border-forest-900 shadow-coder hover:scale-105 active:translate-y-0.5 transition-all flex items-center justify-center flex-shrink-0"
                    title="Click for Interactive Cat Paws!"
                    aria-label="Click for Interactive Cat Paws"
                  >
                    <svg width="24" height="24" viewBox="0 0 100 100" className="fill-forest-900">
                      <ellipse cx="22" cy="40" rx="9" ry="12.5" transform="rotate(-22 22 40)" />
                      <ellipse cx="40" cy="24" rx="9.2" ry="13.2" transform="rotate(-7 40 24)" />
                      <ellipse cx="60" cy="24" rx="9.2" ry="13.2" transform="rotate(7 60 24)" />
                      <ellipse cx="78" cy="40" rx="9" ry="12.5" transform="rotate(22 78 40)" />
                      <path d="M50 42 C34 42, 23 56, 27 72 C30 81, 39 81, 45 77 C48 75, 52 75, 55 77 C61 81, 70 81, 73 72 C77 56, 66 42, 50 42 Z" />
                    </svg>
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
