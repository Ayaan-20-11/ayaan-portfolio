import React from 'react';
import { createPortal } from 'react-dom';
import { 
  X, 
  ExternalLink, 
  Award, 
  Calendar, 
  CheckCircle2, 
  Building2, 
  Sparkles,
  Download
} from 'lucide-react';
import { Certificate } from '../types';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  // Keyboard shortcut: Press Escape to close modal
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (certificate) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [certificate, onClose]);

  if (!certificate) return null;

  return createPortal(
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-6 lg:p-8 bg-zinc-950/85 backdrop-blur-2xl animate-in fade-in duration-200">
      
      {/* Click backdrop to dismiss */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Prominent Floating Close Button */}
      <button
        onClick={onClose}
        className="fixed top-4 right-4 sm:top-6 sm:right-8 z-[1000] flex items-center space-x-2 px-3.5 py-2 rounded-full bg-zinc-900/95 hover:bg-zinc-800 text-white border border-amber-500/60 hover:border-amber-400 shadow-2xl backdrop-blur-md transition-all hover:scale-105 cursor-pointer group"
        aria-label="Close certificate viewer (Escape)"
        title="Close (ESC)"
      >
        <span className="text-[11px] font-mono-code text-zinc-300 group-hover:text-amber-400 font-semibold hidden sm:inline">ESC</span>
        <div className="w-6 h-6 rounded-full bg-amber-500/20 group-hover:bg-amber-500 flex items-center justify-center text-amber-400 group-hover:text-black transition-colors">
          <X className="w-3.5 h-3.5" />
        </div>
      </button>

      {/* Modal Card */}
      <div className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl glass-panel bg-white/95 dark:bg-zinc-900/95 border border-zinc-300 dark:border-zinc-800 shadow-2xl p-6 sm:p-8 text-left z-10 flex flex-col space-y-6 mt-6 sm:mt-0">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4">
          <div>
            <div className="flex items-center space-x-2 mb-1.5">
              <span className="text-xs font-mono-code px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 font-semibold">
                {certificate.category}
              </span>
              {certificate.grade && (
                <span className="text-xs font-mono-code px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                  {certificate.grade}
                </span>
              )}
            </div>
            <h3 className="text-2xl font-display font-bold text-zinc-900 dark:text-white">
              {certificate.title}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">
              Issued by <span className="font-semibold text-zinc-800 dark:text-zinc-200">{certificate.issuer}</span>
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl border border-zinc-300 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-200/50 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            aria-label="Close viewer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate High-Res Viewer Frame */}
        <div className="relative w-full rounded-2xl overflow-hidden border border-zinc-300 dark:border-zinc-800 bg-zinc-950 flex items-center justify-center p-2 shadow-inner">
          <img
            src={certificate.imageUrl}
            alt={certificate.title}
            className="max-h-[55vh] w-auto object-contain rounded-xl"
          />
        </div>

        {/* Metadata Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono-code">
          <div className="p-3.5 rounded-xl bg-zinc-100/60 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/80">
            <span className="text-zinc-600 dark:text-zinc-300 block mb-1">Issue Date & Timeline</span>
            <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{certificate.issueDate}</span>
          </div>

          {certificate.credentialId && (
            <div className="p-3.5 rounded-xl bg-zinc-100/60 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/80">
              <span className="text-zinc-600 dark:text-zinc-300 block mb-1">Credential Verification ID</span>
              <span className="text-sm font-bold text-amber-500 break-all">{certificate.credentialId}</span>
            </div>
          )}
        </div>

        {/* Description & Competencies */}
        <div className="space-y-2">
          <h4 className="text-xs font-mono-code uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
            Curriculum & Verification Summary
          </h4>
          <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            {certificate.description}
          </p>
        </div>

        {/* Competency Pills */}
        <div>
          <span className="text-[11px] font-mono-code text-zinc-600 dark:text-zinc-300 block mb-2">Key Competencies Tested</span>
          <div className="flex flex-wrap gap-1.5">
            {certificate.keySkills.map((k) => (
              <span
                key={k}
                className="px-2.5 py-1 rounded-md text-xs font-mono-code bg-zinc-200/50 dark:bg-zinc-800/60 text-zinc-800 dark:text-zinc-200 border border-zinc-300/40 dark:border-zinc-700/50"
              >
                {k}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-zinc-200 dark:border-zinc-800">
          {certificate.verifyUrl ? (
            <a
              href={certificate.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold transition-all shadow-md"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Verify Official Issuer Record ↗</span>
            </a>
          ) : (
            <span className="text-xs font-mono-code text-zinc-600 dark:text-zinc-300">
              Verified Original Physical Credential
            </span>
          )}

          <button
            onClick={onClose}
            className="text-xs font-mono-code text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
          >
            Close Viewer
          </button>
        </div>

      </div>
    </div>,
    document.body
  );
};
