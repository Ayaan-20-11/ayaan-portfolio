import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Sparkles, Laptop } from 'lucide-react';

export const FuturisticHangingSwitch: React.FC = () => {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [isPulled, setIsPulled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showPulseRing, setShowPulseRing] = useState(false);
  const [showOptions, setShowOptions] = useState(false);

  // Synthesize futuristic cyber chime with Web Audio API
  const playCyberChime = (toLight: boolean) => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      const startFreq = toLight ? 520 : 880;
      const endFreq = toLight ? 880 : 440;

      osc.frequency.setValueAtTime(startFreq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + 0.14);

      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.2);
    } catch {
      // Audio context may be restricted by browser policy before first interaction
    }
  };

  const handleToggle = () => {
    setIsPulled(true);
    const nextTheme = resolvedTheme === 'dark' ? 'light' : 'dark';
    playCyberChime(nextTheme === 'light');
    setShowPulseRing(true);

    setTimeout(() => {
      setTheme(nextTheme);
    }, 120);

    setTimeout(() => {
      setIsPulled(false);
    }, 280);

    setTimeout(() => {
      setShowPulseRing(false);
    }, 700);
  };

  const isDark = resolvedTheme === 'dark';

  return (
    <div className="relative flex flex-col items-center">
      {/* Ceiling Mount Bracket anchored to the top of viewport */}
      <div 
        className="fixed top-0 z-50 pointer-events-none -translate-x-1/2 flex flex-col items-center"
        style={{ left: 'inherit' }}
      >
        <div className="w-5 h-2 rounded-b-md bg-zinc-800 dark:bg-zinc-700 border-x border-b border-zinc-600 dark:border-zinc-500 shadow-md flex items-center justify-center">
          <div className="w-1.5 h-0.5 rounded-full bg-amber-500/80 shadow-[0_0_4px_#f59e0b]" />
        </div>
      </div>

      {/* Hanging Cord & Capsule Controller */}
      <motion.div
        className="relative flex flex-col items-center cursor-pointer group select-none"
        onClick={handleToggle}
        onContextMenu={(e) => {
          e.preventDefault();
          setShowOptions((prev) => !prev);
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setShowOptions(false);
        }}
        animate={{
          y: isPulled ? 18 : 0,
          rotate: isHovered && !isPulled ? [0, 3, -2.5, 1.5, 0] : 0,
        }}
        transition={{
          y: { type: 'spring', stiffness: 500, damping: 15 },
          rotate: { duration: 1.4, ease: 'easeInOut', repeat: isHovered ? Infinity : 0 }
        }}
        style={{ transformOrigin: 'top center' }}
      >
        {/* Futuristic Cyber Filament / Hanging Cord */}
        <div className="relative flex flex-col items-center pointer-events-none">
          {/* Wire reaching up toward top of viewport */}
          <motion.div
            className="w-[2px] transition-all duration-150"
            style={{
              height: isPulled ? '32px' : '18px',
              background: isDark
                ? 'linear-gradient(to bottom, #71717a, #a1a1aa, #f59e0b)'
                : 'linear-gradient(to bottom, #94a3b8, #64748b, #0284c7)'
            }}
          />

          {/* Luminous Energy Node on the Cord */}
          <div 
            className={`w-1.5 h-2 rounded-full blur-[0.5px] transition-colors ${
              isDark ? 'bg-amber-400 shadow-[0_0_8px_#f59e0b]' : 'bg-sky-400 shadow-[0_0_8px_#38bdf8]'
            }`}
          />
        </div>

        {/* Top Joint Ring */}
        <div className="w-2 h-1 rounded-sm bg-zinc-700 dark:bg-zinc-600 border border-zinc-500 mt-[-1px]" />

        {/* Cyber Capsule Chassis */}
        <div className="relative mt-0.5">
          {/* Radiating Energy Flare on Pull */}
          <AnimatePresence>
            {showPulseRing && (
              <motion.div
                initial={{ scale: 0.8, opacity: 1 }}
                animate={{ scale: 2.5, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className={`absolute inset-0 -m-1.5 rounded-2xl pointer-events-none border-2 ${
                  isDark ? 'border-amber-400 bg-amber-400/20' : 'border-sky-400 bg-sky-400/20'
                }`}
              />
            )}
          </AnimatePresence>

          {/* The Switch Capsule */}
          <div
            className={`relative flex items-center justify-center px-2 py-1.5 rounded-xl border transition-all duration-300 shadow-lg backdrop-blur-md ${
              isDark
                ? 'bg-zinc-950/90 border-amber-500/40 hover:border-amber-400 shadow-amber-500/15'
                : 'bg-white/95 border-sky-500/50 hover:border-sky-400 shadow-sky-500/15'
            }`}
          >
            {/* Ambient Background Glow */}
            <div 
              className={`absolute inset-0 rounded-xl opacity-30 blur-xs transition-colors ${
                isDark ? 'bg-amber-500' : 'bg-sky-400'
              }`}
            />

            {/* Glowing Icon & Status Indicator */}
            <div className="relative z-10 flex items-center space-x-1.5">
              <div 
                className={`w-5 h-5 rounded-lg flex items-center justify-center transition-all ${
                  isDark 
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' 
                    : 'bg-sky-500/20 text-sky-600 border border-sky-500/40'
                }`}
              >
                {isDark ? (
                  <Moon className="w-3.5 h-3.5 animate-pulse" />
                ) : (
                  <Sun className="w-3.5 h-3.5" />
                )}
              </div>

              {/* Status Indicator LED */}
              <div className="flex flex-col space-y-0.5">
                <span className={`w-1 h-1 rounded-full ${isDark ? 'bg-amber-400' : 'bg-sky-500'} animate-ping`} />
                <span className={`w-1 h-1 rounded-full ${isDark ? 'bg-amber-500' : 'bg-sky-400'}`} />
              </div>
            </div>

            {/* Tactical Mechanical Ridges */}
            <div className="absolute left-0.5 inset-y-1.5 flex flex-col justify-between py-0.5 pointer-events-none">
              <span className="w-0.5 h-0.5 bg-zinc-500 rounded-full" />
              <span className="w-0.5 h-0.5 bg-zinc-500 rounded-full" />
            </div>
            <div className="absolute right-0.5 inset-y-1.5 flex flex-col justify-between py-0.5 pointer-events-none">
              <span className="w-0.5 h-0.5 bg-zinc-500 rounded-full" />
              <span className="w-0.5 h-0.5 bg-zinc-500 rounded-full" />
            </div>
          </div>

          {/* Pull Terminal Bead at Bottom */}
          <div className="w-2 h-1 mx-auto bg-zinc-700 dark:bg-zinc-600 rounded-b border-x border-b border-zinc-500 mt-[-1px]" />
          <div 
            className={`w-3.5 h-1 mx-auto rounded-full mt-0.5 transition-colors shadow-xs ${
              isDark ? 'bg-amber-500 shadow-amber-500/80' : 'bg-sky-400 shadow-sky-400/80'
            }`} 
          />
        </div>
      </motion.div>

      {/* Holographic Tooltip on Hover */}
      <AnimatePresence>
        {isHovered && !showOptions && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.95 }}
            animate={{ opacity: 1, y: 8, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={`absolute top-full z-50 px-2 py-1 rounded-lg text-[9px] font-mono-code font-bold tracking-wider uppercase border shadow-xl backdrop-blur-md pointer-events-none whitespace-nowrap ${
              isDark 
                ? 'bg-zinc-950/95 text-amber-400 border-amber-500/40' 
                : 'bg-white/95 text-sky-600 border-sky-400/50'
            }`}
          >
            <span className="flex items-center space-x-1">
              <Sparkles className="w-2.5 h-2.5 text-amber-500" />
              <span>{isDark ? 'Pull for Light Mode' : 'Pull for Dark Mode'}</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right-Click / Secondary Options Context Menu for System Mode */}
      {showOptions && (
        <div className="absolute top-full mt-3 right-0 w-32 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl py-1 z-50 text-xs font-mono-code overflow-hidden animate-in fade-in duration-150">
          <button
            onClick={() => {
              setTheme('dark');
              setShowOptions(false);
            }}
            className={`w-full flex items-center space-x-2 px-3 py-1.5 text-left hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
              theme === 'dark' ? 'text-amber-500 font-bold' : 'text-zinc-700 dark:text-zinc-300'
            }`}
          >
            <Moon className="w-3 h-3" />
            <span>Dark</span>
          </button>
          <button
            onClick={() => {
              setTheme('light');
              setShowOptions(false);
            }}
            className={`w-full flex items-center space-x-2 px-3 py-1.5 text-left hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
              theme === 'light' ? 'text-amber-500 font-bold' : 'text-zinc-700 dark:text-zinc-300'
            }`}
          >
            <Sun className="w-3 h-3" />
            <span>Light</span>
          </button>
          <button
            onClick={() => {
              setTheme('system');
              setShowOptions(false);
            }}
            className={`w-full flex items-center space-x-2 px-3 py-1.5 text-left hover:bg-zinc-100 dark:hover:bg-zinc-800 ${
              theme === 'system' ? 'text-amber-500 font-bold' : 'text-zinc-700 dark:text-zinc-300'
            }`}
          >
            <Laptop className="w-3 h-3" />
            <span>System</span>
          </button>
        </div>
      )}
    </div>
  );
};
