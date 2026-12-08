import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, 
  Briefcase, 
  Printer,
  Download,
  FileText,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return createPortal(
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-6 lg:p-8 bg-zinc-950/85 backdrop-blur-2xl animate-in fade-in duration-200">
      
      <div className="absolute inset-0" onClick={onClose} />

      {/* Prominent Floating Close Button */}
      <button
        onClick={onClose}
        className="fixed top-4 right-4 sm:top-6 sm:right-8 z-[1000] flex items-center space-x-2 px-3.5 py-2 rounded-full bg-zinc-900/95 hover:bg-zinc-800 text-white border border-amber-500/60 hover:border-amber-400 shadow-2xl backdrop-blur-md transition-all hover:scale-105 cursor-pointer group"
        aria-label="Close resume viewer (Escape)"
        title="Close (ESC)"
      >
        <span className="text-[11px] font-mono-code text-zinc-300 group-hover:text-amber-400 font-semibold hidden sm:inline">ESC</span>
        <div className="w-6 h-6 rounded-full bg-amber-500/20 group-hover:bg-amber-500 flex items-center justify-center text-amber-400 group-hover:text-black transition-colors">
          <X className="w-3.5 h-3.5" />
        </div>
      </button>

      <div className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-3xl glass-panel bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 shadow-2xl p-6 sm:p-10 text-left z-10 flex flex-col space-y-6 mt-6 sm:mt-0">
        
        {/* Top Controls with Aesthetic Direct Download CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-5 pr-12">
          <div className="flex items-center space-x-2 text-xs font-mono-code text-amber-500 uppercase tracking-wider">
            <Briefcase className="w-4 h-4" />
            <span>Curriculum Vitae · Ayaan Kapoor</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* ULTRA-AESTHETIC DIRECT RESUME DOWNLOAD BUTTON */}
            <a
              href="/assets/Ayaan_Kapoor_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-orange-400 hover:from-amber-400 hover:to-orange-300 text-zinc-950 font-display font-bold text-xs shadow-lg shadow-amber-500/20 hover:shadow-amber-500/35 transition-all hover:scale-[1.02] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Official Resume (PDF)</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>

            <a
              href="/assets/Ayaan_Kapoor_Resume.docx"
              download
              className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:border-amber-500/50 bg-zinc-100/60 dark:bg-zinc-900/60 text-xs font-mono-code text-zinc-700 dark:text-zinc-300 hover:text-amber-500 transition-colors"
              title="Download Word Document"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>DOCX</span>
            </a>

            <button
              onClick={handlePrint}
              className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-600 text-xs font-semibold text-zinc-800 dark:text-zinc-200 transition-colors cursor-pointer"
              title="Print document"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>
          </div>
        </div>

        {/* Aesthetic Highlight Banner for Direct Resume Access */}
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-transparent border border-amber-500/30 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-500">
              <Sparkles className="w-4 h-4" />
            </span>
            <span className="text-xs text-zinc-700 dark:text-zinc-300 font-medium">
              Want the full unedited document? You can open or download Ayaan's official resume directly.
            </span>
          </div>
          <a
            href="/assets/Ayaan_Kapoor_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono-code font-bold text-amber-500 hover:underline shrink-0 ml-3"
          >
            Open Original PDF ↗
          </a>
        </div>

        {/* Resume Content Body */}
        <div className="space-y-6 text-zinc-900 dark:text-zinc-100">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800/80 pb-6">
            <div>
              <h2 className="text-3xl font-display font-bold">Ayaan Kapoor</h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
                Computer Science Undergraduate • Systems & Agentic AI Developer • Quant Explorer
              </p>
              <p className="text-xs text-zinc-500 mt-1">
                Bengaluru, Karnataka, India
              </p>
            </div>

            <div className="flex flex-col sm:items-end text-xs font-mono-code text-zinc-600 dark:text-zinc-400 space-y-1">
              <a href="tel:8142603030" className="hover:text-amber-500 font-semibold text-zinc-900 dark:text-zinc-200">+91 8142603030</a>
              <a href="mailto:ayaankapoor2011@gmail.com" className="hover:text-amber-500">ayaankapoor2011@gmail.com</a>
              <a href="https://github.com/Ayaan-20-11" target="_blank" rel="noreferrer" className="hover:text-amber-500">github.com/Ayaan-20-11</a>
              <a href="https://www.linkedin.com/in/ayaan-kapoor/" target="_blank" rel="noreferrer" className="hover:text-amber-500">linkedin.com/in/ayaan-kapoor</a>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono-code uppercase tracking-wider text-amber-500 font-bold">
              Education
            </h3>
            <div className="p-4 rounded-xl bg-zinc-100/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-sm font-bold">Newton School of Technology × S-VYASA University</h4>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">Bachelor of Technology (B.Tech) in Computer Science</p>
                </div>
                <span className="text-xs font-mono-code text-zinc-500">Bengaluru, India</span>
              </div>
            </div>
          </div>

          {/* Key Projects */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono-code uppercase tracking-wider text-amber-500 font-bold">
              Key Projects & Systems
            </h3>

            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-zinc-100/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 text-xs space-y-1.5">
                <div className="flex justify-between font-bold text-sm">
                  <span>Scam Kavach — Fraud Intelligence Platform</span>
                  <span className="font-mono-code text-xs text-amber-500">Hackathon Prototype</span>
                </div>
                <p className="text-zinc-600 dark:text-zinc-300">
                  Built a community-driven scam intelligence system with multi-identifier verification (Phone, UPI, URL, QR) and Kavach AI Inspector powered by Groq API (Llama 3.3 70B) for phishing & urgency score detection. Stack: HTML, Tailwind, Node, Express, Supabase.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-100/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 text-xs space-y-1.5">
                <div className="flex justify-between font-bold text-sm">
                  <span>NETRA — ISRO FSOC Optical Coarse Alignment</span>
                  <span className="font-mono-code text-xs text-sky-400">SIH 2026 (SIH26169)</span>
                </div>
                <p className="text-zinc-600 dark:text-zinc-300">
                  Engineered closed-loop tracking simulation for mobile Free-Space Optical Communication (FSOC) terminals. Features synthetic camera rendering, track estimator, and rate-limited gimbal kinematics with 0.8 mrad pointing precision over 11 stress scenarios.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-100/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 text-xs space-y-1.5">
                <div className="flex justify-between font-bold text-sm">
                  <span>Design Aura — Local Business Digital Transition</span>
                  <span className="font-mono-code text-xs text-zinc-500">Founder & Frontend</span>
                </div>
                <p className="text-zinc-600 dark:text-zinc-300">
                  Co-founded web design initiative helping traditional Indian bakeries, cafes, and shops establish modern online presences. Directed brand concepts, client packaging, and lightweight frontend deployment.
                </p>
              </div>
            </div>
          </div>

          {/* Open Source */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono-code uppercase tracking-wider text-amber-500 font-bold">
              Open Source Contributions (23+ Merged / Landed PRs)
            </h3>
            <div className="p-4 rounded-xl bg-zinc-100/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 text-xs space-y-2">
              <p><strong className="text-zinc-900 dark:text-zinc-100">NoHuman (no-human-ai/no_human #513, #563–#568):</strong> 6 PRs landed on main in one week across merge gate, automated reviewer, and eval harness; endorsed by mentor Eyal Golan.</p>
              <p><strong className="text-zinc-900 dark:text-zinc-100">Checkstyle (#22455 merged, #22433 open):</strong> Authored AST rule detecting illegal unary increment/decrement of Java pattern variables.</p>
              <p><strong className="text-zinc-900 dark:text-zinc-100">Open Food Facts (Server #14809 &amp; Docs #163 merged; Explorer #2150 open):</strong> Docker HEALTHCHECK directives &amp; Fumadocs API migration.</p>
              <p><strong className="text-zinc-900 dark:text-zinc-100">LingDojo KanaDojo (#33786, #33766 merged) &amp; Obsidian Agent (#13 merged):</strong> Curriculum content &amp; Apple Calendar connector docs.</p>
            </div>
          </div>

          {/* Honors & Certifications */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono-code uppercase tracking-wider text-amber-500 font-bold">
              Honors & Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-zinc-100/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800">
                <span className="font-bold text-amber-500 block">WorldQuant BRAIN Gold Certification</span>
                <span className="text-zinc-500">Alpha formulation & financial simulation</span>
              </div>
              <div className="p-3 rounded-lg bg-zinc-100/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800">
                <span className="font-bold text-zinc-900 dark:text-zinc-100 block">Google AI Fundamentals</span>
                <span className="text-zinc-500">Coursera Verified (ID: 01QWJWOVKKYW)</span>
              </div>
              <div className="p-3 rounded-lg bg-zinc-100/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800">
                <span className="font-bold text-emerald-500 block">C-DAC Python (Grade 'A+')</span>
                <span className="text-zinc-500">100 hrs intensive training (Dec 2024)</span>
              </div>
              <div className="p-3 rounded-lg bg-zinc-100/40 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800">
                <span className="font-bold text-emerald-500 block">C-DAC C++ (Grade 'A+')</span>
                <span className="text-zinc-500">72 hrs intensive training (Oct 2024)</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>,
    document.body
  );
};
