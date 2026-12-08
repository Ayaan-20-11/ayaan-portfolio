import React, { useState } from 'react';
import { 
  Award, 
  ExternalLink, 
  Calendar, 
  CheckCircle2, 
  Maximize2, 
  Building2, 
  GraduationCap,
  Sparkles,
  Search
} from 'lucide-react';
import { Certificate } from '../types';
import { CertificateModal } from './CertificateModal';
import { Interactive3DCard } from './Interactive3DCard';

const CERTIFICATES: Certificate[] = [
  {
    id: 'cert-python',
    title: 'Certificate in Python Programming',
    issuer: 'Centre for Development of Advanced Computing (C-DAC ACTS Pune)',
    issueDate: 'Dec 16, 2024 (Sep–Nov 2024)',
    grade: "Grade 'A+'",
    credentialId: 'MAJ04Se24731093 / P065703',
    imageUrl: '/assets/cert_cdac_python.jpg',
    category: 'Programming',
    description: 'Completed 100 hours of intensive training covering Python programming fundamentals, data structures, object-oriented concepts, and algorithmic problem solving at Jai Enterprises, Chembur with Grade A+ honors.',
    keySkills: ['Python 3', 'Object-Oriented Programming', 'Data Handling', 'Algorithmic Problem Solving']
  },
  {
    id: 'cert-cpp',
    title: 'Certificate in C++ Programming',
    issuer: 'Centre for Development of Advanced Computing (C-DAC ACTS Pune)',
    issueDate: 'Oct 08, 2024 (Jun–Aug 2024)',
    grade: "Grade 'A+'",
    credentialId: 'MAJ04Ju24731076 / P059665',
    imageUrl: '/assets/cert_cdac_cpp.jpg',
    category: 'Programming',
    description: 'Completed 72 hours of rigorous training in C++ programming, memory management, pointers, class hierarchies, and algorithmic problem-solving at Jai Enterprises, Chembur with Grade A+ honors.',
    keySkills: ['C++', 'Memory Architecture', 'Object-Oriented Design', 'Pointers & References']
  },
  {
    id: 'cert-google-ai',
    title: 'AI Fundamentals',
    issuer: 'Google (Authorized Course via Coursera)',
    issueDate: 'Jun 07, 2026',
    credentialId: '01QWJWOVKKYW',
    verifyUrl: 'https://coursera.org/verify/01QWJWOVKKYW',
    imageUrl: '/assets/cert_google_ai.jpg',
    category: 'AI & Data',
    description: 'Authorized by Google and signed by Amanda Brophy (Global Director of Google Career Certificates). Comprehensive curriculum covering foundational AI concepts, machine learning principles, generative AI capabilities, ethical AI considerations, and enterprise industry applications.',
    keySkills: ['Generative AI', 'Machine Learning Basics', 'Ethical AI Practices', 'Industry Applications']
  },
  {
    id: 'cert-worldquant',
    title: 'WorldQuant Challenge® Gold Certificate',
    issuer: 'WorldQuant BRAIN',
    issueDate: 'Official Award',
    grade: "Gold Level",
    credentialId: 'WorldQuant Challenge® Gold Level Award',
    verifyUrl: 'https://www.worldquantbrain.com/',
    imageUrl: '/assets/cert_worldquant_gold.png',
    category: 'Quantitative Finance',
    description: 'Official WorldQuant Challenge® Gold Certificate awarded for quantitative finance alpha generation, financial time-series simulation, turnover constraints, and statistical optimization across thousands of global securities. Authorized by Nitish Maini, Chief Strategy Officer of WorldQuant.',
    keySkills: ['Alpha Formulation', 'Sharpe Optimization', 'Information Coefficient', 'Time-Series Modeling']
  },
  {
    id: 'cert-intervu-abtalks',
    title: 'Intervu AI — ABTalks AI Engineering Hackathon',
    issuer: 'ABTalks AI Engineering Cohort & Hackathon',
    issueDate: 'Hackathon Sprint · AI Engineering Cohort',
    grade: "Featured Prototype",
    credentialId: 'ABTalks AI Hackathon Sprint',
    imageUrl: '/assets/intervu_ai_preview.png',
    category: 'Hackathons',
    description: 'Engineered during the ABTalks AI Engineering cohort hackathon sprint: an adaptive AI technical interview platform powered by Google Gemini API. Features dynamic question difficulty calibration, structured evaluation rubrics, and real-time candidate assessment.',
    keySkills: ['Google Gemini API', 'Adaptive Interview Logic', 'Next.js 16', 'Full-Stack AI Engineering']
  }
];

export const Certifications: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Programming', 'AI & Data', 'Quantitative Finance', 'Hackathons'];

  const filteredCerts = CERTIFICATES.filter((c) => {
    if (activeCategory === 'All') return true;
    return c.category === activeCategory;
  });

  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-zinc-200 dark:border-zinc-800 pb-8">
        <div>
          <div className="flex items-center space-x-2 text-amber-500 font-mono-code text-xs uppercase tracking-widest mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>07 // Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-zinc-900 dark:text-white tracking-tight">
            Academic & Industry Honors. <br />
            <span className="text-zinc-600 dark:text-zinc-300">Ground-Truth Proof.</span>
          </h2>
        </div>
        <p className="text-sm text-zinc-600 dark:text-zinc-300 max-w-md mt-4 md:mt-0 font-normal leading-relaxed">
          Full interactive vault with verifiable credential IDs, high-resolution original previews, and issuing authority records.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              activeCategory === cat
                ? 'bg-amber-500 text-zinc-950 font-bold shadow-md shadow-amber-500/20'
                : 'border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-zinc-700 bg-white/40 dark:bg-zinc-900/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* CERTIFICATES SHOWCASE GRID (Inspired by Reel 1's "Lihat Sertifikat" & Reel 2's Vault) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
        {filteredCerts.map((cert) => (
          <Interactive3DCard
            key={cert.id}
            className="group rounded-3xl glass-panel overflow-hidden border border-zinc-200 dark:border-zinc-800/90 hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:shadow-black/10 dark:hover:shadow-black/50"
          >
            <div>
              {/* Certificate Image Frame */}
              <div 
                onClick={() => setSelectedCert(cert)}
                className="relative h-56 sm:h-60 w-full overflow-hidden bg-zinc-950 cursor-pointer flex items-center justify-center p-3"
              >
                <img
                  src={cert.imageUrl}
                  alt={cert.title}
                  className="max-h-full max-w-full object-contain rounded-lg transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

                {/* Category & Grade Badges */}
                <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                  <span className="text-[10px] font-mono-code px-2 py-0.5 rounded-full bg-zinc-900/80 text-amber-400 border border-amber-500/30 backdrop-blur-md font-semibold">
                    {cert.category}
                  </span>
                  {cert.grade && (
                    <span className="text-[10px] font-mono-code px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 backdrop-blur-md font-bold">
                      {cert.grade}
                    </span>
                  )}
                </div>

                {/* Zoom Icon Hint */}
                <div className="absolute bottom-3.5 right-3.5 p-2 rounded-xl bg-black/60 backdrop-blur-md text-zinc-300 border border-white/10 group-hover:bg-amber-500 group-hover:text-black transition-colors">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <span className="text-[11px] font-mono-code text-zinc-600 dark:text-zinc-300 block mb-1">
                  {cert.issueDate}
                </span>
                <h3 
                  onClick={() => setSelectedCert(cert)}
                  className="text-lg font-display font-bold text-zinc-900 dark:text-white group-hover:text-amber-500 transition-colors cursor-pointer"
                >
                  {cert.title}
                </h3>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 font-medium">
                  {cert.issuer}
                </p>

                {cert.credentialId && (
                  <p className="text-[11px] font-mono-code text-zinc-600 dark:text-zinc-300 mt-2 truncate">
                    ID: {cert.credentialId}
                  </p>
                )}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="px-6 py-4 bg-zinc-100/40 dark:bg-zinc-950/40 border-t border-zinc-200/60 dark:border-zinc-800/60 flex items-center justify-between">
              <button
                onClick={() => setSelectedCert(cert)}
                className="text-xs font-bold text-zinc-800 dark:text-zinc-200 hover:text-amber-500 transition-colors cursor-pointer"
              >
                Inspect Certificate ↗
              </button>

              {cert.verifyUrl ? (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono-code text-amber-500 hover:underline flex items-center space-x-1"
                >
                  <span>Verify</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <span className="text-[11px] font-mono-code text-emerald-500 flex items-center space-x-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Verified</span>
                </span>
              )}
            </div>

          </Interactive3DCard>
        ))}
      </div>

      {/* Interactive Modal */}
      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />

    </section>
  );
};
