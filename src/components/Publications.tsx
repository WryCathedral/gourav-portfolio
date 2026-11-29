'use client';

import React from 'react';
import { portfolioData } from '@/data/portfolioData';
import { BookOpen, Calendar, ExternalLink, Bookmark, ArrowUpRight } from 'lucide-react';

export default function Publications() {
  return (
    <section id="publications" className="py-14 border-t-2 border-forest-900 bg-sage-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-forest-900 text-forest-900 font-mono text-xs font-bold mb-3 shadow-coder">
            <BookOpen className="w-3.5 h-3.5 text-moss-600" />
            <span>cat ~/research_papers.txt</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-forest-900 tracking-tight">
            Peer-Reviewed Research
          </h2>
          <p className="text-sm sm:text-base text-forest-900/80 mt-2 font-medium">
            Published research contributions in automated geometric feature extraction & neural predictive modeling. Click any paper to view publication.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {portfolioData.publications.map((pub) => (
            <a
              key={pub.id}
              href={pub.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border-2 border-forest-900 rounded-2xl p-6 sm:p-7 shadow-coder-lg flex flex-col justify-between hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-coder transition-all group block text-left"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono font-bold bg-moss-600 text-white px-2.5 py-1 rounded-lg border border-forest-900 shadow-sm">
                    {pub.publisher}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-mono font-bold text-forest-900/70">
                    <Calendar className="w-3.5 h-3.5 text-sienna-600" />
                    {pub.date}
                  </span>
                </div>

                <h3 className="text-lg font-black text-forest-900 group-hover:text-sienna-600 transition-colors leading-snug mb-2 flex items-start justify-between gap-2">
                  <span>{pub.title}</span>
                  <ArrowUpRight className="w-5 h-5 text-sienna-600 flex-shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </h3>

                <div className="text-xs font-mono font-bold text-sienna-600 mb-3">
                  {pub.conferenceOrJournal}
                </div>

                <p className="text-xs sm:text-sm text-forest-900/80 leading-relaxed font-medium">
                  {pub.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t-2 border-forest-900/20 flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold text-moss-600 flex items-center gap-1">
                  <Bookmark className="w-3.5 h-3.5" />
                  Peer-Reviewed & Indexed
                </span>
                <span className="text-xs font-mono font-bold text-sienna-600 group-hover:underline flex items-center gap-1">
                  <span>Read Paper</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
