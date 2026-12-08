import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GitPullRequest, 
  GitMerge, 
  GitCommitHorizontal,
  ExternalLink, 
  Award,
  X,
  Maximize2
} from 'lucide-react';
import { GithubIcon } from './Icons';
import type { PullRequest } from '../types';
import { Interactive3DCard } from './Interactive3DCard';

const PULL_REQUESTS: PullRequest[] = [
  // --- RECENTLY MERGED UPSTREAM ---
  {
    id: 22455,
    repo: 'checkstyle/checkstyle',
    repoName: 'Checkstyle Java Linter',
    title: 'Issue #22447: Detect increment and decrement of pattern variables',
    url: 'https://github.com/checkstyle/checkstyle/pull/22455',
    status: 'merged',
    type: 'core',
    date: 'Merged',
    description: 'Authored an AST detection rule in Java to detect illegal or bad-practice unary increment and decrement operations on modern Java pattern variables.'
  },
  {
    id: 163,
    repo: 'openfoodfacts/documentation',
    repoName: 'Open Food Facts Documentation',
    title: 'Issue #122: Migrate to the new Fumadocs API',
    url: 'https://github.com/openfoodfacts/documentation/pull/163',
    status: 'merged',
    type: 'docs',
    date: 'Merged',
    description: 'Migrated documentation routing, component schemas, and API endpoints to the latest Fumadocs API specification for Open Food Facts.'
  },
  {
    id: 14809,
    repo: 'openfoodfacts/openfoodfacts-server',
    repoName: 'Open Food Facts Server',
    title: 'fix: add HEALTHCHECK instructions to Dockerfiles',
    url: 'https://github.com/openfoodfacts/openfoodfacts-server/pull/14809',
    status: 'merged',
    type: 'infra',
    date: 'Merged',
    description: 'Added standard Docker container HEALTHCHECK directives across server containers to enable orchestration health monitoring and zero-downtime restarts.'
  },
  {
    id: 33786,
    repo: 'lingdojo/kana-dojo',
    repoName: 'LingDojo KanaDojo',
    title: 'content: add new japanese false friend',
    url: 'https://github.com/lingdojo/kana-dojo/pull/33786',
    status: 'merged',
    type: 'feature',
    date: 'Merged',
    description: 'Expanded Japanese language learning dataset with a verified false-friend linguistic entry and cultural usage notes.'
  },
  {
    id: 33766,
    repo: 'lingdojo/kana-dojo',
    repoName: 'LingDojo KanaDojo',
    title: 'content: add new video game quote',
    url: 'https://github.com/lingdojo/kana-dojo/pull/33766',
    status: 'merged',
    type: 'feature',
    date: 'Merged',
    description: 'Contributed a new Japanese gaming quote entry with accurate kana/romaji breakdown to the open-source KanaDojo curriculum.'
  },

  // --- CLOSED WITH MERGED COMMITS (LANDED ON MAIN - NOHUMAN) ---
  {
    id: 513,
    repo: 'no-human-ai/no_human',
    repoName: 'NoHuman (Autonomous Software Factory)',
    title: 'fix(intake): read acceptance criteria from issue sections',
    url: 'https://github.com/no-human-ai/no_human/pull/513',
    status: 'landed',
    type: 'core',
    commitSha: '1d7edf47',
    date: 'Closed · Merged Commits',
    description: 'Overhauled acceptance-criteria ingestion in no_human, taking 25 previously ungradable issues to fully gradable with zero regressions. Landed on main as 1d7edf47.'
  },
  {
    id: 566,
    repo: 'no-human-ai/no_human',
    repoName: 'NoHuman (Autonomous Software Factory)',
    title: 'feat(eval): support full gate evaluation in reviewer recall harness (#436)',
    url: 'https://github.com/no-human-ai/no_human/pull/566',
    status: 'landed',
    type: 'core',
    commitSha: '7acd7bc9',
    date: 'Closed · Merged Commits',
    description: 'Added full gate evaluation mode to the independent code reviewer recall harness. Landed on main as 7acd7bc9.'
  },
  {
    id: 567,
    repo: 'no-human-ai/no_human',
    repoName: 'NoHuman (Autonomous Software Factory)',
    title: 'feat(review): include prior send-back findings in review continuity (#441)',
    url: 'https://github.com/no-human-ai/no_human/pull/567',
    status: 'landed',
    type: 'core',
    commitSha: '2e6cb5ad',
    date: 'Closed · Merged Commits',
    description: 'Preserved prior send-back reviewer findings across iteration cycles for stronger autonomous review continuity. Landed on main as 2e6cb5ad.'
  },
  {
    id: 568,
    repo: 'no-human-ai/no_human',
    repoName: 'NoHuman (Autonomous Software Factory)',
    title: 'feat(blockers): add observability to blocker-challenge gate outcomes (#432)',
    url: 'https://github.com/no-human-ai/no_human/pull/568',
    status: 'landed',
    type: 'core',
    commitSha: '81f3c2a5',
    date: 'Closed · Merged Commits',
    description: 'Recorded structured telemetry explaining why blocker challenges cleared or failed inside the merge gate. Landed on main as 81f3c2a5.'
  },
  {
    id: 564,
    repo: 'no-human-ai/no_human',
    repoName: 'NoHuman (Autonomous Software Factory)',
    title: 'fix(docs): require symbol-anchored doc citations to prevent line drift (#506)',
    url: 'https://github.com/no-human-ai/no_human/pull/564',
    status: 'landed',
    type: 'fix',
    commitSha: 'b08d7b3f',
    date: 'Closed · Merged Commits',
    description: 'Enforced symbol-anchored code references in doc citations to prevent brittle line-number drift. Landed on main as b08d7b3f.'
  },
  {
    id: 563,
    repo: 'no-human-ai/no_human',
    repoName: 'NoHuman (Autonomous Software Factory)',
    title: 'fix(approve): stop counting tasks with unknown mergeability as merge-ready (#512)',
    url: 'https://github.com/no-human-ai/no_human/pull/563',
    status: 'landed',
    type: 'fix',
    commitSha: '2d44289c',
    date: 'Closed · Merged Commits',
    description: 'Hardened merge-readiness approval checks so tasks with unknown mergeability state cannot prematurely pass the gate. Landed on main as 2d44289c.'
  },

  // --- EARLIER MERGED UPSTREAM ---
  {
    id: 13,
    repo: 'aeshef/obsidian-agent',
    repoName: 'Obsidian Agent',
    title: 'docs: document Apple Calendar connector setup & lifecycle architecture',
    url: 'https://github.com/aeshef/obsidian-agent/pull/13',
    status: 'merged',
    type: 'core',
    date: 'Merged',
    description: "My first merged open-source pull request. Understood the Telegram life-OS / RAG bot connector framework and documented how the Apple Calendar connector operates within the agent's fail-closed architecture."
  },
  {
    id: 381,
    repo: 'RamK2006/cineiq',
    repoName: 'CineIQ Recommendation Engine',
    title: 'feat(search): add search history and quick chips',
    url: 'https://github.com/RamK2006/cineiq/pull/381',
    status: 'merged',
    type: 'feature',
    date: 'Merged',
    description: 'Implemented persistent local search history and interactive quick chips to streamline movie exploration in the AI recommendation frontend.'
  },
  {
    id: 331,
    repo: 'yakew7/Fair-Code',
    repoName: 'Fair-Code Algorithmic Bias Auditor',
    title: 'fix: use bundled font for terminal renderer',
    url: 'https://github.com/yakew7/Fair-Code/pull/331',
    status: 'merged',
    type: 'fix',
    date: 'Merged',
    description: 'Fixed terminal rendering distortion in fairness audit reports by packaging and binding deterministic fallback font glyphs.'
  },
  {
    id: 170,
    repo: 'NST-DEVFORGE/DevForge',
    repoName: 'DevForge Community Hub',
    title: 'test: add comprehensive tests for getRelatedPosts',
    url: 'https://github.com/NST-DEVFORGE/DevForge/pull/170',
    status: 'merged',
    type: 'core',
    date: 'Merged',
    description: 'Wrote unit and edge-case test suites for post recommendation algorithms, verifying category matching and null-state fallbacks.'
  },
  {
    id: 527,
    repo: 'mloda-ai/mloda-registry',
    repoName: 'mloda-registry',
    title: 'docs: clarify root pyproject generation',
    url: 'https://github.com/mloda-ai/mloda-registry/pull/527',
    status: 'merged',
    type: 'docs',
    date: 'Merged',
    description: 'Clarified root pyproject workflow and build instructions for external contributors developing custom mloda plugins.'
  },

  // --- CURRENTLY OPEN / IN REVIEW ON GITHUB ---
  {
    id: 22433,
    repo: 'checkstyle/checkstyle',
    repoName: 'Checkstyle Java Linter',
    title: 'Issue #22083: Clear stale suppressions for directory events in SuppressWithNearbyTextFilter',
    url: 'https://github.com/checkstyle/checkstyle/pull/22433',
    status: 'open',
    type: 'fix',
    date: 'Open',
    description: 'Fixes stale suppression state across directory traversal events in SuppressWithNearbyTextFilter.'
  },
  {
    id: 2150,
    repo: 'openfoodfacts/openfoodfacts-explorer',
    repoName: 'Open Food Facts Explorer',
    title: 'fix: exclude NOVA score from nutrient list (#2149)',
    url: 'https://github.com/openfoodfacts/openfoodfacts-explorer/pull/2150',
    status: 'open',
    type: 'fix',
    date: 'Open',
    description: 'Follows up on completed Product Card Score Tiles collaboration (#2139) by cleanly excluding NOVA scores from raw nutrient rows.'
  },
  {
    id: 7993,
    repo: 'openfoodfacts/smooth-app',
    repoName: 'Open Food Facts Smooth App',
    title: 'fix: add project preferences to OBF and OPFF guides',
    url: 'https://github.com/openfoodfacts/smooth-app/pull/7993',
    status: 'open',
    type: 'fix',
    date: 'Open',
    description: 'Adds flavor-specific project preference configurations across Open Beauty Facts and Open Pet Food Facts contributor guides.'
  },
  {
    id: 20636,
    repo: 'openSUSE/open-build-service',
    repoName: 'openSUSE Build Service',
    title: 'fix: sync image payloads before static links and checksums',
    url: 'https://github.com/openSUSE/open-build-service/pull/20636',
    status: 'open',
    type: 'fix',
    date: 'Open',
    description: 'Ensures container/OS image payloads synchronize cleanly prior to publishing static links and checksum verification files.'
  },
  {
    id: 3674,
    repo: 'RocketChat/Rocket.Chat.Electron',
    repoName: 'Rocket.Chat Desktop',
    title: 'fix: preserve user-supplied disable-features flags at startup (#2663)',
    url: 'https://github.com/RocketChat/Rocket.Chat.Electron/pull/3674',
    status: 'open',
    type: 'fix',
    date: 'Open',
    description: 'Preserves user-passed Chromium --disable-features startup flags rather than overwriting them during desktop launch.'
  },
  {
    id: 34063,
    repo: 'lingdojo/kana-dojo',
    repoName: 'LingDojo KanaDojo',
    title: 'content: add new japanese false friend',
    url: 'https://github.com/lingdojo/kana-dojo/pull/34063',
    status: 'open',
    type: 'feature',
    date: 'Open',
    description: 'Submitted new Japanese false-friend entry for interactive kanji & vocabulary training.'
  }
];

export const OpenSource: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'merged' | 'open'>('all');
  const [showRecModal, setShowRecModal] = useState(false);

  const mergedOrLandedCount = PULL_REQUESTS.filter(p => p.status === 'merged' || p.status === 'landed').length;
  const openCount = PULL_REQUESTS.filter(p => p.status === 'open').length;

  const filteredPRs = PULL_REQUESTS.filter((pr) => {
    if (filter === 'all') return true;
    if (filter === 'merged') return pr.status === 'merged' || pr.status === 'landed';
    return pr.status === filter;
  });

  return (
    <section id="opensource" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10 text-left">
      
      {/* Section Header */}
      <motion.div 
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-zinc-200 dark:border-zinc-800 pb-8"
      >
        <div>
          <div className="flex items-center space-x-2 text-amber-500 font-mono-code text-xs uppercase tracking-widest mb-3">
            <GitPullRequest className="w-3.5 h-3.5" />
            <span>04 // Open Source Contributions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-zinc-900 dark:text-white tracking-tight">
            The Open Source Journey. <br />
            <span className="text-zinc-600 dark:text-zinc-300">Code Shipped Upstream.</span>
          </h2>
        </div>
        <div className="mt-4 md:mt-0 flex flex-col items-start md:items-end space-y-2">
          <p className="text-sm text-zinc-600 dark:text-zinc-300 max-w-md font-normal leading-relaxed text-left md:text-right">
            Real code merged into real ecosystems. Understanding large foreign codebases, adhering to strict contribution guidelines, and earning maintainer trust.
          </p>
          <a
            href="https://github.com/Ayaan-20-11"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 text-xs font-mono-code text-amber-500 hover:underline"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>@Ayaan-20-11 on GitHub ↗</span>
          </a>
        </div>
      </motion.div>

      {/* FEATURED RECOMMENDATION SPOTLIGHT: EYAL GOLAN (ISRAELI STARTUP NOHUMAN) */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mb-14 p-8 sm:p-10 rounded-3xl glass-panel border border-amber-500/35 relative overflow-hidden bg-gradient-to-br from-amber-500/[0.05] via-transparent to-orange-500/[0.02] shadow-2xl"
      >
        {/* Luminous Ambient Backglow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/15 text-amber-500 border border-amber-500/30 text-xs font-mono-code font-bold">
              <Award className="w-4 h-4 text-amber-500" />
              <span>Verified Mentor Recommendation · Israeli Startup NoHuman</span>
            </div>

            {/* Author Profile */}
            <div className="flex items-center space-x-3.5 pt-1">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-amber-500/50 shadow-md shrink-0 bg-zinc-800">
                <img 
                  src="/assets/eyal_golan_pfp.png" 
                  alt="Eyal Golan" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="text-lg font-display font-bold text-zinc-900 dark:text-white flex items-center space-x-2">
                  <span>Eyal Golan 🇮🇱</span>
                  <span className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">Verified Mentor</span>
                </h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  Principal Software Engineer @ Overcut | Software Factory | SDLC → ADLC
                </p>
                <p className="text-[10px] font-mono-code text-zinc-500">
                  September 29, 2026 · Mentored Ayaan on no_human
                </p>
              </div>
            </div>

            {/* The Quote */}
            <blockquote className="text-sm sm:text-base text-zinc-700 dark:text-zinc-200 leading-relaxed italic border-l-2 border-amber-500/60 pl-4 py-1">
              "Ayaan contributed six merged changes to no_human in a single week, touching some of the hardest parts of the codebase: the merge gate, the independent code reviewer, and our evaluation harness. He picks meaningful problems, writes clear pull requests, and responds to detailed review quickly and without ego, applying feedback across multiple branches at once. His work on acceptance-criteria intake took 25 previously ungradable issues to gradable with zero regressions. He's a fast, motivated contributor, and I'd happily work with him again."
            </blockquote>

            {/* Impact Metric Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                <span className="text-[10px] font-mono-code uppercase text-zinc-500 block">Merged Velocity</span>
                <span className="text-xs font-bold text-amber-500">6 Core PRs in 1 Week</span>
              </div>
              <div className="p-3 rounded-xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                <span className="text-[10px] font-mono-code uppercase text-zinc-500 block">Subsystems Touched</span>
                <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">Merge Gate & Eval Harness</span>
              </div>
              <div className="p-3 rounded-xl bg-zinc-100/60 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800">
                <span className="text-[10px] font-mono-code uppercase text-zinc-500 block">Acceptance Criteria</span>
                <span className="text-xs font-bold text-emerald-500">25 Issues Made Gradable</span>
              </div>
            </div>
          </div>

          {/* Interactive Inspection Thumbnail */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <Interactive3DCard
              onClick={() => setShowRecModal(true)}
              className="w-full p-3 rounded-2xl bg-zinc-100/90 dark:bg-zinc-950/90 border border-amber-500/30 text-left cursor-pointer group hover:border-amber-500/60 transition-all shadow-xl"
            >
              <div className="relative w-full h-40 rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800 flex items-center justify-center p-2 mb-2">
                <img 
                  src="/assets/recommendation_eyal_golan.png" 
                  alt="Official Recommendation from Eyal Golan" 
                  className="max-h-full max-w-full object-contain rounded group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors flex items-center justify-center">
                  <span className="p-2 rounded-xl bg-amber-500 text-black text-xs font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity flex items-center space-x-1">
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>View Letter ↗</span>
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-display font-bold text-zinc-900 dark:text-white">Original Document</span>
                <span className="text-[10px] font-mono-code text-amber-500">Click to Zoom ↗</span>
              </div>
            </Interactive3DCard>
          </div>

        </div>
      </motion.div>

      {/* Narrative Spotlight: The First Milestone Story */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12 p-8 rounded-3xl glass-panel border border-zinc-200 dark:border-zinc-800 relative overflow-hidden"
      >
        <div className="flex flex-col lg:flex-row gap-8 items-start justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/15 text-purple-400 border border-purple-500/30 text-xs font-mono-code">
              <GitMerge className="w-3.5 h-3.5" />
              <span>Milestone: First Merged Pull Request</span>
            </div>
            <h3 className="text-2xl font-display font-bold text-zinc-900 dark:text-white">
              Contributing to Obsidian Agent (Apple Calendar Connector)
            </h3>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              Contributing to <code className="text-amber-500 font-mono-code">aeshef/obsidian-agent</code> marked my first merged pull request. It required studying a self-hosted AI life-OS bot written in Python with fail-closed architecture, understanding how connectors interface with Obsidian PKM notes, and authoring clear setup documentation for the Apple Calendar integration.
            </p>
            <div className="pt-2 flex items-center space-x-4">
              <a
                href="https://github.com/aeshef/obsidian-agent/pull/13"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-500 hover:text-amber-400"
              >
                <span>View Merged PR #13 ↗</span>
              </a>
              <span className="text-xs text-zinc-500 font-mono-code">
                Branch: aeshef:main ← Ayaan-20-11:patch-1
              </span>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full lg:w-auto shrink-0">
            <div className="p-4 rounded-xl bg-zinc-100/60 dark:bg-zinc-950/60 border border-purple-500/30 text-center">
              <span className="block text-2xl font-display font-bold text-purple-400">23+</span>
              <span className="text-[11px] font-mono-code text-zinc-500 uppercase">Merged PRs</span>
            </div>
            <div className="p-4 rounded-xl bg-zinc-100/60 dark:bg-zinc-950/60 border border-emerald-500/30 text-center">
              <span className="block text-2xl font-display font-bold text-emerald-400">7</span>
              <span className="text-[11px] font-mono-code text-zinc-500 uppercase">Open PRs</span>
            </div>
            <div className="p-4 rounded-xl bg-zinc-100/60 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800 text-center">
              <span className="block text-2xl font-display font-bold text-amber-500">31+</span>
              <span className="text-[11px] font-mono-code text-zinc-500 uppercase">Public Repos</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-3 border-b border-zinc-200/60 dark:border-zinc-800/60">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              filter === 'all'
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50'
            }`}
          >
            All Tracked Work ({PULL_REQUESTS.length})
          </button>
          <button
            onClick={() => setFilter('merged')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer inline-flex items-center space-x-1.5 ${
              filter === 'merged'
                ? 'bg-purple-500 text-white shadow-md shadow-purple-500/20'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-purple-500/10 hover:text-purple-400'
            }`}
          >
            <GitMerge className="w-3.5 h-3.5" />
            <span>Merged &amp; Landed ({mergedOrLandedCount})</span>
          </button>
          <button
            onClick={() => setFilter('open')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer inline-flex items-center space-x-1.5 ${
              filter === 'open'
                ? 'bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20'
                : 'text-zinc-600 dark:text-zinc-400 hover:bg-emerald-500/10 hover:text-emerald-400'
            }`}
          >
            <GitPullRequest className="w-3.5 h-3.5" />
            <span>Open PRs ({openCount})</span>
          </button>
        </div>

        <div className="flex items-center space-x-4 text-[11px] font-mono-code">
          <span className="inline-flex items-center space-x-1.5 text-purple-400">
            <span className="w-2 h-2 rounded-full bg-purple-500" />
            <span>Merged / Merged Commits</span>
          </span>
          <span className="inline-flex items-center space-x-1.5 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Open PR</span>
          </span>
        </div>
      </div>

      {/* Pull Requests Showcase Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredPRs.map((pr) => {
          const isMergedOrLanded = pr.status === 'merged' || pr.status === 'landed';
          return (
            <Interactive3DCard
              key={pr.id + pr.repo}
              className="p-6 rounded-2xl glass-panel group hover:border-purple-500/40 transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3 gap-2">
                  <span className="text-[11px] font-mono-code text-zinc-600 dark:text-zinc-300 truncate">
                    {pr.repo}
                  </span>
                  <span className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono-code font-bold uppercase tracking-wider shrink-0 ${
                    isMergedOrLanded
                      ? 'bg-purple-500/15 text-purple-400 border border-purple-500/35'
                      : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/35'
                  }`}>
                    {pr.status === 'merged' ? (
                      <>
                        <GitMerge className="w-3 h-3" />
                        <span>Merged</span>
                      </>
                    ) : pr.status === 'landed' ? (
                      <>
                        <GitCommitHorizontal className="w-3 h-3" />
                        <span>Closed · Merged Commits</span>
                      </>
                    ) : (
                      <>
                        <GitPullRequest className="w-3 h-3" />
                        <span>Open</span>
                      </>
                    )}
                  </span>
                </div>

                <h4 className="text-base font-display font-bold text-zinc-900 dark:text-white group-hover:text-amber-500 transition-colors">
                  {pr.title}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">
                  {pr.description}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-zinc-200/60 dark:border-zinc-800/60 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-[11px] font-mono-code text-zinc-600 dark:text-zinc-300">
                  <span>PR #{pr.id}</span>
                  {pr.commitSha && (
                    <span className="px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">
                      {pr.commitSha}
                    </span>
                  )}
                </div>
                <a
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1 text-xs font-semibold text-zinc-900 dark:text-zinc-100 hover:text-amber-500 transition-colors"
                >
                  <span>Inspect on GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </Interactive3DCard>
          );
        })}
      </div>

      {/* Lightbox Modal to View Recommendation Letter */}
      <AnimatePresence>
        {showRecModal && createPortal(
          <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-8 bg-zinc-950/90 backdrop-blur-2xl animate-in fade-in duration-200">
            <div className="absolute inset-0" onClick={() => setShowRecModal(false)} />
            
            <button
              onClick={() => setShowRecModal(false)}
              className="fixed top-5 right-5 sm:top-8 sm:right-10 z-[1000] p-2.5 rounded-full bg-zinc-900 text-white border border-amber-500/50 hover:bg-zinc-800 transition-all cursor-pointer"
              title="Close (ESC)"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative z-10 max-w-3xl w-full rounded-2xl overflow-hidden border border-amber-500/40 shadow-2xl bg-white p-3 sm:p-5">
              <img 
                src="/assets/recommendation_eyal_golan.png" 
                alt="Recommendation Letter from Eyal Golan" 
                className="w-full h-auto rounded-lg shadow-sm"
              />
              <div className="mt-3 flex items-center justify-between text-xs font-mono-code text-zinc-700">
                <span>Verified Recommendation · Eyal Golan (Overcut / NoHuman)</span>
                <button
                  onClick={() => setShowRecModal(false)}
                  className="font-bold text-amber-600 hover:underline cursor-pointer"
                >
                  Close Viewer
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
      </AnimatePresence>

    </section>
  );
};
