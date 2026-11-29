'use client';

import React, { useState } from 'react';
import { portfolioData, Project } from '@/data/portfolioData';
import { Github, ExternalLink, Layers, ArrowUpRight } from 'lucide-react';

export default function Projects() {
  const [filter, setFilter] = useState<'all' | 'enterprise' | 'ai-ml' | 'fullstack'>('all');

  const filteredProjects = portfolioData.projects.filter((p) => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  return (
    <section id="projects" className="py-14 border-t-2 border-forest-900 bg-sage-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-forest-900 text-forest-900 font-mono text-xs font-bold mb-3 shadow-coder">
              <Layers className="w-3.5 h-3.5 text-sienna-600" />
              <span>ls -la ~/projects</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-forest-900 tracking-tight">
              Featured Projects
            </h2>
            <p className="text-sm sm:text-base text-forest-900/80 mt-2 font-medium">
              Enterprise release suites, machine learning regression systems, and full-stack software.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 bg-white border-2 border-forest-900 p-1.5 rounded-xl shadow-coder">
            {(['all', 'enterprise', 'ai-ml', 'fullstack'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold capitalize transition-all ${
                  filter === tab
                    ? 'bg-forest-900 text-white shadow-sm'
                    : 'text-forest-900 hover:text-sienna-600 hover:bg-sage-100'
                }`}
              >
                {tab === 'all' ? 'All' : tab === 'enterprise' ? 'Enterprise' : tab === 'ai-ml' ? 'AI / ML' : 'Full Stack'}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white border-2 border-forest-900 rounded-2xl p-6 shadow-coder-lg flex flex-col justify-between hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-coder transition-all group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-sage-200 text-forest-900 border border-forest-900">
                    {project.category}
                  </span>
                  
                  {/* ONLY show GitHub button if a valid repo link exists */}
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono font-bold text-sienna-600 hover:underline flex items-center gap-1"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Repo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : null}
                </div>

                <h3 className="text-lg font-black text-forest-900 group-hover:text-sienna-600 transition-colors mb-2">
                  {project.title}
                </h3>

                <p className="text-xs sm:text-sm text-forest-900/80 leading-relaxed font-medium mb-4">
                  {project.description}
                </p>

                {project.impact && (
                  <div className="bg-sage-100 border border-forest-900/40 rounded-xl p-2.5 mb-4 text-xs font-mono font-bold text-moss-600">
                    💡 {project.impact}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t-2 border-forest-900/10 flex flex-wrap gap-1.5">
                {project.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-mono font-bold bg-white text-forest-900 px-2 py-0.5 rounded border border-forest-900"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
