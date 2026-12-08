import React, { useState } from 'react';
import { 
  TrendingUp, 
  Award, 
  Cpu, 
  LineChart, 
  Activity, 
  Binary, 
  Sigma, 
  BarChart3, 
  Zap,
  CheckCircle2,
  ExternalLink,
  Maximize2
} from 'lucide-react';
import { Interactive3DCard } from './Interactive3DCard';

const SAMPLE_ALPHAS = [
  {
    name: 'Mean Reversion High-Momentum Fade',
    formula: 'Alpha = -1 * Rank(Ts_ArgMax(Close, 5))',
    universe: 'Global Liquid Equities (Top 3000)',
    timeHorizon: 'Short-Horizon (1-5 Days)',
    sharpe: '1.94',
    turnover: '18.2%',
    fitness: '1.68',
    rationale: 'Identifies overextended buying exhaustion across rolling 5-day price peaks and positions short against transient local maximums, neutralized by sector.'
  },
  {
    name: 'Volume-Weighted Liquidity Divergence',
    formula: 'Alpha = Rank(Ts_Corr(Close, Volume, 10)) * -1',
    universe: 'Large Cap Equities',
    timeHorizon: 'Medium-Horizon (10-20 Days)',
    sharpe: '2.15',
    turnover: '12.4%',
    fitness: '1.82',
    rationale: 'Detects distribution patterns where price and volume decoupling signal institutional positioning anomalies prior to earnings announcements.'
  },
  {
    name: 'Volatility-Adjusted Residual Trend',
    formula: 'Alpha = Rank(Ts_Delta(Close, 3) / Ts_StdDev(Returns, 20))',
    universe: 'Global Liquid Equities',
    timeHorizon: 'Intraday to Multi-Day',
    sharpe: '1.87',
    turnover: '22.1%',
    fitness: '1.55',
    rationale: 'Normalizes short-term price velocity by medium-term realized volatility to minimize exposure to erratic low-liquidity spikes.'
  }
];

export const QuantResearch: React.FC<{ onOpenCertificateViewer?: () => void }> = ({ onOpenCertificateViewer }) => {
  const [selectedAlphaIndex, setSelectedAlphaIndex] = useState(0);
  const activeAlpha = SAMPLE_ALPHAS[selectedAlphaIndex];

  return (
    <section id="quant" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-zinc-200 dark:border-zinc-800 pb-8">
        <div>
          <div className="flex items-center space-x-2 text-amber-500 font-mono-code text-xs uppercase tracking-widest mb-3">
            <Sigma className="w-3.5 h-3.5" />
            <span>05 // Quantitative Research</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-zinc-900 dark:text-white tracking-tight">
            Beyond Code: <br />
            <span className="text-zinc-600 dark:text-zinc-300">Exploring Quantitative Research.</span>
          </h2>
        </div>
        <p className="text-sm text-zinc-600 dark:text-zinc-300 max-w-md mt-4 md:mt-0 font-normal leading-relaxed">
          Financial markets as complex computational systems. Formulating mathematical alpha signals, testing statistical significance, and understanding market microstructure.
        </p>
      </div>

      {/* WORLDQUANT BRAIN GOLD CERTIFICATION HERO CARD */}
      <div className="mb-12 p-8 sm:p-10 rounded-3xl glass-panel border border-amber-500/30 relative overflow-hidden bg-gradient-to-br from-amber-500/[0.04] via-transparent to-orange-500/[0.02]">
        
        {/* Luminous accent gradient */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
          
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-500 border border-amber-500/30 text-xs font-mono-code font-bold">
              <Award className="w-4 h-4 text-amber-500" />
              <span>WorldQuant BRAIN Gold Certification</span>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-zinc-900 dark:text-white">
              Mathematical Alpha Modeling & Global Market Simulation
            </h3>

            <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed max-w-2xl">
              Achieving the <span className="font-semibold text-zinc-900 dark:text-white">WorldQuant BRAIN Gold Certification</span> represents a milestone in my mathematical and statistical journey. The discipline requires authoring mathematical alpha signals, running rigorous historical simulations across thousands of equities, controlling turnover constraints, and optimizing Information Coefficient (IC) and Sharpe ratios.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                <span className="text-[10px] font-mono-code uppercase text-zinc-600 dark:text-zinc-300 block">Status</span>
                <span className="text-sm font-bold text-amber-500">Gold Certified</span>
              </div>
              <div className="p-3 rounded-xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                <span className="text-[10px] font-mono-code uppercase text-zinc-600 dark:text-zinc-300 block">Methodology</span>
                <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">Alpha Modeling</span>
              </div>
              <div className="p-3 rounded-xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                <span className="text-[10px] font-mono-code uppercase text-zinc-600 dark:text-zinc-300 block">Domain</span>
                <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">Quant Finance</span>
              </div>
              <div className="p-3 rounded-xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                <span className="text-[10px] font-mono-code uppercase text-zinc-600 dark:text-zinc-300 block">Simulation</span>
                <span className="text-sm font-bold text-emerald-500">Sharpe & IC Tested</span>
              </div>
            </div>
          </div>

          <Interactive3DCard 
            onClick={onOpenCertificateViewer}
            className="lg:col-span-4 flex flex-col p-4 rounded-2xl bg-zinc-100/90 dark:bg-zinc-950/90 border border-amber-500/30 text-left group cursor-pointer hover:border-amber-500/60 transition-all shadow-xl"
          >
            {/* Real Certificate Preview Frame */}
            <div className="relative w-full h-48 rounded-xl overflow-hidden bg-zinc-900 border border-zinc-700/50 flex items-center justify-center p-1.5 mb-3">
              <img
                src="/assets/cert_worldquant_gold.png"
                alt="WorldQuant Challenge Gold Certificate"
                className="max-h-full max-w-full object-contain rounded transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent group-hover:opacity-40 transition-opacity" />
              
              <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-amber-500/90 text-zinc-950 font-mono-code text-[10px] font-bold shadow-md">
                GOLD LEVEL
              </div>
              
              <div className="absolute bottom-2.5 right-2.5 p-1.5 rounded-lg bg-zinc-900/80 text-zinc-300 border border-white/10 group-hover:bg-amber-500 group-hover:text-black transition-colors">
                <Maximize2 className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-display font-bold text-zinc-900 dark:text-white group-hover:text-amber-500 transition-colors">
                  WorldQuant Challenge®
                </h4>
                <span className="text-[10px] font-mono-code text-amber-500 font-semibold">Verified</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                Authorized by Nitish Maini, Chief Strategy Officer
              </p>
            </div>

            {onOpenCertificateViewer && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenCertificateViewer();
                }}
                className="mt-3 w-full py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold transition-all shadow-md flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <span>Inspect Full Credential</span>
                <span className="font-mono-code">↗</span>
              </button>
            )}
          </Interactive3DCard>

        </div>

      </div>

      {/* INTERACTIVE ALPHA EXPRESSION LAB */}
      <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-zinc-200 dark:border-zinc-800 text-left">
        
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <div>
            <span className="text-xs font-mono-code uppercase tracking-wider text-amber-500 block">
              Simulation Terminal · Alpha Expression Mechanics
            </span>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-zinc-900 dark:text-white mt-1">
              Sample Formulated Alphas & Statistical Properties
            </h3>
          </div>
          <span className="text-xs font-mono-code text-zinc-600 dark:text-zinc-300 hidden sm:inline-block">
            Equation 0{selectedAlphaIndex + 1}/0{SAMPLE_ALPHAS.length}
          </span>
        </div>

        {/* Expression selector pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {SAMPLE_ALPHAS.map((a, idx) => (
            <button
              key={a.name}
              onClick={() => setSelectedAlphaIndex(idx)}
              className={`px-4 py-2 rounded-xl text-xs font-mono-code font-semibold transition-all cursor-pointer ${
                selectedAlphaIndex === idx
                  ? 'bg-amber-500 text-zinc-950 shadow-md shadow-amber-500/20'
                  : 'border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-zinc-700 bg-white/40 dark:bg-zinc-900/40'
              }`}
            >
              {a.name}
            </button>
          ))}
        </div>

        {/* Active Alpha Details Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Formula Display Box */}
          <div className="lg:col-span-7 space-y-4">
            <div className="p-5 rounded-2xl bg-zinc-950 border border-zinc-800 font-mono-code">
              <span className="text-[10px] text-zinc-400 uppercase tracking-widest block mb-2">Alpha Expression</span>
              <p className="text-base sm:text-lg text-amber-400 font-semibold break-all">
                {activeAlpha.formula}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-mono-code uppercase text-zinc-600 dark:text-zinc-300 tracking-wider">
                Financial Logic & Hypothesis
              </h4>
              <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                {activeAlpha.rationale}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-zinc-100/50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800">
                <span className="text-[10px] font-mono-code text-zinc-600 dark:text-zinc-300 block">Universe Scope</span>
                <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{activeAlpha.universe}</span>
              </div>
              <div className="p-3 rounded-xl bg-zinc-100/50 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800">
                <span className="text-[10px] font-mono-code text-zinc-600 dark:text-zinc-300 block">Holding Horizon</span>
                <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{activeAlpha.timeHorizon}</span>
              </div>
            </div>
          </div>

          {/* Simulated Performance Metrics */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-zinc-100/70 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
              <span className="text-xs font-mono-code uppercase text-zinc-600 dark:text-zinc-300">Simulated Metrics</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800">
                <span className="text-[10px] font-mono-code text-zinc-600 dark:text-zinc-300 block">Sharpe</span>
                <span className="text-lg font-bold text-emerald-500 font-mono-code">{activeAlpha.sharpe}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800">
                <span className="text-[10px] font-mono-code text-zinc-600 dark:text-zinc-300 block">Fitness</span>
                <span className="text-lg font-bold text-amber-500 font-mono-code">{activeAlpha.fitness}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800">
                <span className="text-[10px] font-mono-code text-zinc-600 dark:text-zinc-300 block">Turnover</span>
                <span className="text-lg font-bold text-sky-400 font-mono-code">{activeAlpha.turnover}</span>
              </div>
            </div>

            {/* Stylized Simulated PnL Curve */}
            <div className="pt-2">
              <span className="text-[10px] font-mono-code text-zinc-600 dark:text-zinc-300 block mb-1">Simulated Cumulative PnL Curve</span>
              <div className="h-20 w-full rounded-xl bg-zinc-950 p-2 border border-zinc-800 relative overflow-hidden flex items-end">
                <svg className="w-full h-full text-emerald-500" viewBox="0 0 100 40" preserveAspectRatio="none">
                  <path
                    d="M0 38 Q 20 30, 40 22 T 70 12 T 100 4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M0 38 Q 20 30, 40 22 T 70 12 T 100 4 L 100 40 L 0 40 Z"
                    fill="rgba(16, 185, 129, 0.12)"
                  />
                </svg>
                <div className="absolute top-2 right-2 text-[9px] font-mono-code text-emerald-400 font-bold">
                  +34.2% Return
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};
