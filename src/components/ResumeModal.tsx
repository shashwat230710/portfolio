import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/86 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[86vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#26262B] bg-[#16161A] shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#26262B] px-5 py-4">
              <div>
                <h2 id="resume-modal-title" className="text-base font-bold text-[#F4F4F5]">
                  {PERSONAL_INFO.name} — Résumé
                </h2>
                <p className="font-mono text-[11px] text-[#A1A1AA]">
                  {PERSONAL_INFO.headline}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.resumePdfUrl}
                  download={PERSONAL_INFO.resumeDownloadName}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F4F5] px-4 py-2 text-xs font-semibold text-[#111114] transition-colors hover:bg-white whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
                <a
                  href={PERSONAL_INFO.resumePdfUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#26262B] bg-[#0F0F12] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white whitespace-nowrap shrink-0"
                >
                  <span>Open Tab</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#26262B] bg-[#0F0F12] text-[#A1A1AA] transition-colors hover:border-white/30 hover:text-[#F4F4F5] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-[#0F0F12]">
              <iframe
                src={`${PERSONAL_INFO.resumePdfUrl}#view=FitH`}
                title={`${PERSONAL_INFO.name} Resume PDF`}
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
