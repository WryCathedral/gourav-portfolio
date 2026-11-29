'use client';

import React from 'react';
import { Compass, Calendar, MapPin, CheckCircle2, Sparkles, Building2, GraduationCap } from 'lucide-react';

interface RoadmapMilestone {
  role: string;
  organization: string;
  type: string;
  period: string;
  duration: string;
  location: string;
  mode: string;
  skills: string[];
  isCurrent?: boolean;
  highlights: string[];
  logoText: string;
  badgeColor: string;
}

export default function Roadmap() {
  const milestones: RoadmapMilestone[] = [
    {
      role: 'Associate 2',
      organization: 'PwC Acceleration Center India',
      type: 'Full-time',
      period: 'Aug 2025 – Present',
      duration: '1 yr 4 mos',
      location: 'Hyderabad, Telangana, India',
      mode: 'Hybrid',
      skills: ['DevOps', 'GitHub', 'CI/CD Pipelines', 'SFDX Automation', 'Enterprise Release'],
      isCurrent: true,
      highlights: [
        'Lead DevOps CI/CD pipeline automation and environment provisioning using Salesforce DX (SFDX) & Git.',
        'Manage enterprise multi-tier release tracks and automated packaging validation.',
        'Accelerate release velocity and deployment predictability for global client solutions.'
      ],
      logoText: 'pwc',
      badgeColor: 'bg-sienna-600 text-white'
    },
    {
      role: 'Associate',
      organization: 'PwC Acceleration Center India',
      type: 'Full-time',
      period: 'Aug 2024 – Aug 2025',
      duration: '1 yr 1 mo',
      location: 'India',
      mode: 'Hybrid',
      skills: ['Salesforce', 'Salesforce Lightning (LWC)', 'Apex Development', 'SOQL'],
      highlights: [
        'Engineered scalable backend Apex services, triggers, and Lightning Web Components (LWC).',
        'Managed scratch org lifecycles and metadata delta packaging.',
        'Collaborated with cross-functional consulting teams on business transformation deliverables.'
      ],
      logoText: 'pwc',
      badgeColor: 'bg-forest-900 text-white'
    },
    {
      role: 'Intern',
      organization: 'PwC Acceleration Center India',
      type: 'Internship',
      period: 'Feb 2024 – Aug 2024',
      duration: '7 mos',
      location: 'Bengaluru, Karnataka, India',
      mode: 'On-site',
      skills: ['Salesforce Lightning', 'Salesforce Architecture', 'Enterprise Foundations'],
      highlights: [
        'Trained in enterprise Salesforce architecture and declarative/programmatic paradigms.',
        'Assisted engineering teams with component builds and environment setups.'
      ],
      logoText: 'pwc',
      badgeColor: 'bg-forest-900 text-white'
    },
    {
      role: 'Project Intern',
      organization: 'SBP Technologies',
      type: 'Internship',
      period: 'May 2023 – Jun 2023',
      duration: '2 mos',
      location: 'Hyderabad, Telangana, India',
      mode: 'On-site',
      skills: ['Python', 'Data Optimization', 'Inventory Algorithms', 'MySQL'],
      highlights: [
        'Developed Python algorithmic optimization engine to streamline hardware and component combinations.',
        'Optimized procurement matching against dynamic demand variations.'
      ],
      logoText: 'SBP',
      badgeColor: 'bg-moss-600 text-white'
    },
    {
      role: 'Machine Learning Intern',
      organization: 'Verzeo',
      type: 'Internship',
      period: 'Apr 2022 – Aug 2022',
      duration: '5 mos',
      location: 'Remote',
      mode: 'Remote',
      skills: ['Python', 'Scikit-learn', 'SVM', 'CountVectorizer', 'NLP'],
      highlights: [
        'Built NLP sentiment classification pipelines utilizing Support Vector Machines and CountVectorizer.',
        'Trained models on diverse customer review datasets.'
      ],
      logoText: 'VERZEO',
      badgeColor: 'bg-forest-900 text-white'
    },
    {
      role: 'B.Tech in Computer Science & Engineering (AI & ML)',
      organization: 'GITAM University, Visakhapatnam',
      type: 'Education',
      period: '2020 – 2024',
      duration: '4 yrs',
      location: 'Visakhapatnam, India',
      mode: 'On-campus',
      skills: ['AI/ML', 'Deep Learning', 'CAD Algorithms', 'CGPA: 9.37 / 10'],
      highlights: [
        'Graduated with 9.37 / 10 CGPA (Academic Distinction).',
        'Co-authored 2 peer-reviewed international research publications (Taylor & Francis and Materials Today).',
        'Student Coordinator at Career Guidance Center & Product Manager at Venture Development Center.'
      ],
      logoText: 'GITAM',
      badgeColor: 'bg-moss-600 text-white'
    }
  ];

  return (
    <section id="roadmap" className="py-14 border-t-2 border-forest-900 bg-sage-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-forest-900 text-forest-900 font-mono text-xs font-bold mb-3 shadow-coder">
            <Compass className="w-3.5 h-3.5 text-sienna-600" />
            <span>git log --career --graph</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-forest-900 tracking-tight">
            Career Roadmap & Experience
          </h2>
          <p className="text-sm sm:text-base text-forest-900/80 mt-2 font-medium">
            Chronological progression from academic distinction at GITAM to Associate 2 DevOps engineering at PwC (latest on top).
          </p>
        </div>

        {/* Timeline (Latest on Top) - Centered Container */}
        <div className="max-w-3xl mx-auto">
          <div className="relative border-l-2 border-forest-900 pl-6 sm:pl-10 space-y-8">
            {milestones.map((item, idx) => (
              <div key={idx} className="relative group">
                
                {/* Timeline Node Badge */}
                <div className={`absolute -left-[39px] sm:-left-[53px] top-4 w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-forest-900 flex items-center justify-center font-mono text-xs font-black shadow-coder ${
                  item.isCurrent ? 'bg-sienna-600 text-white' : 'bg-white text-forest-900'
                }`}>
                  {idx + 1}
                </div>

                {/* Milestone Card */}
                <div className={`bg-white border-2 border-forest-900 rounded-2xl p-6 sm:p-7 shadow-coder-lg relative transition-all hover:translate-x-1 ${
                  item.isCurrent ? 'ring-2 ring-sienna-600/40' : ''
                }`}>
                
                {item.isCurrent && (
                  <div className="absolute -top-3.5 right-6 bg-sienna-600 text-white font-mono text-[11px] font-bold px-3 py-0.5 rounded-full border-2 border-forest-900 shadow-coder">
                    ★ PRESENT ACTIVE ROLE
                  </div>
                )}

                {/* Card Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-forest-900/10 pb-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`px-3 py-1.5 rounded-xl border-2 border-forest-900 font-mono font-black text-xs sm:text-sm tracking-wider shadow-coder ${item.badgeColor}`}>
                      {item.logoText}
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-black text-forest-900">
                        {item.role}
                      </h3>
                      <div className="text-xs sm:text-sm font-mono font-bold text-sienna-600">
                        {item.organization}
                      </div>
                    </div>
                  </div>

                  <div className="flex sm:flex-col sm:items-end gap-2 sm:gap-0.5 text-xs font-mono font-bold text-forest-900/70">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-moss-600" />
                      {item.period}
                    </span>
                    <span className="text-[11px] text-forest-900/60 font-semibold">
                      ({item.duration} • {item.mode})
                    </span>
                  </div>
                </div>

                {/* Highlights */}
                <ul className="space-y-1.5 mb-4">
                  {item.highlights.map((h, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2 text-xs sm:text-sm text-forest-900/90 leading-relaxed font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-moss-600 flex-shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-forest-900/10">
                  {item.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-[10px] font-mono font-bold bg-sage-100 text-forest-900 px-2.5 py-0.5 rounded border border-forest-900"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>

            </div>
          ))}
          </div>
        </div>

      </div>
    </section>
  );
}
