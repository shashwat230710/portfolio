import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Download, FileText, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  EDUCATION,
  EXPERIENCE,
  HACKATHONS,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_GROUPS,
} from '../data';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const prefersReducedMotion = useReducedMotion();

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
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#121216] shadow-2xl"
          >
            {/* Header bar */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-2.5">
                <FileText className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <h2
                  id="resume-modal-title"
                  className="text-sm font-semibold text-zinc-100 sm:text-base"
                >
                  {PERSONAL_INFO.name} — Resume
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.resumePdfUrl}
                  download={PERSONAL_INFO.resumeDownloadName}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-500 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-400 whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
                <a
                  href={PERSONAL_INFO.resumePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white whitespace-nowrap shrink-0"
                >
                  <span>Open PDF</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/25 hover:text-zinc-100 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Clean formatted resume sheet (avoids iframe PDF auto-download in sandboxed/mobile browsers) */}
            <div className="flex-1 space-y-6 overflow-y-auto bg-[#0D0D11] p-6 sm:p-8">
              <div className="border-b border-white/10 pb-5">
                <h3 className="text-2xl font-bold tracking-tight text-zinc-100">
                  {PERSONAL_INFO.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-blue-400">
                  {PERSONAL_INFO.headline}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-zinc-400">
                  <span>{PERSONAL_INFO.email}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PERSONAL_INFO.phone}</span>
                  <span aria-hidden="true">·</span>
                  <span>{PERSONAL_INFO.githubHandle}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {PERSONAL_INFO.bio}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-medium text-blue-400">Experience</h4>
                <div className="mt-3 space-y-4">
                  {EXPERIENCE.map((item) => (
                    <div key={item.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-zinc-100">
                          {item.role} — <span className="text-zinc-300">{item.organization}</span>
                        </p>
                        <span className="font-mono text-xs text-zinc-400 tabular-nums">
                          {item.period} · {item.location}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                        {item.bullets[0]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-5">
                <h4 className="font-mono text-xs font-medium text-blue-400">Projects</h4>
                <div className="mt-3 space-y-4">
                  {PROJECTS.map((project) => (
                    <div key={project.id}>
                      <p className="text-sm font-semibold text-zinc-100">
                        {project.title}{' '}
                        <span className="font-normal text-zinc-400">— {project.subtitle}</span>
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                        {project.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/10 pt-5">
                <h4 className="font-mono text-xs font-medium text-blue-400">Technical Skills</h4>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {SKILL_GROUPS.map((group) => (
                    <div key={group.id} className="text-xs">
                      <span className="font-medium text-zinc-200">{group.domain}: </span>
                      <span className="font-mono text-zinc-400">{group.skills.join(', ')}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 border-t border-white/10 pt-5 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs font-medium text-blue-400">Education</h4>
                  <p className="mt-2 text-sm font-semibold text-zinc-100">{EDUCATION.degree}</p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {EDUCATION.institution} · {EDUCATION.location} · {EDUCATION.graduationYear}
                  </p>
                  <p className="mt-1 font-mono text-xs text-zinc-300 tabular-nums">
                    CGPA: {EDUCATION.cgpa}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-medium text-blue-400">
                    Highlights &amp; Certifications
                  </h4>
                  <ul className="mt-2 space-y-1 text-xs text-zinc-400">
                    {ACHIEVEMENTS.map((item) => (
                      <li key={item.id}>
                        <span className="text-zinc-200">{item.issuerOrPlatform}:</span> {item.title}
                      </li>
                    ))}
                    {HACKATHONS.map((hack) => (
                      <li key={hack.id}>
                        <span className="text-zinc-200">
                          {hack.title} ({hack.year}):
                        </span>{' '}
                        {hack.description}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
