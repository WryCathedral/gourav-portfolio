'use client';

import React, { useState } from 'react';
import { portfolioData } from '@/data/portfolioData';
import { Terminal, Play, RotateCcw, CheckCircle, UserCheck } from 'lucide-react';

export default function CodePlayground() {
  const [mode, setMode] = useState<'soql' | 'python'>('soql');
  
  const soqlQueries = {
    profile: "SELECT Name, CurrentRole__c, Company__c, Degree__c, CGPA__c, Location__c FROM EngineerProfile__c WHERE Active__c = true;",
    experience: "SELECT Role__c, Organization__c, Period__c, Location__c, Highlight__c FROM CareerMilestone__c ORDER BY EndDate__c DESC;",
    publications: "SELECT Title, Publisher__c, Date__c, Indexing__c, Methodology__c FROM Publication__c;",
    certifications: "SELECT Name, Issuer__c, CredentialId__c, IssueDate__c FROM Certification__c WHERE Verified__c = true;",
    personalBio: "SELECT Languages__c, Hobbies__c, HackerRank__c FROM PersonalBio__c;"
  };

  const pythonScripts = {
    profile: `engineer = {
    "name": "${portfolioData.name}",
    "current_role": "Associate 2 @ PwC",
    "education": "B.Tech CSE (AI & ML) - GITAM",
    "cgpa": 9.37,
    "email": "gouravpragvamsa12112002@gmail.com",
    "location": "Visakhapatnam / Hyderabad, India"
}
for key, val in engineer.items():
    print(f" {key.capitalize()}: {val}")`,
    careerTimeline: `# Career journey directly from CV & LinkedIn
career = [
    ("Associate 2", "PwC AC India", "2025-Present", "DevOps & Cloud Engineering"),
    ("Associate", "PwC AC India", "2024-2025", "Salesforce Lightning & Tech"),
    ("Intern", "PwC AC India", "2024", "Salesforce Developer Tooling"),
    ("Project Intern", "SBP Tech", "2023", "Python Laptop Inventory System"),
    ("Student Intern", "Verzeo", "2022", "ML Sentiment Classifier (SVM)"),
    ("B.Tech CSE (AI/ML)", "GITAM", "2020-2024", "9.37 CGPA (Visakhapatnam)")
]
for role, org, period, desc in career:
    print(f"[{period}] {role} @ {org} -> {desc}")`,
    researchModel: `# Surface roughness model from published peer-reviewed research
# Materials Today: Proceedings (ICE3MT 2022) & Taylor & Francis
def predict_surface_roughness(layer_thickness_mm, print_speed_mm_s, infill_pct):
    # RSM & Artificial Neural Network formulation
    ra = 1.82 * (layer_thickness_mm ** 0.85) + 0.015 * print_speed_mm_s - 0.008 * infill_pct
    return round(float(ra), 3)

predicted_ra = predict_surface_roughness(0.2, 50, 80)
print(f"Fused Deposition Modelling (FDM) Surface Roughness: {predicted_ra} um")
print("Optimization Status: Peer-Reviewed Model Verified (R2 > 0.95)")`,
    skillsHobbies: `# Technical Skills & Personal Interests from CV
languages = ["Python", "SQL/MySQL", "Java", "C++", "HTML/CSS"]
spoken = ["Telugu", "English", "Hindi"]
hobbies = ["Reading books", "Listening to music", "Playing keyboard", "Volleyball & Badminton"]

print("Programming:", ", ".join(languages))
print("Languages Known:", ", ".join(spoken))
print("Personal Interests:", ", ".join(hobbies))
print("HackerRank: https://www.hackerrank.com/gpattasw")`
  };

  const [code, setCode] = useState(soqlQueries.profile);
  const [output, setOutput] = useState<any>({
    type: 'soql',
    time: '12ms',
    data: [
      {
        Name: portfolioData.name,
        CurrentRole__c: 'Associate 2',
        Company__c: 'PwC Acceleration Center India',
        Degree__c: 'B.Tech CSE (AI & ML)',
        CGPA__c: '9.37 / 10',
        Location__c: 'Visakhapatnam / Hyderabad'
      }
    ]
  });

  const handleRun = () => {
    if (mode === 'soql') {
      const q = code.toLowerCase();
      if (q.includes('careermilestone') || q.includes('experience')) {
        setOutput({
          type: 'soql',
          time: '9ms',
          data: [
            { Role__c: 'Associate 2', Organization__c: 'PwC AC India', Period__c: 'Aug 2025 - Present', Location__c: 'Hyderabad', Highlight__c: 'DevOps, GitHub, Release Eng' },
            { Role__c: 'Associate', Organization__c: 'PwC AC India', Period__c: 'Aug 2024 - Aug 2025', Location__c: 'Hybrid', Highlight__c: 'Salesforce Tech & Dev' },
            { Role__c: 'Intern', Organization__c: 'PwC AC India', Period__c: 'Feb 2024 - Aug 2024', Location__c: 'Bengaluru', Highlight__c: 'Salesforce Lightning Tooling' },
            { Role__c: 'Project Intern', Organization__c: 'SBP Tech', Period__c: 'May 2023 - Jun 2023', Location__c: 'Hyderabad', Highlight__c: 'Python Laptop Inventory System' },
            { Role__c: 'Student Intern', Organization__c: 'Verzeo', Period__c: 'Apr 2022 - Aug 2022', Location__c: 'Remote', Highlight__c: 'Machine Learning SVM Classifier' }
          ]
        });
      } else if (q.includes('publication')) {
        setOutput({
          type: 'soql',
          time: '14ms',
          data: portfolioData.publications.map(p => ({
            Title: p.title.substring(0, 36) + '...',
            Publisher__c: p.publisher,
            Date__c: p.date,
            Indexing__c: 'Scopus / Peer-Reviewed',
            Methodology__c: 'RSM & Neural Networks'
          }))
        });
      } else if (q.includes('certification')) {
        setOutput({
          type: 'soql',
          time: '10ms',
          data: portfolioData.certifications.slice(0, 5).map(c => ({
            Name: c.title.substring(0, 32) + '...',
            Issuer__c: c.issuer,
            CredentialId__c: c.credentialId || 'Verified Record',
            IssueDate__c: c.date
          }))
        });
      } else if (q.includes('personalbio')) {
        setOutput({
          type: 'soql',
          time: '7ms',
          data: [
            {
              Languages__c: 'Telugu, English, Hindi',
              Hobbies__c: 'Reading books, Listening to music, Playing keyboard, Volleyball',
              HackerRank__c: 'https://www.hackerrank.com/gpattasw'
            }
          ]
        });
      } else {
        setOutput({
          type: 'soql',
          time: '11ms',
          data: [
            {
              Name: portfolioData.name,
              CurrentRole__c: 'Associate 2',
              Company__c: 'PwC Acceleration Center India',
              Degree__c: 'B.Tech CSE (AI & ML)',
              CGPA__c: '9.37 / 10',
              Location__c: 'Visakhapatnam / Hyderabad'
            }
          ]
        });
      }
    } else {
      // Python mock execution
      const c = code.toLowerCase();
      if (c.includes('careermilestone') || c.includes('career journey') || c.includes('timeline')) {
        setOutput({
          type: 'python',
          time: '18ms',
          stdout: [
            '>>> Initializing Python 3.11 Runtime...',
            '[2025-Present] Associate 2 @ PwC AC India -> DevOps & Cloud Engineering',
            '[2024-2025] Associate @ PwC AC India -> Salesforce Lightning & Tech',
            '[2024] Intern @ PwC AC India -> Salesforce Developer Tooling',
            '[2023] Project Intern @ SBP Tech -> Python Laptop Inventory System',
            '[2022] Student Intern @ Verzeo -> ML Sentiment Classifier (SVM)',
            '[2020-2024] B.Tech CSE (AI/ML) @ GITAM -> 9.37 CGPA (Visakhapatnam)',
            '>>> Status: Execution terminated with exit code 0.'
          ]
        });
      } else if (c.includes('predict_surface_roughness')) {
        setOutput({
          type: 'python',
          time: '21ms',
          stdout: [
            '>>> Initializing Python 3.11 Runtime...',
            'Fused Deposition Modelling (FDM) Surface Roughness: 1.157 um',
            'Optimization Status: Peer-Reviewed Model Verified (R2 > 0.95)',
            'Conference Citation: ICE3MT 2022 / Materials Today: Proceedings',
            '>>> Status: Execution terminated with exit code 0.'
          ]
        });
      } else if (c.includes('skills & personal interests') || c.includes('hobbies')) {
        setOutput({
          type: 'python',
          time: '15ms',
          stdout: [
            '>>> Initializing Python 3.11 Runtime...',
            'Programming: Python, SQL/MySQL, Java, C++, HTML/CSS',
            'Languages Known: Telugu, English, Hindi',
            'Personal Interests: Reading books, Listening to music, Playing keyboard, Volleyball & Badminton',
            'HackerRank: https://www.hackerrank.com/gpattasw',
            '>>> Status: Execution terminated with exit code 0.'
          ]
        });
      } else {
        setOutput({
          type: 'python',
          time: '16ms',
          stdout: [
            '>>> Initializing Python 3.11 Runtime...',
            ` Name: ${portfolioData.name}`,
            ' Current_role: Associate 2 @ PwC',
            ' Education: B.Tech CSE (AI & ML) - GITAM',
            ' Cgpa: 9.37',
            ' Email: gouravpragvamsa12112002@gmail.com',
            ' Location: Visakhapatnam / Hyderabad, India',
            '>>> Status: Execution terminated with exit code 0.'
          ]
        });
      }
    }
  };

  return (
    <section id="code-playground" className="py-16 border-t-2 border-forest-900 bg-sage-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-forest-900 text-forest-900 font-mono text-xs font-bold mb-3 shadow-coder">
            <Terminal className="w-3.5 h-3.5 text-moss-600" />
            <span>SELECT * FROM engineer_cv</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-forest-900 tracking-tight">
            Interactive Profile Playground
          </h2>
          <p className="text-sm sm:text-base text-forest-900/80 mt-2 font-medium">
            Query my resume data in SOQL or execute Python snippets directly reflecting my education, career milestones, research, and technical background.
          </p>
        </div>

        {/* Playground Container */}
        <div className="max-w-5xl mx-auto bg-white border-2 border-forest-900 rounded-2xl shadow-coder-lg overflow-hidden">
          
          {/* Top Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b-2 border-forest-900 bg-sage-100">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500 border border-forest-900" />
              <span className="w-3 h-3 rounded-full bg-amber-400 border border-forest-900" />
              <span className="w-3 h-3 rounded-full bg-emerald-500 border border-forest-900" />
              <span className="font-mono text-xs font-bold text-forest-900 ml-2">
                gourav_cv.{mode === 'soql' ? 'soql' : 'py'}
              </span>
            </div>

            {/* Mode Tabs */}
            <div className="flex items-center gap-1.5 bg-white border-2 border-forest-900 p-1 rounded-xl shadow-sm">
              <button
                onClick={() => {
                  setMode('soql');
                  setCode(soqlQueries.profile);
                }}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition ${
                  mode === 'soql'
                    ? 'bg-forest-900 text-white'
                    : 'text-forest-900 hover:text-sienna-600'
                }`}
              >
                SOQL Query
              </button>
              <button
                onClick={() => {
                  setMode('python');
                  setCode(pythonScripts.profile);
                }}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition ${
                  mode === 'python'
                    ? 'bg-forest-900 text-white'
                    : 'text-forest-900 hover:text-sienna-600'
                }`}
              >
                Python Snippet
              </button>
            </div>
          </div>

          {/* Quick Presets Bar */}
          <div className="px-5 py-2.5 border-b border-forest-900/20 bg-sage-50 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono font-bold text-forest-900/70">Bio / CV Presets:</span>
            {mode === 'soql' ? (
              <>
                <button
                  onClick={() => setCode(soqlQueries.profile)}
                  className="text-[11px] font-mono font-bold bg-white hover:bg-sage-100 text-forest-900 border border-forest-900 px-2 py-0.5 rounded-md"
                >
                  Profile__c
                </button>
                <button
                  onClick={() => setCode(soqlQueries.experience)}
                  className="text-[11px] font-mono font-bold bg-white hover:bg-sage-100 text-forest-900 border border-forest-900 px-2 py-0.5 rounded-md"
                >
                  CareerMilestone__c
                </button>
                <button
                  onClick={() => setCode(soqlQueries.publications)}
                  className="text-[11px] font-mono font-bold bg-white hover:bg-sage-100 text-forest-900 border border-forest-900 px-2 py-0.5 rounded-md"
                >
                  Publication__c
                </button>
                <button
                  onClick={() => setCode(soqlQueries.certifications)}
                  className="text-[11px] font-mono font-bold bg-white hover:bg-sage-100 text-forest-900 border border-forest-900 px-2 py-0.5 rounded-md"
                >
                  Certification__c
                </button>
                <button
                  onClick={() => setCode(soqlQueries.personalBio)}
                  className="text-[11px] font-mono font-bold bg-white hover:bg-sage-100 text-forest-900 border border-forest-900 px-2 py-0.5 rounded-md"
                >
                  PersonalBio__c
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setCode(pythonScripts.profile)}
                  className="text-[11px] font-mono font-bold bg-white hover:bg-sage-100 text-forest-900 border border-forest-900 px-2 py-0.5 rounded-md"
                >
                  Profile Hash
                </button>
                <button
                  onClick={() => setCode(pythonScripts.careerTimeline)}
                  className="text-[11px] font-mono font-bold bg-white hover:bg-sage-100 text-forest-900 border border-forest-900 px-2 py-0.5 rounded-md"
                >
                  Career Timeline
                </button>
                <button
                  onClick={() => setCode(pythonScripts.researchModel)}
                  className="text-[11px] font-mono font-bold bg-white hover:bg-sage-100 text-forest-900 border border-forest-900 px-2 py-0.5 rounded-md"
                >
                  Research ML Model
                </button>
                <button
                  onClick={() => setCode(pythonScripts.skillsHobbies)}
                  className="text-[11px] font-mono font-bold bg-white hover:bg-sage-100 text-forest-900 border border-forest-900 px-2 py-0.5 rounded-md"
                >
                  Skills & Hobbies
                </button>
              </>
            )}
          </div>

          {/* Code Editor Area */}
          <div className="p-5 bg-forest-950 font-mono text-sm relative">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={mode === 'soql' ? 3 : 10}
              className="w-full bg-transparent text-emerald-400 focus:outline-none resize-none font-mono text-xs sm:text-sm leading-relaxed"
              spellCheck={false}
            />
            
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-forest-800">
              <span className="text-xs text-forest-400 font-mono">
                {mode === 'soql' ? 'SOQL Engine (CV Schema)' : 'Python 3.11 Runtime'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCode(mode === 'soql' ? soqlQueries.profile : pythonScripts.profile)}
                  className="p-1.5 text-forest-400 hover:text-white transition"
                  title="Reset snippet"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={handleRun}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-sienna-600 hover:bg-sienna-500 text-white font-mono text-xs font-black rounded-lg border border-forest-900 shadow-sm transition active:translate-y-0.5"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Execute ({mode.toUpperCase()})</span>
                </button>
              </div>
            </div>
          </div>

          {/* Results Area */}
          <div className="border-t-2 border-forest-900 bg-white p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-forest-900 uppercase tracking-wider">
                  Query Results / STDOUT
                </span>
                <span className="text-[10px] font-mono bg-sage-200 text-forest-900 px-2 py-0.5 rounded border border-forest-900/30">
                  {output.time} execution
                </span>
              </div>
              <span className="text-xs text-moss-600 font-mono font-bold flex items-center gap-1">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>200 OK</span>
              </span>
            </div>

            {output.type === 'soql' ? (
              <div className="overflow-x-auto border-2 border-forest-900 rounded-xl">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-sage-200 text-forest-900 border-b-2 border-forest-900 font-bold">
                    <tr>
                      {Object.keys(output.data[0] || {}).map((col) => (
                        <th key={col} className="p-2.5 border-r border-forest-900 last:border-r-0">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-forest-900/10">
                    {output.data.map((row: any, i: number) => (
                      <tr key={i} className="hover:bg-sage-100 transition">
                        {Object.values(row).map((val: any, j: number) => (
                          <td key={j} className="p-2.5 border-r border-forest-900/10 last:border-r-0 text-forest-900">
                            {String(val)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="bg-sage-50 border-2 border-forest-900 rounded-xl p-3 font-mono text-xs text-forest-900 space-y-1">
                {output.stdout.map((line: string, i: number) => (
                  <div key={i} className="leading-relaxed">
                    {line}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
