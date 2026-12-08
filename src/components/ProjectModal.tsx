import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, 
  ExternalLink, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { GithubIcon } from './Icons';
import type { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Keyboard shortcut: Press Escape to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose]);

  if (!project) return null;

  return createPortal(
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-6 lg:p-8 bg-zinc-950/85 backdrop-blur-2xl animate-in fade-in duration-200">
      
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Prominent Floating Close Button (Always visible on top right corner) */}
      <button
        onClick={onClose}
        className="fixed top-4 right-4 sm:top-6 sm:right-8 z-[1000] flex items-center space-x-2 px-3.5 py-2 rounded-full bg-zinc-900/95 hover:bg-zinc-800 text-white border border-amber-500/60 hover:border-amber-400 shadow-2xl backdrop-blur-md transition-all hover:scale-105 cursor-pointer group"
        aria-label="Close modal viewer (Escape)"
        title="Close (ESC)"
      >
        <span className="text-[11px] font-mono-code text-zinc-300 group-hover:text-amber-400 font-semibold hidden sm:inline">ESC</span>
        <div className="w-6 h-6 rounded-full bg-amber-500/20 group-hover:bg-amber-500 flex items-center justify-center text-amber-400 group-hover:text-black transition-colors">
          <X className="w-3.5 h-3.5" />
        </div>
      </button>

      {/* Modal Dialog Container */}
      <div className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-3xl glass-panel bg-white/95 dark:bg-zinc-900/95 border border-zinc-300 dark:border-zinc-800 shadow-2xl p-6 sm:p-8 text-left z-10 flex flex-col space-y-6 mt-6 sm:mt-0">
        
        {/* Top Header Bar */}
        <div className="flex items-start justify-between border-b border-zinc-200 dark:border-zinc-800 pb-5 pr-10">
          <div>
            <div className="flex items-center space-x-2.5 mb-2">
              <span className="text-xs font-mono-code px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 font-semibold">
                {project.category}
              </span>
              <span className="text-xs font-mono-code text-zinc-600 dark:text-zinc-300">
                Status: {project.status}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-zinc-900 dark:text-white">
              {project.name}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              {project.tagline}
            </p>
          </div>
        </div>

        {/* Screenshot Showcase / Media Viewer */}
        {project.images && project.images.length > 0 && (
          <div className="space-y-3">
            <div className="relative w-full h-64 sm:h-80 md:h-96 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-950 flex items-center justify-center">
              <img
                src={project.images[activeImageIndex]}
                alt={`${project.name} preview`}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Thumbnail selector if multiple images */}
            {project.images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto pb-1">
                {project.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImageIndex(i)}
                    className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                      activeImageIndex === i
                        ? 'border-amber-500 scale-105'
                        : 'border-zinc-300 dark:border-zinc-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Problem Statement & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="p-5 rounded-2xl bg-zinc-100/60 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/80">
            <h4 className="text-xs font-mono-code uppercase tracking-wider text-amber-500 font-semibold mb-2">
              The Problem We Solved
            </h4>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {project.problemStatement}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-zinc-100/60 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/80">
            <h4 className="text-xs font-mono-code uppercase tracking-wider text-amber-500 font-semibold mb-2">
              Why I Built It & My Role
            </h4>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              <strong className="text-zinc-900 dark:text-zinc-100 font-semibold">My Role:</strong> {project.myRole} <br />
              {project.whyBuilt}
            </p>
          </div>
        </div>

        {/* Verified Features */}
        <div className="space-y-3">
          <h4 className="text-sm font-display font-bold text-zinc-900 dark:text-white">
            Documented Technical Features
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.features.map((feature, i) => (
              <div key={i} className="flex items-start space-x-2.5 p-3 rounded-xl bg-zinc-100/40 dark:bg-zinc-900/40 border border-zinc-200/50 dark:border-zinc-800/50">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Pills */}
        <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800">
          <span className="text-xs font-mono-code uppercase tracking-wider text-zinc-600 dark:text-zinc-300 block mb-2.5">
            Verified Stack
          </span>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg text-xs font-mono-code bg-zinc-200/60 dark:bg-zinc-800/70 text-zinc-800 dark:text-zinc-200 border border-zinc-300/60 dark:border-zinc-700/60"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer CTAs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center space-x-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-600 text-xs font-semibold text-zinc-900 dark:text-zinc-100 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub Repository ↗</span>
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold transition-all shadow-md"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Deployment ↗</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="text-xs font-mono-code text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
          >
            Close Viewer
          </button>
        </div>

      </div>
    </div>,
    document.body
  );
};
