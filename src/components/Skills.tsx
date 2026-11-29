'use client';

import React from 'react';
import { portfolioData } from '@/data/portfolioData';
import { Cpu, Terminal, Database, Cloud, Code2, CheckSquare } from 'lucide-react';

export default function Skills() {
  const categoryIcons: Record<string, React.ReactNode> = {
    "Salesforce & DevOps": <Cloud className="w-4 h-4 text-sienna-600" />,
    "Languages & Core": <Terminal className="w-4 h-4 text-moss-600" />,
    "Frontend & Web": <Code2 className="w-4 h-4 text-forest-900" />,
    "AI / ML & Cloud": <Cpu className="w-4 h-4 text-sienna-600" />,
    "Databases & Tools": <Database className="w-4 h-4 text-moss-600" />,
  };

  return (
    <section id="skills" className="py-14 border-t-2 border-forest-900 bg-sage-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-forest-900 text-forest-900 font-mono text-xs font-bold mb-3 shadow-coder">
            <CheckSquare className="w-3.5 h-3.5 text-moss-600" />
            <span>cat ~/stack.config</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-forest-900 tracking-tight">
            Skills & Tooling
          </h2>
          <p className="text-sm sm:text-base text-forest-900/80 mt-2 font-medium">
            Production Salesforce CI/CD engineering, cloud release automation, web frameworks, and ML libraries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {Object.entries(portfolioData.skills).map(([category, items]) => (
            <div
              key={category}
              className="bg-white border-2 border-forest-900 rounded-2xl p-6 shadow-coder-lg"
            >
              <div className="flex items-center gap-2.5 mb-4 pb-3 border-b-2 border-forest-900/20">
                <div className="p-2 rounded-xl bg-sage-200 border-2 border-forest-900">
                  {categoryIcons[category] || <Cpu className="w-4 h-4 text-forest-900" />}
                </div>
                <h3 className="text-base font-black text-forest-900 font-mono">{category}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {items.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="text-xs font-mono font-bold bg-sage-100 hover:bg-sage-200 text-forest-900 px-3 py-1.5 rounded-xl border border-forest-900 transition-colors"
                  >
                    {skill}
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
