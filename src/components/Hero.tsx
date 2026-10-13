import React from 'react';
import { ArrowRight, Mail, Youtube, Instagram, ShieldCheck, Award, Wrench, BookOpen, Cpu, Zap, Radio, MapPin } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden circuit-grid">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none hero-glow" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Clean unboxed kicker with typographic separator */}
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-400 mb-4 tracking-wide uppercase">
              <span>Electronics Engineering & Robotics</span>
              <span aria-hidden="true">·</span>
              <span>Karate Yellow Belt</span>
              <span aria-hidden="true">·</span>
              <span>Grade 6</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
              Hi, I am <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-emerald-400">
                L SREE AKHIL
              </span>
            </h1>

            {/* Official Bio */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl">
              "I am L Sree Akhil, a Grade 6 student with a passion for Electronics Engineering,
              Robotics, and Web/App Design. Combining hardware and software, I build real-world
              projects like my <span className="text-cyan-300 font-medium">Waste Carrying Robot</span>,{' '}
              <span className="text-cyan-300 font-medium">Smart Dustbin</span>, interactive learning sites for kids,
              and mobile app controllers. Powered by the focus and discipline I practice as a{' '}
              <span className="text-amber-300 font-medium">Karate Yellow Belt</span>, I love sharing my tech journey on{' '}
              <a
                href="https://www.youtube.com/@MrMLP786"
                target="_blank"
                rel="noreferrer"
                className="text-red-400 hover:text-red-300 font-medium underline underline-offset-4 decoration-red-400/40 inline-flex items-center gap-1"
              >
                YouTube (Mr MLP)
              </a>{' '}
              and{' '}
              <a
                href="https://www.instagram.com/tech_with_sree_akhil"
                target="_blank"
                rel="noreferrer"
                className="text-pink-400 hover:text-pink-300 font-medium underline underline-offset-4 decoration-pink-400/40 inline-flex items-center gap-1"
              >
                Instagram (@tech_with_sree_akhil)
              </a>{' '}
              to inspire other young makers to build the future!"
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-8">
              <a
                href="#projects"
                className="px-6 py-3.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-300 hover:to-emerald-300 rounded-xl shadow-lg shadow-cyan-500/25 transition-all flex items-center gap-2 group cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="px-6 py-3.5 text-sm font-semibold text-slate-200 hover:text-white bg-slate-900/90 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 rounded-xl transition-all flex items-center gap-2 cursor-pointer"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social channels bar */}
            <div className="flex items-center gap-6 text-xs text-slate-400 pt-2 border-t border-slate-800/80">
              <span className="font-medium text-slate-500 uppercase tracking-wider">Follow My Tech Journey:</span>
              <a
                href="https://www.youtube.com/@MrMLP786"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-slate-300 hover:text-red-400 transition-colors"
              >
                <Youtube className="w-4 h-4 text-red-500" />
                <span>Mr MLP (@MrMLP786)</span>
              </a>
              <span aria-hidden="true" className="text-slate-700">·</span>
              <a
                href="https://www.instagram.com/tech_with_sree_akhil"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-slate-300 hover:text-pink-400 transition-colors"
              >
                <Instagram className="w-4 h-4 text-pink-500" />
                <span>@tech_with_sree_akhil</span>
              </a>
            </div>
          </div>

          {/* Right Column: High-Tech Maker Specification Card (No Personal Face Photo) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Outer decorative ambient glow frame */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500/30 to-emerald-500/20 rounded-3xl blur-md opacity-75" />

              <div className="relative rounded-2xl overflow-hidden bg-slate-900/95 border border-slate-800/90 shadow-2xl p-6 sm:p-7 space-y-6">
                {/* Header Badge */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base">L SREE AKHIL</h3>
                      <p className="text-xs text-cyan-400 font-mono">Electronics &amp; Robotics Maker</p>
                    </div>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 font-medium">
                    Yellow Belt
                  </span>
                </div>

                {/* Institution & Address */}
                <div className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-800/80 space-y-1.5 text-xs">
                  <div className="flex items-start gap-2 text-slate-300">
                    <BookOpen className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-white">Sri Sri Paramahansa Yogananda Vidyalaya</div>
                      <div className="text-[11px] text-slate-400">
                        Kutheganipalli, Matam Santhampalle, Andhra Pradesh 517401
                      </div>
                      <div className="text-[11px] text-cyan-300 font-medium mt-0.5">
                        Managed By DAV Groups of Chennai
                      </div>
                    </div>
                  </div>
                </div>

                {/* Karate Mentorship Info */}
                <div className="p-3.5 bg-slate-950/80 rounded-xl border border-slate-800/80 text-xs">
                  <div className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-white">Karate Discipline &amp; Mentorship</div>
                      <div className="text-slate-300 mt-0.5">
                        Yellow Belt practitioner training under:
                      </div>
                      <div className="text-emerald-300 font-medium mt-0.5">
                        RENSHI Ekambaram
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Black Belt 6th Dan · A.P Chief Director
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hardware Build Status */}
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="p-2.5 bg-slate-950/60 rounded-lg border border-slate-800 flex items-center gap-2">
                    <Wrench className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span className="text-slate-300">Waste Carrying Robot</span>
                  </div>
                  <div className="p-2.5 bg-slate-950/60 rounded-lg border border-slate-800 flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="text-slate-300">Smart Dustbin</span>
                  </div>
                </div>

                {/* Direct Contact Kicker */}
                <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span>email: mrviswakarmaengineer@gmail.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Claim-to-Proof Adjacency Row: Full width below hero split */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-slate-900/60 backdrop-blur-sm border border-slate-800/80 rounded-2xl shadow-xl">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-bold text-white tabular-nums">5 NELTAS Medals</div>
              <div className="text-xs text-slate-400">2 M-CAT · 2 S-CAT · 1 E-CAT</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-bold text-white tabular-nums">6 Silverzone Medals</div>
              <div className="text-xs text-slate-400">Eng, Sci, Math, Comp, GK, Soc</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-bold text-white">Karate Yellow Belt</div>
              <div className="text-xs text-slate-400">Renshi Ekambaram, 6th Dan</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg font-bold text-white">Grade 6 CBSE</div>
              <div className="text-xs text-slate-400">DAV Groups of Chennai</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
