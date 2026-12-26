import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, X } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Babitha Palla Resume Preview"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[86vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[var(--paper-border-strong)] bg-[var(--paper-bg)] shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--paper-border)] px-5 py-3.5">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[var(--ink-primary)]">
                  Babitha Palla — Resume
                </h3>
                <p className="text-xs text-[var(--ink-muted)]">Original 1-page PDF document</p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={RESUME_DATA.resumePdfPath}
                  download="Babitha_Palla_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-rose)] px-3.5 py-1.5 text-xs font-semibold text-white dark:text-[#1a0f15]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download</span>
                </a>
                <a
                  href={RESUME_DATA.resumePdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--paper-border)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] hover:text-[var(--accent-rose)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>New tab</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--paper-border)] text-[var(--ink-primary)] hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-white">
              <iframe
                src={RESUME_DATA.resumePdfPath}
                title="Babitha Palla Resume PDF"
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
