import React, { useState } from 'react';
import { 
  Code2, 
  Layers, 
  Cpu, 
  Wrench, 
  Terminal, 
  CheckCircle, 
  ExternalLink,
  Sparkles,
  Search
} from 'lucide-react';
import { SkillCategory } from '../types';
import { Interactive3DCard } from './Interactive3DCard';

const SKILLS_DATA: SkillCategory[] = [
  {
    title: 'Core Programming',
    subtitle: 'Algorithmic problem solving, systems architecture & foundational code',
    skills: [
      { name: 'Python', level: 'Primary Language', context: 'WorldQuant BRAIN alphas, Tkinter GUI, ML scripts, C-DAC Grade A+ certified' },
      { name: 'C++', level: 'Core Systems & Algorithms', context: 'Algorithmic foundations, memory pointers, object-oriented systems, C-DAC Grade A+ certified' },
      { name: 'C', level: 'Low-Level Systems', context: 'Procedural foundations, manual memory allocation, pointer arithmetic & foundational systems programming' },
    ]
  },
  {
    title: 'Development & Architectures',
    subtitle: 'Modern client architectures, REST endpoints & cloud databases',
    skills: [
      { name: 'TypeScript & JavaScript (ES6+)', level: 'Typed Web & Systems', context: 'NETRA ISRO tracking simulation, Scam Kavach, React/Next.js, Node.js logic' },
      { name: 'React & Next.js 16', level: 'Frontend Frameworks', context: 'Component state, hooks, Vite builds, Intervu AI platform' },
      { name: 'Node.js & Express.js', level: 'Backend Endpoints', context: 'Scam Kavach fraud reporting API, authentication middleware' },
      { name: 'Tailwind CSS & Modern UI', level: 'Responsive Systems', context: 'Custom responsive design systems, 3D glassmorphism, dark/light theme switching' },
      { name: 'Supabase & PostgreSQL', level: 'Cloud Relational DB', context: 'Scam Kavach reports storage, relations, cloud database' },
      { name: 'Firebase & Firestore', level: 'NoSQL & Realtime', context: 'Zentro e-commerce database, document storage & persistence' },
    ]
  },
  {
    title: 'AI, ML & Agentic Systems',
    subtitle: 'Autonomous workflows, LLM inference & statistical modeling',
    skills: [
      { name: 'Agentic AI Systems', level: 'Autonomous Architectures', context: 'Task decomposition, tool calling, multi-agent workflows' },
      { name: 'Groq API (Llama 3.3 70B)', level: 'High-Speed LLM Inference', context: 'Kavach AI Inspector for phishing & urgency score analysis' },
      { name: 'Google Gemini API', level: 'Multimodal Generative AI', context: 'Intervu AI adaptive question-generation pipeline' },
      { name: 'NumPy & Pandas', level: 'Data Wrangling', context: 'Time-series matrices, financial dataframes, alpha simulations' },
      { name: 'Scikit-learn', level: 'Predictive Modeling', context: 'Classification algorithms, regressors, feature scaling' },
      { name: 'Matplotlib', level: 'Scientific Visuals', context: 'Alpha PnL charts, return curves, statistical distributions' },
    ]
  },
  {
    title: 'Tooling, Versioning & Infra',
    subtitle: 'Engineering discipline, containerization & workflow automation',
    skills: [
      { name: 'Git & GitHub', level: 'VCS & Collaboration', context: 'Branch workflows, pull requests, upstream forks, 23+ merged/landed PRs & 7 open PRs' },
      { name: 'VS Code & Jupyter', level: 'Development Environments', context: 'Daily coding, extension configurations, notebook experiments' },
      { name: 'Docker & Containerization', level: 'Infra & Healthchecks', context: 'OpenFoodFacts Dockerfile HEALTHCHECK contribution (#14809)' },
      { name: 'Linux / macOS Shell', level: 'Command Line', context: 'Bash/zsh scripting, CLI utilities, environment configs' },
      { name: 'Vite & Bundlers', level: 'Modern Toolchains', context: 'HMR setup, asset pipelines, optimized static builds' },
      { name: 'Postman & API Testing', level: 'Validation', context: 'Endpoint inspection, payload debugging, auth verification' },
    ]
  }
];

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState<any>(null);

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-zinc-200 dark:border-zinc-800 pb-8">
        <div>
          <div className="flex items-center space-x-2 text-amber-500 font-mono-code text-xs uppercase tracking-widest mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>02 // Technical Arsenal</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-zinc-900 dark:text-white tracking-tight">
            Verified Skills. <br />
            <span className="text-zinc-600 dark:text-zinc-300">Ground-Truth Application.</span>
          </h2>
        </div>
        <p className="text-sm text-zinc-600 dark:text-zinc-300 max-w-md mt-4 md:mt-0 font-normal leading-relaxed">
          Zero arbitrary percentage bars. Every technology listed here has been applied in real open-source contributions, hackathon prototypes, or computational research.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-10 pb-2 border-b border-zinc-200/60 dark:border-zinc-800/60">
        {SKILLS_DATA.map((cat, idx) => (
          <button
            key={cat.title}
            onClick={() => {
              setActiveTab(idx);
              setSelectedSkill(null);
            }}
            className={`px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
              activeTab === idx
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 shadow-md font-semibold'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50'
            }`}
          >
            {cat.title}
          </button>
        ))}
      </div>

      {/* Active Category Display */}
      <div className="mb-4">
        <h3 className="text-xl font-display font-bold text-zinc-900 dark:text-white">
          {SKILLS_DATA[activeTab].title}
        </h3>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 mt-1">
          {SKILLS_DATA[activeTab].subtitle}
        </p>
      </div>

      {/* Skills Ability Cards Grid (Inspired by Reel 2's "My Ability Card" concept) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SKILLS_DATA[activeTab].skills.map((skill) => (
          <Interactive3DCard
            key={skill.name}
            onClick={() => setSelectedSkill(skill)}
            className="p-5 rounded-2xl glass-panel group hover:border-amber-500/50 transition-all duration-200 flex flex-col justify-between cursor-pointer hover:shadow-2xl hover:shadow-black/5 dark:hover:shadow-black/40"
          >
            <div>
              <div className="flex items-start justify-between mb-3">
                <span className="text-[11px] font-mono-code px-2 py-0.5 rounded bg-zinc-200/60 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border border-zinc-300/40 dark:border-zinc-700/50">
                  {skill.level}
                </span>
                <span className="w-2 h-2 rounded-full bg-amber-500 opacity-60 group-hover:opacity-100 group-hover:scale-125 transition-all" />
              </div>
              <h4 className="text-lg font-display font-bold text-zinc-900 dark:text-white group-hover:text-amber-500 transition-colors">
                {skill.name}
              </h4>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">
                {skill.context}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-200/60 dark:border-zinc-800/60 flex items-center justify-between text-[11px] font-mono-code text-zinc-600 dark:text-zinc-300">
              <span>Applied In-Repo</span>
              <span className="text-amber-500 group-hover:translate-x-0.5 transition-transform">Details →</span>
            </div>
          </Interactive3DCard>
        ))}
      </div>

      {/* Interactive Ability Detail Banner if clicked */}
      {selectedSkill && (
        <div className="mt-8 p-6 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start justify-between animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div>
            <div className="flex items-center space-x-2 text-amber-500 font-mono-code text-xs mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Deep-Dive Verification · {selectedSkill.name}</span>
            </div>
            <h4 className="text-base font-bold text-zinc-900 dark:text-white">
              {selectedSkill.name} — {selectedSkill.level}
            </h4>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 mt-1 max-w-2xl leading-relaxed">
              Applied rigorously: <span className="font-semibold text-zinc-900 dark:text-white">{selectedSkill.context}</span>. Tracked via git commits, official test certifications, and project architecture documents.
            </p>
          </div>
          <button
            onClick={() => setSelectedSkill(null)}
            className="text-xs font-mono-code text-zinc-400 hover:text-zinc-100 p-1 cursor-pointer"
          >
            ✕ Close
          </button>
        </div>
      )}

    </section>
  );
};
