'use client';

import React from 'react';
import { portfolioData } from '@/data/portfolioData';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-forest-900 border-t-2 border-forest-900 py-8 text-xs text-sage-300 font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
          <span className="font-bold text-sage-200">
            © {new Date().getFullYear()} Pattaswamy Gourav Pragvamsa
          </span>
          <span className="hidden sm:inline text-sage-500">•</span>
          <span className="text-moss-500 font-bold">Associate @ PwC • Salesforce DevOps</span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={portfolioData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition underline"
          >
            GitHub
          </a>
          <a
            href={portfolioData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition underline"
          >
            LinkedIn
          </a>
          <a
            href={portfolioData.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition underline"
          >
            Instagram
          </a>
          <a
            href="./CV.html"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition underline"
          >
            CV
          </a>
          <button
            onClick={scrollToTop}
            className="p-1.5 rounded-lg bg-forest-800 border border-sage-400 text-white hover:bg-forest-950 transition shadow-sm"
            aria-label="Back to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
