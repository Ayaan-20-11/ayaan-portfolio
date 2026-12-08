import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  ArrowUpRight, 
  ChevronRight
} from 'lucide-react';
import { GithubIcon } from './Icons';
import type { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { Interactive3DCard } from './Interactive3DCard';

const PROJECTS: Project[] = [
  {
    id: 'scam-kavach',
    name: 'Scam Kavach',
    category: 'Cybersecurity · Artificial Intelligence · Hackathon',
    tagline: 'Community-powered scam intelligence and AI-driven fraud detection platform.',
    description: 'Scam Kavach is a collaborative cybersecurity solution designed to help users identify, investigate, and report suspicious digital fraud vectors including phone numbers, UPI IDs, malicious websites, phishing emails, QR codes, and impersonation profiles.',
    problemStatement: 'India and the digital world face an unprecedented explosion of financial cyber fraud, phishing emails, and UPI impersonation schemes. Most victims lack a fast, accessible way to check whether an identifier is compromised before transferring money or clicking a link.',
    whyBuilt: 'Conceived and engineered as a team hackathon project to deliver active citizen defense against modern social engineering tactics.',
    myRole: 'Team Member & Core Developer — Designed cybersecurity interface, integrated frontend workflows, connected backend endpoints, and experimented with Groq API Llama 3.3 70B for fraud analysis.',
    howItWorks: [
      'Multi-Identifier Search: Users query phone numbers, UPI handles, websites, and emails against active community reports.',
      'Kavach AI Inspector: Evaluates suspicious email copy and messages with Groq Llama 3.3 70B, scoring urgency indicators, phishing likelihood, and impersonation flags.',
      'Community Reporting Pipeline: Users submit evidence screenshots and scam narratives stored in Supabase with moderation status.',
      'Admin Moderation: Dedicated review panel to verify citizen submissions before public feed aggregation.'
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'Supabase', 'Groq API (Llama 3.3 70B)', 'bcrypt'],
    features: [
      'Suspicious identifier query (Phone, UPI, URL, Email, QR)',
      'Kavach AI Inspector with risk scoring & confidence metrics',
      'Community scam reporting with evidence submission',
      'User authentication & personal report submission history',
      'Admin dashboard for report verification & moderation'
    ],
    status: 'Hackathon Prototype',
    githubUrl: 'https://github.com/Ayaan-20-11/scam-kavach',
    liveUrl: 'https://scam-kavach.vercel.app/main.html',
    bannerImage: '/assets/scam_kavach_frame_4.jpg',
    images: [
      '/assets/scam_kavach_frame_4.jpg',
      '/assets/scam_kavach_report_screen.jpg',
      '/assets/scam_kavach_inspector_screen.jpg',
      '/assets/scam_kavach_banner.jpeg'
    ],
    highlights: ['Llama 3.3 70B Inference', 'Community Intelligence', 'Real-time Verification']
  },
  {
    id: 'netra',
    name: 'NETRA',
    category: 'Space Tech · Simulation · Smart India Hackathon',
    tagline: 'AI-based virtual camera tracking for coarse alignment of mobile FSOC terminals.',
    description: 'An advanced software simulation developed for Smart India Hackathon 2026 (Problem Statement SIH26169 · ISRO Department of Space). NETRA models optical coarse alignment for Free-Space Optical Communication (FSOC) mobile ground and aerial terminals.',
    problemStatement: 'Testing coarse alignment on physical FSOC optical terminals requires expensive high-speed cameras, precision pan-tilt optical mechanisms, and controlled bench environments. Evaluating detection algorithms without hardware requires closed-loop simulation.',
    whyBuilt: 'Engineered for the ISRO SIH 2026 challenge to close the coarse-alignment tracking loop entirely in software.',
    myRole: 'Lead Software Architect — Implemented synthetic sensor projection, kinematic gimbal steering loop, benchmark suite in TypeScript, and tracking error estimation.',
    howItWorks: [
      'Synthetic Camera Projection: Generates what a physical tracking sensor observes in 3D space with disturbance noise.',
      'Detector & Estimator Pipeline: Continuously proposes beacon target candidates and locks tracks through angular jitter.',
      'Rate-Limited Gimbal Kinematics: Commands optical boresight adjustments under mechanical motor speed and acceleration constraints.',
      'Automated Benchmark Loop: Evaluates pointing error across 11 test disturbance scenarios (nominal pointing: 0.8 mrad vs 20.9 mrad lock window).'
    ],
    techStack: ['TypeScript', 'Vite', 'React', 'Simulation Engine', 'Kinematics', 'Benchmark Harness'],
    features: [
      'Full closed-loop software FSOC tracking simulation',
      'Synthetic virtual camera projection with noise modeling',
      '0.8 mrad pointing precision under simulated vibration',
      '11 automated stress scenarios with pointing error telemetry',
      'Zero external telemetry dependency; 100% reproducible test suite'
    ],
    status: 'Simulation',
    githubUrl: 'https://github.com/Ayaan-20-11/netra',
    bannerImage: '/assets/netra_isro_preview.png',
    images: [
      '/assets/netra_isro_preview.png'
    ],
    highlights: ['ISRO SIH26169 Challenge', '0.8 mrad Pointing Precision', 'Closed-Loop Telemetry']
  },
  {
    id: 'design-aura',
    name: 'Design Aura',
    category: 'Entrepreneurship · Web Agency · Experiment',
    tagline: 'Helping traditional bakeries, cafes, and local brands transition to modern digital experiences.',
    description: 'An entrepreneurial initiative co-founded with Daksh Nandan, focused on building bespoke, fast, and accessible digital storefronts for traditional local businesses.',
    problemStatement: 'Numerous local bakeries, cafes, and mom-and-pop restaurants in India lacked professional online branding, menus, and digital contact channels, relying solely on footfall or high-commission delivery aggregators.',
    whyBuilt: 'To test product-market fit, discover small-business client needs, and explore the practicalities of launching a creative design and development studio.',
    myRole: 'Founder & Frontend Engineer — Directed brand positioning, designed website concepts, authored responsive frontend code, and established client service packages.',
    howItWorks: [
      'Tailored Visual Identity: Highlighting bakery specials, artisanal bakery aesthetics, and chef portfolios.',
      'Responsive Mobile Menus: Lightweight, zero-friction browsing for local restaurant patrons.',
      'Transparent Pricing & Inquiries: Clear tier structures for local entrepreneurs seeking digital presence.'
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Netlify', 'Responsive Design'],
    features: [
      'Bespoke digital branding concepts for local merchants',
      'Interactive service showcases & bakery menu presentations',
      'Affordable tiered pricing packages',
      'Responsive, high-performance static architecture'
    ],
    status: 'Discontinued',
    githubUrl: 'https://github.com/Ayaan-20-11/design-aura',
    liveUrl: 'https://designaura7896.netlify.app/',
    bannerImage: '/assets/design_aura_screenshot.png',
    images: [
      '/assets/design_aura_screenshot.png',
      '/assets/design_aura_logo.png'
    ],
    highlights: ['Co-Founded with Daksh Nandan', 'Local Merchant Outreach', 'Discontinued Growth Experiment']
  },
  {
    id: 'zentro',
    name: 'Zentro',
    category: 'Open Source · E-Commerce · Community Maintainer',
    tagline: 'Open-source e-commerce storefront & beginner-friendly contributor community — 30 closed PRs & 12 contributors.',
    description: 'An open-source, dark glassmorphic e-commerce storefront built with HTML5, CSS3, and Vanilla JavaScript where I serve as Founder & Maintainer—actively building a welcoming open-source community with 30 closed pull requests (28 merged), 12 contributors, and 77 curated good first issues.',
    problemStatement: 'New open-source developers often struggle to find welcoming repositories with clear onboarding, structured governance, and well-scoped tasks. Zentro combines a clean e-commerce storefront prototype with an active, beginner-friendly contributor ecosystem.',
    whyBuilt: 'Evolved from a solo frontend e-commerce prototype into an open-source community—built to mentor newcomers, practice real maintainer workflows, write contribution guidelines, and collaborate with developers worldwide.',
    myRole: 'Founder & Open-Source Maintainer — Built the core storefront UI & localStorage cart flows, authored CONTRIBUTING.md, CODE_OF_CONDUCT.md, and test suites, created 77 good first issues, reviewed incoming PRs, and closed 30 pull requests (28 merged) across 12 community contributors.',
    howItWorks: [
      'Community Onboarding & Good First Issues: Created and curated 77 beginner-friendly good first issues so new contributors can land meaningful first PRs.',
      'Maintainer Review & Governance: Reviewed pull requests, guided contributors on clean commits and tests, and closed 30 PRs (28 merged) across 18 repository forks.',
      'Client-Side Storefront & Persistence: Dark glassmorphic storefront with modular catalog discovery, localStorage cart management, and checkout flow.'
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Open Source Maintainer', 'Playwright Tests', 'GitHub Governance'],
    features: [
      '30 closed pull requests (28 merged) & 2 active open PRs from 12 contributors',
      '77 curated good first issues with CONTRIBUTING.md & CODE_OF_CONDUCT.md',
      'Dark glassmorphic e-commerce UI with localStorage cart & checkout flow',
      'Automated Playwright storefront and regression test suite'
    ],
    status: 'Active',
    githubUrl: 'https://github.com/Ayaan-20-11/Zentro-',
    bannerImage: '/assets/zentro_landing.png',
    images: [
      '/assets/zentro_landing.png',
      '/assets/zentro_storefront.png',
      '/assets/zentro_checkout.png'
    ],
    highlights: ['30 Closed PRs (28 Merged)', '12 Contributors', '77 Good First Issues']
  },
  {
    id: 'intervu-ai',
    name: 'Intervu AI',
    category: 'Artificial Intelligence · Generative AI · Hackathon Prototype',
    tagline: 'Adaptive AI interview agent with dynamic follow-up questioning.',
    description: 'An AI-powered interview agent built during a 48-hour hackathon leveraging Google Gemini API and Next.js. Intervu AI evaluates candidate responses in real-time and adapts subsequent questions dynamically.',
    problemStatement: 'Traditional technical screening involves rigid static questionnaires that fail to probe deep conceptual understanding or adapt when a candidate demonstrates advanced knowledge.',
    whyBuilt: 'Created during a 48-hour hackathon to test autonomous question sequencing and semantic evaluation with Google Generative AI.',
    myRole: 'AI & Systems Developer — Designed the evaluation prompts, candidate response schema, and integration with the Gemini API.',
    howItWorks: [
      'Candidate Response Analysis: Parses answers against rubric criteria using structured LLM schemas.',
      'Adaptive Strategy Engine: Chooses whether to increase difficulty, ask for edge cases, or pivot topics based on score.',
      'Session State Management: Tracks interview progression and generates final evaluation summaries.'
    ],
    techStack: ['Next.js 16', 'React 19', 'Google Gemini API', 'TypeScript', 'Zod', 'Tailwind CSS'],
    features: [
      'Dynamic question difficulty calibration',
      'Multimodal candidate answer evaluation',
      'Structured rubric scoring via Zod schemas',
      '48-hour hackathon proof-of-concept'
    ],
    status: 'Hackathon Prototype',
    bannerImage: '/assets/intervu_ai_preview.png',
    images: ['/assets/intervu_ai_preview.png'],
    highlights: ['Gemini API', 'Adaptive Rubrics', '48-Hour Sprint']
  },
  {
    id: 'snake-and-ladders',
    name: 'Snake and Ladders GUI',
    category: 'Software Development · Desktop Application',
    tagline: 'Multiplayer desktop game with Python, Tkinter physics, and board mechanics.',
    description: 'A complete desktop implementation of the classic Snake and Ladders board game supporting 2 to 4 players, built using Python and the Tkinter GUI toolkit.',
    problemStatement: 'Building an interactive GUI game from scratch requires coordinate translation, turn management, event handling, and robust win-condition tracking.',
    whyBuilt: 'Developed as a foundational software engineering project to master object-oriented architecture and desktop graphics.',
    myRole: 'Sole Developer — Engineered the entire game loop, GUI drawing logic, dice animations, and player turn state.',
    howItWorks: [
      'Board Coordinate Mapping: Mathematically translates 1–100 grid numbers to pixel coordinates on the 10x10 board.',
      'Physics Dice Roll: Randomized dice generation with visual feedback and player turn rotation.',
      'Snake & Ladder Detection: Instant position repositioning upon landing on snake heads or ladder bases.'
    ],
    techStack: ['Python 3', 'Tkinter', 'OOP Principles', 'Desktop GUI'],
    features: [
      '2–4 player multiplayer mode with custom names',
      'Animated dice rolling mechanism',
      'Visual snakes, ladders, and player pawns',
      'Winner detection and Play Again loop'
    ],
    status: 'Completed',
    githubUrl: 'https://github.com/Ayaan-20-11/snake-and-ladders-python',
    bannerImage: '/assets/snake_screenshot1.png',
    images: [
      '/assets/snake_screenshot1.png',
      '/assets/snake_screenshot2.png',
      '/assets/snake_screenshot3.png'
    ],
    highlights: ['Python & Tkinter', 'Local Multiplayer', 'OOP Game Loop']
  }
];

export const FeaturedProjects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('All');

  const categories = ['All', 'Cybersecurity', 'Space Tech', 'Entrepreneurship', 'AI & Games'];

  const filteredProjects = PROJECTS.filter((p) => {
    if (filterCategory === 'All') return true;
    if (filterCategory === 'Cybersecurity') return p.id === 'scam-kavach';
    if (filterCategory === 'Space Tech') return p.id === 'netra';
    if (filterCategory === 'Entrepreneurship') return p.id === 'design-aura' || p.id === 'zentro';
    if (filterCategory === 'AI & Games') return p.id === 'intervu-ai' || p.id === 'snake-and-ladders';
    return true;
  });

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-zinc-200 dark:border-zinc-800 pb-8">
        <div>
          <div className="flex items-center space-x-2 text-amber-500 font-mono-code text-xs uppercase tracking-widest mb-3">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>03 // Featured Works</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-zinc-900 dark:text-white tracking-tight">
            Crafted Systems. <br />
            <span className="text-zinc-600 dark:text-zinc-300">Magic Behind the Doors.</span>
          </h2>
        </div>
        <p className="text-sm text-zinc-600 dark:text-zinc-300 max-w-md mt-4 md:mt-0 font-normal leading-relaxed">
          Detailed case studies grounded in actual repositories and deployments. Each project represents an authentic problem, technical experiment, or team collaboration.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              filterCategory === cat
                ? 'bg-amber-500 text-zinc-950 font-bold shadow-md shadow-amber-500/20'
                : 'border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-zinc-700 bg-white/40 dark:bg-zinc-900/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* PROJECTS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <Interactive3DCard
            key={project.id}
            className="group rounded-3xl glass-panel overflow-hidden border border-zinc-200 dark:border-zinc-800/90 hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:shadow-black/10 dark:hover:shadow-black/50"
          >
            <div>
              {/* Image Preview Container */}
              <div 
                onClick={() => setSelectedProject(project)}
                className="relative h-52 sm:h-56 w-full overflow-hidden bg-zinc-950 cursor-pointer"
              >
                <img
                  src={project.bannerImage}
                  alt={project.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                {/* Status Badge */}
                <div className="absolute top-3.5 left-3.5 flex space-x-2">
                  <span className={`text-[10px] font-mono-code px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider backdrop-blur-md ${
                    project.status === 'Discontinued'
                      ? 'bg-zinc-800/80 text-zinc-300 border border-zinc-700'
                      : project.status === 'Simulation'
                      ? 'bg-sky-500/20 text-sky-400 border border-sky-500/30'
                      : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  }`}>
                    {project.status}
                  </span>
                </div>

                {/* Inspect Case Study Hint */}
                <div className="absolute bottom-3.5 right-3.5 px-3 py-1 rounded-lg bg-black/60 backdrop-blur-md text-[11px] font-mono-code text-zinc-300 border border-white/10 group-hover:bg-amber-500 group-hover:text-black group-hover:font-semibold transition-colors flex items-center space-x-1">
                  <span>Inspect Portal</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 text-left">
                <span className="text-[11px] font-mono-code uppercase tracking-wider text-amber-500 block mb-1">
                  {project.category}
                </span>
                <h3 
                  onClick={() => setSelectedProject(project)}
                  className="text-xl font-display font-bold text-zinc-900 dark:text-white group-hover:text-amber-500 transition-colors cursor-pointer"
                >
                  {project.name}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-2 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-zinc-200/60 dark:border-zinc-800/60">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[10px] font-mono-code rounded bg-zinc-200/50 dark:bg-zinc-800/60 text-zinc-700 dark:text-zinc-300 border border-zinc-300/40 dark:border-zinc-700/40"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="px-2 py-0.5 text-[10px] font-mono-code rounded bg-zinc-200/30 dark:bg-zinc-800/30 text-zinc-600 dark:text-zinc-400">
                      +{project.techStack.length - 4} more
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="px-6 py-4 bg-zinc-100/40 dark:bg-zinc-950/40 border-t border-zinc-200/60 dark:border-zinc-800/60 flex items-center justify-between">
              <button
                onClick={() => setSelectedProject(project)}
                className="text-xs font-bold text-zinc-800 dark:text-zinc-200 hover:text-amber-500 flex items-center space-x-1 cursor-pointer transition-colors"
              >
                <span>Full Blueprint</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>

              <div className="flex items-center space-x-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/60 dark:hover:bg-zinc-800/60 transition-colors"
                    title="View GitHub Repository"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg text-amber-500 hover:text-amber-400 hover:bg-amber-500/10 transition-colors"
                    title="Open Live Website"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

          </Interactive3DCard>
        ))}
      </div>

      {/* Discontinued Project Notice Transparency Card */}
      <div className="mt-12 p-6 rounded-2xl bg-zinc-100/60 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 text-left flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono-code uppercase tracking-wider text-zinc-600 dark:text-zinc-300 font-semibold block mb-1">
            Product Exploration & Growth Note
          </span>
          <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 max-w-3xl leading-relaxed">
            "Design Aura was an early entrepreneurial experiment that I eventually discontinued. It gave me an opportunity to explore product development, business positioning, website design, and the challenges of turning an idea into something real."
          </p>
        </div>
        <a
          href="https://github.com/Ayaan-20-11/design-aura"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-xs font-mono-code text-amber-500 hover:underline"
        >
          View Archived Code ↗
        </a>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

    </section>
  );
};
