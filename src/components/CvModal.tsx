import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      <div className="relative z-10 flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#11081c] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-white/10 px-5 py-3.5">
          <h2
            id="cv-modal-title"
            className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-white"
          >
            {portfolioData.person.name} — CV
          </h2>

          <div className="flex items-center gap-2">
            <a
              href={portfolioData.person.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-slate-300 dark:border-white/15 px-3.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-violet-500 dark:hover:border-violet-400 hover:text-violet-600 dark:hover:text-violet-300 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Open PDF
            </a>

            <a
              href={portfolioData.person.cvUrl}
              download={portfolioData.person.cvFileName}
              className="inline-flex h-9 items-center gap-1.5 rounded-full btn-gradient-glow px-4 text-xs font-semibold text-white transition-all duration-150 whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download CV
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:border-violet-500 dark:hover:border-violet-400 hover:text-violet-600 dark:hover:text-violet-300 transition-colors duration-150 cursor-pointer shrink-0"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 bg-slate-100 dark:bg-[#08020f]">
          <iframe
            src={portfolioData.person.cvUrl}
            title={`${portfolioData.person.name} CV PDF`}
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
