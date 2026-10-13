import React from 'react';
import { ArrowUp, Cpu, Youtube, Instagram, Github, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-900">
          {/* Brand & Tagline */}
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-white text-base">L SREE AKHIL</span>
              <p className="text-xs text-slate-400">
                Grade 6 Maker · Electronics &amp; Robotics Engineer · Karate Yellow Belt
              </p>
            </div>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-4 text-slate-400">
            <a
              href="https://www.youtube.com/@MrMLP786"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:text-red-400 hover:border-red-400/40 transition-colors"
              title="YouTube: Mr MLP"
            >
              <Youtube className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/tech_with_sree_akhil"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:text-pink-400 hover:border-pink-400/40 transition-colors"
              title="Instagram: @tech_with_sree_akhil"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/mrviswakarmaengineer-code"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:text-white hover:border-slate-600 transition-colors"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-cyan-400 border border-slate-800 hover:border-slate-700 text-xs font-semibold transition-all cursor-pointer group"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Copyright & Info */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            &copy; {new Date().getFullYear()} L SREE AKHIL. All rights reserved. Sri Sri Paramahansa Yogananda Vidyalaya (DAV Chennai).
          </p>
          <p className="flex items-center gap-1.5">
            <span>Built with Arduino, Electronics, Code &amp; Karate Focus</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
