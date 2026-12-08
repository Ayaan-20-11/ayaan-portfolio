import React, { useState } from 'react';
import { 
  History, 
  Sparkles, 
  Cpu, 
  GitFork, 
  TrendingUp, 
  Plane, 
  Building2, 
  GraduationCap,
  CheckCircle2,
  Calendar,
  Compass,
  ArrowRight
} from 'lucide-react';

const TIMELINE_DATA = [
  {
    year: '2026',
    status: 'PRESENT FOCUS',
    title: 'Agentic AI Systems, ISRO FSOC & Advanced Research',
    subtitle: 'Deepening system architecture, autonomous agents, and space telemetry simulation',
    highlights: [
      'Merged upstream contributions across Checkstyle (#22455 pattern-variable AST check), OpenFoodFacts Documentation (#163 Fumadocs API migration), and LingDojo KanaDojo (#33786, #33766).',
      'Contributed 6 changes landed on main to Israeli autonomous software factory NoHuman touching the merge gate, code reviewer, and eval harness with zero regressions (recommended by mentor Eyal Golan).',
      'Completed Google AI Fundamentals Professional Certification with distinction.',
      'Developed NETRA: AI-based virtual camera tracking simulation for coarse alignment of mobile FSOC terminals (Smart India Hackathon 2026 · Problem SIH26169 · ISRO Department of Space).',
      'Engineered Kavach AI Inspector in Scam Kavach with Groq API (Llama 3.3 70B) for real-time phishing and social engineering detection.',
      'Active Computer Science undergraduate at Newton School of Technology × S-VYASA University, Bengaluru.'
    ],
    tags: ['NoHuman 🇮🇱', 'Agentic AI', 'ISRO FSOC', 'Groq Llama 3.3', 'Quantitative Modeling']
  },
  {
    year: '2025',
    status: 'OPEN SOURCE BREAKTHROUGH',
    title: 'First Merged Pull Requests & Ecosystem Contributions',
    subtitle: 'Understanding real-world distributed codebases and shipping upstream contributions',
    highlights: [
      'Contributed first merged pull request to obsidian-agent (aeshef/obsidian-agent#13), architecting Apple Calendar connector documentation and lifecycle integration.',
      'Authored upstream pull request for openfoodfacts-server (#14809), implementing robust Dockerfile HEALTHCHECK instructions.',
      'Explored Checkstyle static analysis engine, authoring pattern-variable AST checks (#22455) and directory suppression handling (#22433).',
      'Built Intervu AI in a 48-hour hackathon, exploring adaptive candidate evaluation using the Google Gemini API.'
    ],
    tags: ['Open Source', 'Obsidian Agent', 'OpenFoodFacts', 'Checkstyle', 'Intervu AI']
  },
  {
    year: '2024',
    status: 'FOUNDATIONS & ENTREPRENEURSHIP',
    title: 'WorldQuant BRAIN Gold, C-DAC Honors & Design Aura',
    subtitle: 'Rigorous algorithmic discipline, quant alpha modeling, and commercial web agency experiment',
    highlights: [
      'Achieved prestigious WorldQuant BRAIN Gold Certification, exploring mathematical alphas, financial time-series modeling, and statistical simulation.',
      'Awarded C-DAC ACTS Pune Certificate in Python Programming (100 hours of intensive training) with Grade A+ (MAJ04Se24731093).',
      'Awarded C-DAC ACTS Pune Certificate in C++ Programming (72 hours of intensive training) with Grade A+ (MAJ04Ju24731076).',
      'Founded Design Aura alongside co-founder Daksh Nandan — designing and launching web presences for local Indian bakeries and restaurants.'
    ],
    tags: ['WorldQuant Gold', 'C-DAC Grade A+', 'Design Aura', 'C++', 'Python']
  },
  {
    year: '2023',
    status: 'GENESIS & CURIOSITY',
    title: 'First Lines of Code & Algorithmic Exploration',
    subtitle: 'From aviation curiosities to software development and local multiplayer games',
    highlights: [
      'Began deep dive into software programming, object-oriented concepts, and computational thinking.',
      'Developed Snake and Ladders multiplayer game in Python and Tkinter with turn mechanics and custom board state.',
      'Formulated the long-term vision of bridging software engineering, quantitative reasoning, and aerospace aviation systems.'
    ],
    tags: ['Python Tkinter', 'OOP Foundations', 'Aviation Dream', 'Algorithmic Thinking']
  }
];

export const About: React.FC = () => {
  const [selectedYearIndex, setSelectedYearIndex] = useState(0);
  const activeYearData = TIMELINE_DATA[selectedYearIndex];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-zinc-200 dark:border-zinc-800 pb-8">
        <div>
          <div className="flex items-center space-x-2 text-amber-500 font-mono-code text-xs uppercase tracking-widest mb-3">
            <History className="w-3.5 h-3.5" />
            <span>01 // Narrative & Trajectory</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-zinc-900 dark:text-white tracking-tight">
            Curious by Nature. <br />
            <span className="text-zinc-600 dark:text-zinc-300">Driven by Execution.</span>
          </h2>
        </div>
        <p className="text-sm text-zinc-600 dark:text-zinc-300 max-w-md mt-4 md:mt-0 font-normal leading-relaxed">
          Not a checklist of buzzwords — an authentic technical journey of building real software, exploring algorithmic finance, contributing to open source, and dreaming of the skies.
        </p>
      </div>

      {/* CORE PILLARS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
        
        {/* Card 1: The Student & Builder */}
        <div className="p-6 rounded-2xl glass-panel relative overflow-hidden group hover:border-amber-500/40 transition-colors">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 mb-5">
            <GraduationCap className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-display font-bold text-zinc-900 dark:text-white mb-2">
            CS Student & Systems Builder
          </h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Studying Computer Science at <span className="text-zinc-900 dark:text-zinc-200 font-medium">Newton School of Technology</span> in partnership with <span className="text-zinc-900 dark:text-zinc-200 font-medium">S-VYASA University, Bengaluru</span>. I believe in learning by breaking open systems, building from scratch, and writing code that runs in production.
          </p>
          <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800/80 flex items-center text-xs font-mono-code text-amber-500">
            <span>Bengaluru Campus</span>
          </div>
        </div>

        {/* Card 2: AI & Open Source */}
        <div className="p-6 rounded-2xl glass-panel relative overflow-hidden group hover:border-purple-500/40 transition-colors">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-5">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-display font-bold text-zinc-900 dark:text-white mb-2">
            AI Frontiers & Open Source
          </h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            From evaluating phishing vectors with <span className="text-zinc-900 dark:text-zinc-200 font-medium">Groq Llama 3.3 70B</span> to shipping upstream code to <span className="text-zinc-900 dark:text-zinc-200 font-medium">Checkstyle</span>, <span className="text-zinc-900 dark:text-zinc-200 font-medium">OpenFoodFacts</span>, and <span className="text-zinc-900 dark:text-zinc-200 font-medium">NoHuman</span>, I thrive where code matters to real users.
          </p>
          <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800/80 flex items-center text-xs font-mono-code text-purple-400">
            <span>23+ Merged PRs Upstream</span>
          </div>
        </div>

        {/* Card 3: Quant & Aviation */}
        <div className="p-6 rounded-2xl glass-panel relative overflow-hidden group hover:border-sky-500/40 transition-colors">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 mb-5">
            <Plane className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-display font-bold text-zinc-900 dark:text-white mb-2">
            Quant Alphas & Aviation
          </h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Holder of <span className="text-zinc-900 dark:text-zinc-200 font-medium">WorldQuant BRAIN Gold Certification</span> for mathematical alpha generation in global financial markets. Driven by a lifelong fascination with aeronautics, flight control mechanics, and aircraft engineering.
          </p>
          <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800/80 flex items-center text-xs font-mono-code text-sky-400">
            <span>Gold Quant & Long-term Airline Dream</span>
          </div>
        </div>

      </div>

      {/* INTERACTIVE "LET'S GO BACK IN TIME" CHRONOLOGICAL JOURNEY (Inspired by Reel 2) */}
      <div className="p-8 sm:p-10 rounded-3xl glass-panel border-zinc-300 dark:border-zinc-800/90 relative overflow-hidden">
        
        {/* Eyebrow */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-amber-500" />
            <span className="font-mono-code text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
              Interactive Chronicle · Let's go back in time
            </span>
          </div>
          <span className="text-xs font-mono-code text-zinc-600 dark:text-zinc-300">
            Node 0{selectedYearIndex + 1} of 0{TIMELINE_DATA.length}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: 3D Year Dial & Selectors (Inspired by Reel 2's glowing year numbers) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <div className="relative p-6 sm:p-8 rounded-2xl bg-zinc-100/70 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800">
              <span className="text-[11px] font-mono-code uppercase tracking-wider text-amber-500 block mb-1">
                Selected Era
              </span>
              <div className="text-6xl sm:text-7xl font-display font-extrabold text-zinc-900 dark:text-white tracking-tighter leading-none mb-3">
                {activeYearData.year}
              </div>
              <span className="inline-block px-2.5 py-1 rounded-md text-[11px] font-mono-code bg-amber-500/10 text-amber-500 border border-amber-500/20 font-semibold">
                {activeYearData.status}
              </span>
            </div>

            {/* Quick Year Selector Buttons */}
            <div className="flex flex-wrap gap-2">
              {TIMELINE_DATA.map((item, idx) => (
                <button
                  key={item.year}
                  onClick={() => setSelectedYearIndex(idx)}
                  className={`px-4 py-2.5 rounded-xl font-mono-code text-xs font-semibold transition-all cursor-pointer ${
                    idx === selectedYearIndex
                      ? 'bg-amber-500 text-zinc-950 shadow-md shadow-amber-500/20 scale-105'
                      : 'border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-zinc-700 bg-white/40 dark:bg-zinc-900/40'
                  }`}
                >
                  {item.year}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Chronological Milestone Details */}
          <div className="lg:col-span-7 flex flex-col space-y-4 text-left">
            <div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-zinc-900 dark:text-white">
                {activeYearData.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 font-medium">
                {activeYearData.subtitle}
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {activeYearData.highlights.map((h, i) => (
                <div key={i} className="flex items-start space-x-3 p-3 rounded-xl bg-zinc-100/50 dark:bg-zinc-900/40 border border-zinc-200/60 dark:border-zinc-800/60">
                  <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    {h}
                  </span>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-3">
              {activeYearData.tags.map((t) => (
                <span 
                  key={t}
                  className="px-2.5 py-1 text-[11px] font-mono-code rounded-lg bg-zinc-200/60 dark:bg-zinc-800/60 text-zinc-700 dark:text-zinc-300 border border-zinc-300/40 dark:border-zinc-700/50"
                >
                  #{t}
                </span>
              ))}
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};
