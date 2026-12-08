import React from 'react';
import { ArrowUp, Mail, Plane, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

interface FooterProps {
  onOpenTerminal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTerminal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-950/40 relative z-10 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col space-y-8">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-zinc-900 dark:bg-zinc-800 border border-zinc-700/50 flex items-center justify-center text-amber-500 font-display font-bold text-xs tracking-wider">
              AK
            </div>
            <div>
              <span className="font-display font-bold text-sm text-zinc-900 dark:text-white block">
                Ayaan Kapoor
              </span>
              <span className="text-[11px] font-mono-code text-zinc-600 dark:text-zinc-300">
                CS Student • Developer • Quant Explorer • Aviation
              </span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4 text-xs font-mono-code">
            <a
              href="https://github.com/Ayaan-20-11"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 dark:text-zinc-400 hover:text-amber-500 transition-colors flex items-center space-x-1"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/ayaan-kapoor/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 dark:text-zinc-400 hover:text-sky-400 transition-colors flex items-center space-x-1"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href="mailto:ayaankapoor2011@gmail.com"
              className="text-zinc-600 dark:text-zinc-400 hover:text-amber-500 transition-colors flex items-center space-x-1"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
            {onOpenTerminal && (
              <button
                onClick={onOpenTerminal}
                className="text-zinc-600 dark:text-zinc-400 hover:text-amber-500 transition-colors flex items-center space-x-1 cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Console</span>
              </button>
            )}
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-xs font-mono-code text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white p-2 rounded-xl border border-zinc-300 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700 transition-all cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom copyright and legal disclaimer */}
        <div className="pt-6 border-t border-zinc-200/60 dark:border-zinc-800/60 flex flex-col sm:flex-row items-start sm:items-center justify-between text-[11px] font-mono-code text-zinc-600 dark:text-zinc-300 gap-3">
          <p>
            © {new Date().getFullYear()} Ayaan Kapoor. Built with React, TypeScript, Tailwind CSS & Framer Motion.
          </p>
          <p className="flex items-center space-x-1">
            <span>Sky is not the limit</span>
            <Plane className="w-3 h-3 text-amber-500 inline ml-1" />
          </p>
        </div>

      </div>
    </footer>
  );
};
