import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowUpRight, 
  Sparkles, 
  Compass, 
  Terminal, 
  GitPullRequest, 
  Award, 
  ChevronRight,
  Plane,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import { Interactive3DCard } from './Interactive3DCard';

interface HeroProps {
  onExploreProjects: () => void;
  onViewCredentials: () => void;
}

const ROLES = [
  {
    title: 'Full-Stack Developer',
    context: 'Building robust, modern web architectures & scalable tools',
    tag: 'Web & Systems',
    color: 'from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-400'
  },
  {
    title: 'Open Source Contributor',
    context: '23+ Merged/Landed PRs in NoHuman, Checkstyle, OpenFoodFacts & Obsidian Agent',
    tag: 'Community & Code',
    color: 'from-purple-500/20 to-violet-500/20 border-purple-500/30 text-purple-400'
  },
  {
    title: 'AI & Agentic Systems Explorer',
    context: 'Integrating Groq Llama 3.3 70B & Gemini API for autonomous fraud detection',
    tag: 'Artificial Intelligence',
    color: 'from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-400'
  },
  {
    title: 'Quantitative Research Enthusiast',
    context: 'WorldQuant BRAIN Gold Certified • Alpha modeling & financial simulation',
    tag: 'Quantitative Finance',
    color: 'from-yellow-500/20 to-amber-500/20 border-yellow-500/30 text-yellow-400'
  },
  {
    title: 'Aviation & Aerospace Passionate',
    context: 'Fascinated by flight dynamics, avionics, and long-term aviation ventures',
    tag: 'Beyond Code',
    color: 'from-sky-500/20 to-indigo-500/20 border-sky-500/30 text-sky-400'
  }
];

export const Hero: React.FC<HeroProps> = ({ onExploreProjects, onViewCredentials }) => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  // Automatic role switcher every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      handleNextRole();
    }, 4500);
    return () => clearInterval(timer);
  }, [currentRoleIndex]);

  const handleNextRole = () => {
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % ROLES.length);
      setIsFlipping(false);
    }, 220);
  };

  const handleSelectRole = (idx: number) => {
    if (idx === currentRoleIndex) return;
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentRoleIndex(idx);
      setIsFlipping(false);
    }, 200);
  };

  const activeRole = ROLES[currentRoleIndex];

  return (
    <section 
      id="hero" 
      className="relative min-h-[90vh] sm:min-h-[820px] flex flex-col justify-start pt-28 sm:pt-32 lg:pt-36 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* BACKGROUND ARCHITECTURAL DISPLAY TYPOGRAPHY (Inspired by Reel 1) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden">
        <span className="text-[17vw] lg:text-[19vw] font-display font-extrabold text-stroke-subtle opacity-20 tracking-tighter leading-none transform -translate-y-6 sm:translate-y-0">
          AYAAN
        </span>
      </div>

      <div className="relative z-10 max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center mt-2 sm:mt-4">
        
        {/* LEFT COLUMN: Narrative, Headline, Interactive 3D Role Card & CTAs */}
        <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
          
          {/* Eyebrow badge */}
          <motion.div 
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full border border-zinc-300/80 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/60 backdrop-blur-md w-fit shadow-xs"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span className="text-xs font-mono-code text-zinc-700 dark:text-zinc-300 font-medium">
              CS Student @ Newton School of Tech × S-VYASA
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-2"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.08]">
              Building things. <br />
              <span className="bg-gradient-to-r from-amber-500 via-orange-400 to-amber-200 bg-clip-text text-transparent">
                Exploring possibilities.
              </span> <br />
              Thinking beyond boundaries.
            </h1>
          </motion.div>

          {/* Supporting Intro Copy */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl font-normal leading-relaxed"
          >
            I'm <span className="text-zinc-900 dark:text-zinc-100 font-semibold">Ayaan Kapoor</span> — a developer, open-source enthusiast, quantitative research explorer, and aviation lover. I enjoy turning raw ideas into production systems, exploring the frontiers of agentic AI, and contributing to projects that make an impact.
          </motion.p>

          {/* INTERACTIVE 3D ROLE CYCLER / NOTEBOOK FLIP CARD (Inspired by Reel 2) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="pt-1"
          >
            <div className="text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-300 font-mono-code mb-2 flex items-center justify-between max-w-xl">
              <span className="flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Dynamic Focus · Card 0{currentRoleIndex + 1}/0{ROLES.length}</span>
              </span>
              <button 
                onClick={handleNextRole}
                className="hover:text-amber-500 flex items-center space-x-1 transition-colors cursor-pointer"
                title="Next focus card"
              >
                <span>Rotate</span>
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>

            {/* Tactile Flip Card Container */}
            <div 
              onClick={handleNextRole}
              className={`relative cursor-pointer group max-w-xl p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-zinc-100 to-white dark:from-zinc-900/90 dark:to-zinc-950/90 border border-zinc-300/80 dark:border-zinc-800/90 shadow-xl shadow-black/5 dark:shadow-black/40 transition-all duration-300 hover:border-amber-500/50 hover:scale-[1.01] ${
                isFlipping ? 'opacity-40 scale-[0.98]' : 'opacity-100 scale-100'
              }`}
            >
              {/* Binder spiral rings visual metaphor */}
              <div className="absolute -top-2 left-6 flex space-x-2">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-2.5 h-3.5 rounded-sm bg-zinc-300 dark:bg-zinc-800 border border-zinc-400/50 dark:border-zinc-700 shadow-inner" />
                ))}
              </div>

              <div className="flex items-start justify-between">
                <div>
                  <span className={`inline-block text-[11px] font-mono-code px-2 py-0.5 rounded-md border mb-2 bg-gradient-to-r ${activeRole.color}`}>
                    {activeRole.tag}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-zinc-900 dark:text-white">
                    {activeRole.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 font-medium">
                    {activeRole.context}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full bg-zinc-200/80 dark:bg-zinc-800/80 flex items-center justify-center text-zinc-600 dark:text-zinc-400 group-hover:text-amber-500 group-hover:bg-amber-500/10 transition-colors">
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>

              {/* Progress dots */}
              <div className="flex space-x-1.5 mt-4 pt-3 border-t border-zinc-200 dark:border-zinc-800/60">
                {ROLES.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectRole(idx);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === currentRoleIndex 
                        ? 'w-7 bg-amber-500' 
                        : 'w-2 bg-zinc-300 dark:bg-zinc-700 hover:bg-zinc-400'
                    }`}
                    aria-label={`Jump to role card ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={onExploreProjects}
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm shadow-lg shadow-amber-500/25 transition-all hover:scale-[1.02] cursor-pointer"
            >
              <span>Explore Featured Projects</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              onClick={onViewCredentials}
              className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-xl border border-zinc-300 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700 bg-white/80 dark:bg-zinc-900/60 backdrop-blur-sm text-zinc-800 dark:text-zinc-200 font-semibold text-sm transition-all hover:scale-[1.02] cursor-pointer"
            >
              <Award className="w-4 h-4 text-amber-500" />
              <span>Verified Credentials</span>
            </button>

            <a
              href="https://github.com/Ayaan-20-11"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 px-4 py-3.5 text-xs font-mono-code text-zinc-600 dark:text-zinc-400 hover:text-amber-500 transition-colors"
            >
              <GitPullRequest className="w-3.5 h-3.5" />
              <span>github.com/Ayaan-20-11 ↗</span>
            </a>
          </div>

        </div>

        {/* RIGHT COLUMN: Layered Spatial Portrait & Live Metric Badges (Inspired by Reel 1) */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          
          {/* Ambient rim light backglow */}
          <div className="absolute w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-amber-500/20 via-orange-500/10 to-sky-500/20 blur-3xl pointer-events-none" />

          {/* Interactive Pop-In 3D Portrait Mask Frame */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0, y: 35 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.18 }}
            className="relative z-10"
          >
            <Interactive3DCard className="w-64 h-80 sm:w-76 sm:h-96 rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-700/60 shadow-2xl bg-zinc-900 group">
              {/* Real portrait photo */}
              <img 
                src="/assets/ayaan_photo.jpeg" 
                alt="Ayaan Kapoor" 
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              {/* Subtle cinematic gradient vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-70 group-hover:opacity-50 transition-opacity" />

              {/* Bottom identity tag */}
              <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-zinc-950/85 backdrop-blur-md border border-white/10 text-left">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-mono-code text-amber-400 font-semibold tracking-wide uppercase">Ayaan Kapoor</p>
                    <p className="text-[11px] text-zinc-300">Builder • Pilot Dream • AI Systems</p>
                  </div>
                  <div className="w-6 h-6 rounded-md bg-amber-500/20 text-amber-400 flex items-center justify-center">
                    <Plane className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </Interactive3DCard>
          </motion.div>

          {/* FLOATING METRIC BADGES WITH STAGGERED SPRING ENTRANCE */}
          {/* Badge 1: Top Right - WorldQuant BRAIN Gold */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.75, x: 25 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.45 }}
            className="absolute -top-3 -right-2 sm:-right-4 z-20 p-3 rounded-xl glass-panel shadow-xl flex items-center space-x-2.5 animate-float border-amber-500/30"
          >
            <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-500">
              <Award className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block text-[10px] font-mono-code uppercase tracking-wider text-zinc-400">Achievement</span>
              <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100">WorldQuant BRAIN Gold</span>
            </div>
          </motion.div>

          {/* Badge 2: Middle Left - Merged Pull Requests */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.75, x: -25 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.6 }}
            className="absolute top-1/2 -left-4 sm:-left-8 -translate-y-1/2 z-20 p-3 rounded-xl glass-panel shadow-xl flex items-center space-x-2.5 border-purple-500/30"
          >
            <div className="w-8 h-8 rounded-lg bg-purple-500/15 border border-purple-500/40 flex items-center justify-center text-purple-400">
              <GitPullRequest className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block text-[10px] font-mono-code uppercase tracking-wider text-zinc-400">Open Source</span>
              <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100">23+ Merged PRs</span>
            </div>
          </motion.div>

          {/* Badge 3: Bottom Right - SIH26169 ISRO Simulation */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.75, y: 25 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.75 }}
            className="absolute -bottom-4 -right-2 sm:-right-4 z-20 p-3 rounded-xl glass-panel shadow-xl flex items-center space-x-2.5 border-sky-500/30"
          >
            <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/40 flex items-center justify-center text-sky-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block text-[10px] font-mono-code uppercase tracking-wider text-zinc-400">SIH 2026 · ISRO</span>
              <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100">FSOC Tracking (NETRA)</span>
            </div>
          </motion.div>

        </div>

      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1 opacity-70 hover:opacity-100 transition-opacity">
        <span className="text-[10px] font-mono-code uppercase tracking-widest text-zinc-600 dark:text-zinc-300">Scroll to explore</span>
        <div className="w-4 h-7 rounded-full border border-zinc-400 dark:border-zinc-700 flex justify-center pt-1">
          <div className="w-1 h-2 rounded-full bg-amber-500 animate-bounce" />
        </div>
      </div>
    </section>
  );
};
