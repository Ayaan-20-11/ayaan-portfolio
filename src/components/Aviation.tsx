import React from 'react';
import { motion } from 'framer-motion';
import { 
  Plane, 
  Compass, 
  Globe2, 
  Sparkles,
  Navigation,
  Heart
} from 'lucide-react';
import { Interactive3DCard } from './Interactive3DCard';

export const Aviation: React.FC = () => {
  return (
    <section id="aviation" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 text-left">
      
      {/* Section Header */}
      <motion.div 
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-zinc-200 dark:border-zinc-800 pb-8"
      >
        <div>
          <div className="flex items-center space-x-2 text-sky-400 font-mono-code text-xs uppercase tracking-widest mb-3">
            <Plane className="w-3.5 h-3.5" />
            <span>06 // Passion & Future Ambition</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-zinc-900 dark:text-white tracking-tight">
            Chasing the Horizon. <br />
            <span className="text-zinc-600 dark:text-zinc-300">The Dream of Flight & Travel.</span>
          </h2>
        </div>
        <p className="text-sm text-zinc-600 dark:text-zinc-300 max-w-md mt-4 md:mt-0 font-normal leading-relaxed">
          Long before code, my ultimate childhood goal was to sit in the flight deck. An enduring love for airplanes, the Airbus A380, and the boundless spirit of global travel.
        </p>
      </motion.div>

      {/* CINEMATIC PANORAMIC WINDOW HERO */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative rounded-3xl overflow-hidden glass-panel border border-sky-500/30 mb-12 shadow-2xl bg-zinc-950 group"
      >
        <div className="relative h-96 sm:h-[480px] w-full overflow-hidden">
          <img
            src="/assets/aviation_runway.jpg"
            alt="Aircraft wing above clouds"
            className="w-full h-full object-cover object-center filter brightness-[0.7] contrast-[1.15] scale-100 group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/75 via-transparent to-zinc-950/75" />

          {/* Aesthetic Flight Deck Telemetry Bar */}
          <div className="absolute top-6 left-6 right-6 sm:top-8 sm:left-10 sm:right-10 flex items-center justify-between text-xs font-mono-code text-sky-300/90 border-b border-sky-400/20 pb-3">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 font-bold uppercase tracking-wider">Dream Flight · FL410</span>
            </div>
            <div className="flex items-center space-x-4 text-[11px] text-zinc-400">
              <span className="hidden sm:inline">AIRCRAFT: AIRBUS A380-800</span>
              <span className="hidden sm:inline">|</span>
              <span>DESTINATION: GLOBAL EXPEDITIONS</span>
            </div>
          </div>

          {/* Centerpiece Quotation Card */}
          <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10 p-6 sm:p-8 rounded-2xl bg-zinc-950/85 backdrop-blur-xl border border-sky-500/20 max-w-3xl">
            <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono-code mb-2">
              <Heart className="w-3.5 h-3.5 fill-amber-400" />
              <span>Personal Manifesto · Beyond The Screen</span>
            </div>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-display font-bold text-white leading-snug">
              "Becoming a pilot was my ultimate dream. I adore airplanes, the majesty of the Airbus A380, and the pure freedom of traveling the world."
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 mt-2.5 leading-relaxed">
              While my daily discipline is building intelligent software and exploring quantitative systems, aviation remains my deepest personal inspiration. It reminds me to keep a high altitude perspective, think beyond domestic boundaries, and maintain relentless precision.
            </p>
          </div>
        </div>
      </motion.div>

      {/* THREE AESTHETIC EDITORIAL PILLARS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        
        {/* Pillar 1: The Pilot's Dream */}
        <Interactive3DCard className="p-7 rounded-3xl glass-panel border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between hover:border-sky-400/50">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 mb-5">
              <Compass className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-mono-code uppercase tracking-wider text-sky-400 font-bold block mb-1">
              01 // The Ultimate Aspiration
            </span>
            <h4 className="text-xl font-display font-bold text-zinc-900 dark:text-white">
              The Pilot's Dream
            </h4>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed">
              Sitting in the flight deck, commanding an airliner through the quiet night sky, and guiding thousands of miles of journey with absolute calm. That dream taught me discipline, situational awareness, and the courage to navigate uncharted skies.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-zinc-200/60 dark:border-zinc-800/60 flex items-center justify-between text-[11px] font-mono-code text-zinc-500">
            <span>Cockpit Calm</span>
            <span className="text-sky-400 font-semibold">Lifelong Passion</span>
          </div>
        </Interactive3DCard>

        {/* Pillar 2: The Airbus A380 */}
        <Interactive3DCard className="p-7 rounded-3xl glass-panel border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between hover:border-amber-500/50">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 mb-5">
              <Plane className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-mono-code uppercase tracking-wider text-amber-500 font-bold block mb-1">
              02 // King of the Skies
            </span>
            <h4 className="text-xl font-display font-bold text-zinc-900 dark:text-white">
              Airbus A380 Admiration
            </h4>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed">
              My favorite aircraft of all time. The double-decker superjumbo represents human ambition at its most graceful — connecting mega-cities across oceans in quiet, smooth luxury. Every time I see an A380 on tarmac, it’s pure awe.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-zinc-200/60 dark:border-zinc-800/60 flex items-center justify-between text-[11px] font-mono-code text-zinc-500">
            <span>Superjumbo Scale</span>
            <span className="text-amber-500 font-semibold">Iconic Elegance</span>
          </div>
        </Interactive3DCard>

        {/* Pillar 3: Boundless Travel */}
        <Interactive3DCard className="p-7 rounded-3xl glass-panel border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between hover:border-emerald-500/50">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-5">
              <Globe2 className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-mono-code uppercase tracking-wider text-emerald-400 font-bold block mb-1">
              03 // The Wanderer's Spirit
            </span>
            <h4 className="text-xl font-display font-bold text-zinc-900 dark:text-white">
              Love for Traveling
            </h4>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed">
              There is nothing quite like boarding an aircraft at dawn, ascending through the clouds, and touching down in a new culture. Traveling expands the imagination, breaks mental silos, and reminds me how connected our world truly is.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-zinc-200/60 dark:border-zinc-800/60 flex items-center justify-between text-[11px] font-mono-code text-zinc-500">
            <span>Global Perspective</span>
            <span className="text-emerald-400 font-semibold">Endless Curiosities</span>
          </div>
        </Interactive3DCard>

      </div>

      {/* AESTHETIC VIRTUAL BOARDING PASS */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="p-6 sm:p-8 rounded-3xl glass-panel border border-sky-400/25 bg-gradient-to-r from-sky-500/[0.04] via-zinc-950/40 to-amber-500/[0.03] flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center text-sky-400 shrink-0">
            <Navigation className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-mono-code text-sky-400 uppercase tracking-widest font-bold">
              Boarding Pass · First Class Ambition
            </span>
            <h5 className="text-lg font-display font-bold text-zinc-900 dark:text-white mt-0.5">
              Ayaan Kapoor ✈ Worldwide Horizons
            </h5>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Aircraft: Airbus A380 · Origin: BLR (Bengaluru) · Gate: Unlimited Possibilities
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          <div className="px-3.5 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px] font-mono-code text-zinc-600 dark:text-zinc-300">
            FLIGHT NO: <strong className="text-amber-500">AK-380</strong>
          </div>
          <div className="px-3.5 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-mono-code text-emerald-400 font-bold">
            CLEAR FOR TAKEOFF
          </div>
        </div>
      </motion.div>

    </section>
  );
};
