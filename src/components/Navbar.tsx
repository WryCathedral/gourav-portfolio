'use client';

import React, { useState } from 'react';
import { portfolioData } from '@/data/portfolioData';
import { Menu, X, FileText, Github, Linkedin, Instagram } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Roadmap', href: '#roadmap' },
    { label: 'Neko Run 🐾', href: '#neko-run' },
    { label: 'Playground', href: '#code-playground' },
    { label: 'Research', href: '#publications' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-sage-200/95 backdrop-blur-md border-b-2 border-forest-900 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-forest-900 border-2 border-forest-900 text-sage-200 flex items-center justify-center font-mono font-black text-lg shadow-coder group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-none transition-all">
            &gt;_
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-extrabold tracking-tight text-forest-900 group-hover:text-sienna-600 transition-colors">
              Gourav Pragvamsa
            </span>
            <span className="text-[10px] font-mono text-moss-600 font-bold">Associate @ PwC</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-1 bg-white border-2 border-forest-900 rounded-xl px-2 py-1 shadow-coder">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-bold text-forest-900 hover:text-sienna-600 px-2.5 py-1.5 rounded-lg hover:bg-sage-100 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden sm:flex items-center gap-2">
          <a
            href={portfolioData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-forest-900 bg-white border-2 border-forest-900 rounded-xl hover:bg-sage-100 shadow-coder hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={portfolioData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-forest-900 bg-white border-2 border-forest-900 rounded-xl hover:bg-sage-100 shadow-coder hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={portfolioData.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-forest-900 bg-white border-2 border-forest-900 rounded-xl hover:bg-sage-100 shadow-coder hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
            title="Instagram"
          >
            <Instagram className="w-4 h-4 text-rose-600" />
          </a>
          <button
            type="button"
            data-paw-control="true"
            onClick={() => window.dispatchEvent(new CustomEvent('activate-cat-paws'))}
            className="p-2 text-forest-900 bg-white border-2 border-forest-900 rounded-xl hover:bg-amber-100 shadow-coder hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all text-sm leading-none flex items-center justify-center"
            title="Cat Paw Stamps 🐾"
            aria-label="Activate Cat Paw Stamps"
          >
            🐾
          </button>
          <a
            href="./CV.html"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-bold bg-sienna-600 hover:bg-sienna-500 text-white border-2 border-forest-900 px-3.5 py-2 rounded-xl shadow-coder hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>1-Page CV</span>
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="xl:hidden flex items-center gap-2">
          <button
            type="button"
            data-paw-control="true"
            onClick={() => window.dispatchEvent(new CustomEvent('activate-cat-paws'))}
            className="p-1.5 text-forest-900 bg-white border-2 border-forest-900 rounded-lg shadow-coder text-sm leading-none"
            title="Cat Paw Stamps 🐾"
            aria-label="Activate Cat Paw Stamps"
          >
            🐾
          </button>
          <a
            href="./CV.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold bg-sienna-600 text-white border-2 border-forest-900 px-2.5 py-1.5 rounded-lg shadow-coder"
          >
            CV
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-forest-900 bg-white border-2 border-forest-900 rounded-xl shadow-coder"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-sage-100 border-b-2 border-forest-900 px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-bold text-forest-900 hover:text-sienna-600 rounded-lg hover:bg-white border border-transparent hover:border-forest-900"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t-2 border-forest-900/30 flex items-center gap-3">
            <a
              href={portfolioData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-forest-900 flex items-center gap-1.5"
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
            <a
              href={portfolioData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-forest-900 flex items-center gap-1.5"
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
            <a
              href={portfolioData.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-forest-900 flex items-center gap-1.5"
            >
              <Instagram className="w-4 h-4 text-rose-600" /> Instagram
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
