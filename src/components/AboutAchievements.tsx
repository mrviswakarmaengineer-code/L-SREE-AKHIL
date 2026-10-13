import React, { useState } from 'react';
import { GraduationCap, Award, Shield, CheckCircle2, ChevronRight, Medal } from 'lucide-react';

export const AboutAchievements: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'neltas' | 'silverzone'>('all');

  const neltasAchievements = [
    {
      title: 'M-CAT (Mathematics) Gold Medal #1',
      organization: 'NELTAS International Assessment',
      category: 'NELTAS',
      medal: 'Gold Medal',
      detail: 'Mathematical reasoning, numerical problem solving, and analytical calculations',
    },
    {
      title: 'M-CAT (Mathematics) Gold Medal #2',
      organization: 'NELTAS International Assessment',
      category: 'NELTAS',
      medal: 'Gold Medal',
      detail: 'Advanced mathematical logic and applied problem formulation',
    },
    {
      title: 'S-CAT (Science) Gold Medal #1',
      organization: 'NELTAS International Assessment',
      category: 'NELTAS',
      medal: 'Gold Medal',
      detail: 'Physical sciences, empirical scientific concepts, and inquiry',
    },
    {
      title: 'S-CAT (Science) Gold Medal #2',
      organization: 'NELTAS International Assessment',
      category: 'NELTAS',
      medal: 'Gold Medal',
      detail: 'Applied scientific understanding and principles of mechanics and energy',
    },
    {
      title: 'E-CAT (English) Gold Medal',
      organization: 'NELTAS International Assessment',
      category: 'NELTAS',
      medal: 'Gold Medal',
      detail: 'English communication, linguistic precision, and comprehension aptitude',
    },
  ];

  const silverzoneAchievements = [
    {
      title: 'Silverzone English Olympiad',
      organization: 'Silverzone Foundation',
      category: 'Silverzone',
      medal: '1 Medal',
      detail: 'Grammar, vocabulary, and contextual English analytical skills',
    },
    {
      title: 'Silverzone Science Olympiad',
      organization: 'Silverzone Foundation',
      category: 'Silverzone',
      medal: '1 Medal',
      detail: 'Physics, chemistry, biology, and scientific logic foundations',
    },
    {
      title: 'Silverzone Mathematics Olympiad',
      organization: 'Silverzone Foundation',
      category: 'Silverzone',
      medal: '1 Medal',
      detail: 'Algorithmic math problems, quantitative reasoning, and geometry',
    },
    {
      title: 'Silverzone Computers / Informatics Olympiad',
      organization: 'Silverzone Foundation',
      category: 'Silverzone',
      medal: '1 Medal',
      detail: 'Computer architecture, logical processing, algorithms, and technology',
    },
    {
      title: 'Silverzone General Knowledge Olympiad',
      organization: 'Silverzone Foundation',
      category: 'Silverzone',
      medal: '1 Medal',
      detail: 'Current technological affairs, world sciences, and global knowledge',
    },
    {
      title: 'Silverzone Social Studies Olympiad',
      organization: 'Silverzone Foundation',
      category: 'Silverzone',
      medal: '1 Medal',
      detail: 'Civic structures, geographical principles, and social sciences',
    },
  ];

  const allAchievements = [...neltasAchievements, ...silverzoneAchievements];

  const displayedAchievements =
    activeTab === 'all'
      ? allAchievements
      : activeTab === 'neltas'
      ? neltasAchievements
      : silverzoneAchievements;

  return (
    <section id="about" className="py-20 bg-slate-950 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="text-xs font-semibold text-cyan-400 tracking-wider uppercase mb-2">
            Academic Grounding &amp; Mentorship
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About &amp; Achievements
          </h2>
          <p className="mt-3 text-base text-slate-400 max-w-2xl">
            A solid academic foundation in CBSE sciences and mathematics, strengthened by the focus and discipline of traditional martial arts.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Card 1: Education */}
          <div className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-7 flex flex-col justify-between hover:border-cyan-500/40 transition-all group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 transition-transform">
                <GraduationCap className="w-6 h-6" />
              </div>

              <div className="text-xs text-slate-400 font-medium mb-1">
                Academic Institution
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Grade 6 CBSE Student
              </h3>

              <div className="text-sm font-semibold text-cyan-300 mb-3">
                Sri Sri Paramahansa Yogananda Vidyalaya
              </div>

              <p className="text-xs text-slate-400 leading-relaxed mb-4">
                Kutheganipalli, Matam Santhampalle, Andhra Pradesh 517401
              </p>

              <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-xs text-slate-300 mb-6">
                <span className="text-cyan-400 font-semibold">Managed By: </span>
                DAV Groups of Chennai
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80 text-xs text-slate-400 space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Rigorous DAV pedagogical curriculum</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Hands-on experimentation in Science &amp; Mathematics</span>
              </div>
            </div>
          </div>

          {/* Card 2: Olympiad Medals */}
          <div className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-7 flex flex-col justify-between hover:border-amber-500/40 transition-all group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
                <Medal className="w-6 h-6" />
              </div>

              <div className="text-xs text-slate-400 font-medium mb-1">
                National &amp; International Contests
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                11 Olympiad Medals
              </h3>

              <div className="text-sm font-semibold text-amber-300 mb-3">
                NELTAS &amp; Silverzone Olympiads
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                Demonstrated high-level cognitive aptitude, analytical thinking, and subject mastery across competitive national exam platforms.
              </p>

              <div className="space-y-1.5 text-xs text-slate-300 mb-6">
                <div className="flex items-center justify-between p-2 bg-slate-950/80 rounded-lg border border-slate-800">
                  <span className="text-amber-400 font-medium">NELTAS Medals:</span>
                  <span className="font-mono text-white">2 M-CAT · 2 S-CAT · 1 E-CAT</span>
                </div>
                <div className="flex items-center justify-between p-2 bg-slate-950/80 rounded-lg border border-slate-800">
                  <span className="text-amber-400 font-medium">Silverzone Medals:</span>
                  <span className="font-mono text-white">6 Subjects (1 each)</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80 text-xs text-slate-400 space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Certified Medals across Science, Math, Eng &amp; Computers</span>
              </div>
            </div>
          </div>

          {/* Card 3: Martial Arts */}
          <div className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-7 flex flex-col justify-between hover:border-emerald-500/40 transition-all group">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-6 h-6" />
              </div>

              <div className="text-xs text-slate-400 font-medium mb-1">
                Martial Arts &amp; Discipline
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Karate Yellow Belt
              </h3>

              <div className="text-sm font-semibold text-emerald-300 mb-3">
                Mentored by Master Sensei
              </div>

              <div className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-800 text-xs space-y-1 mb-4">
                <div className="font-bold text-white">RENSHI Ekambaram</div>
                <div className="text-emerald-400 font-medium">Black Belt 6th Dan</div>
                <div className="text-slate-400">A.P Chief Director</div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                Practicing under the guidance of Renshi Ekambaram, instilling intense focus, patience, humility, and the calm mindset required for hardware engineering.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800/80 text-xs text-slate-400 space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Kihon fundamentals &amp; Dojo discipline</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Patience applied directly to electronics debugging</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Olympiad Medal Ledger */}
        <div id="achievements" className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="text-xl font-bold text-white">
                Official Olympiad Medals Ledger
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Verified medals won across NELTAS (M-CAT, S-CAT, E-CAT) and Silverzone Foundation.
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-800 text-xs">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                  activeTab === 'all'
                    ? 'bg-slate-800 text-cyan-300 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                All Medals ({allAchievements.length})
              </button>
              <button
                onClick={() => setActiveTab('neltas')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                  activeTab === 'neltas'
                    ? 'bg-slate-800 text-cyan-300 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                NELTAS (5)
              </button>
              <button
                onClick={() => setActiveTab('silverzone')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer ${
                  activeTab === 'silverzone'
                    ? 'bg-slate-800 text-cyan-300 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Silverzone (6)
              </button>
            </div>
          </div>

          <div className="divide-y divide-slate-800/60">
            {displayedAchievements.map((item, idx) => (
              <div
                key={idx}
                className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group hover:bg-slate-800/20 px-2 rounded-lg transition-colors"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                    <Medal className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      {item.title}
                    </h4>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                      <span>{item.organization}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      {item.detail}
                    </p>
                  </div>
                </div>

                <div className="flex items-center sm:self-center gap-3 shrink-0">
                  <span className="text-xs font-semibold text-amber-300 px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/20">
                    {item.medal}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
