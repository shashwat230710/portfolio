import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Command,
  Compass,
  Copy,
  FileText,
  Layers,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import {
  copyTextToClipboard,
  filterPaletteCommands,
  type PaletteCommand,
} from '../utils/portfolio';

interface CommandAction extends PaletteCommand {
  hint?: string;
  external?: boolean;
  href?: string;
  onRun?: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  onJumpToSection: (id: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  onOpenResume,
  onJumpToSection,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const commands: CommandAction[] = useMemo(
    () => [
      {
        id: 'nav-projects',
        label: 'Featured Projects & Interactive Labs',
        group: 'Navigation',
        keywords: 'beacon argos polar a* hex demo portfolio',
        hint: '01',
        onRun: () => {
          onClose();
          onJumpToSection('projects');
        },
      },
      {
        id: 'nav-experience',
        label: 'Experience Timeline',
        group: 'Navigation',
        keywords: 'infotact inamigos intern work dml causal',
        hint: '02',
        onRun: () => {
          onClose();
          onJumpToSection('experience');
        },
      },
      {
        id: 'nav-skills',
        label: 'Interactive Technical Skills Graph',
        group: 'Navigation',
        keywords: 'python langchain pytorch docker flask fastapi sql',
        hint: '03',
        onRun: () => {
          onClose();
          onJumpToSection('skills');
        },
      },
      {
        id: 'nav-education',
        label: 'Education, Hackathon & Certifications',
        group: 'Navigation',
        keywords: 'mumbai university cgpa rift nptel leetcode hackerrank',
        hint: '04',
        onRun: () => {
          onClose();
          onJumpToSection('education');
        },
      },
      {
        id: 'nav-contact',
        label: 'Contact & Direct Email',
        group: 'Navigation',
        keywords: 'email phone hire message',
        hint: '05',
        onRun: () => {
          onClose();
          onJumpToSection('contact');
        },
      },
      {
        id: 'action-resume',
        label: 'Open Resume Preview & PDF Download',
        group: 'Actions',
        keywords: 'cv pdf download resume',
        hint: 'PDF',
        onRun: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'action-copy-email',
        label: `Copy Email (${PERSONAL_INFO.email})`,
        group: 'Actions',
        keywords: 'copy clipboard mail contact',
        hint: copiedNotice ? 'Copied' : 'Copy',
        onRun: async () => {
          const ok = await copyTextToClipboard(PERSONAL_INFO.email);
          if (ok) {
            setCopiedNotice(true);
            window.setTimeout(() => setCopiedNotice(false), 1800);
          }
        },
      },
      {
        id: 'project-beacon-live',
        label: 'Beacon-AI — Open Live Demo',
        group: 'Projects & Labs',
        keywords: 'beacon misinformation flask docker ela forensics',
        external: true,
        href: 'https://beacon-ai-phi.vercel.app/',
      },
      {
        id: 'project-argos-live',
        label: 'ARGOS — Open Live Polar Console',
        group: 'Projects & Labs',
        keywords: 'argos polar hex h3 route planner a* ice',
        external: true,
        href: 'https://argos-polar.vercel.app/',
      },
      {
        id: 'profile-github',
        label: 'GitHub Profile',
        group: 'Profiles',
        keywords: 'code repo shashwat230710',
        external: true,
        href: PERSONAL_INFO.githubUrl,
      },
      {
        id: 'profile-linkedin',
        label: 'LinkedIn Profile',
        group: 'Profiles',
        keywords: 'network career shashwat-shukla23',
        external: true,
        href: PERSONAL_INFO.linkedinUrl,
      },
      {
        id: 'profile-leetcode',
        label: 'LeetCode (500+ DSA Problems)',
        group: 'Profiles',
        keywords: 'dsa algorithms contest clove2307',
        external: true,
        href: PERSONAL_INFO.leetcodeUrl,
      },
      {
        id: 'profile-hackerrank',
        label: 'HackerRank (5-Star Badges)',
        group: 'Profiles',
        keywords: 'c++ python problem solving',
        external: true,
        href: PERSONAL_INFO.hackerrankUrl,
      },
    ],
    [copiedNotice, onClose, onJumpToSection, onOpenResume],
  );

  const filtered = useMemo(() => filterPaletteCommands(commands, query), [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) => (filtered.length === 0 ? 0 : (prev + 1) % filtered.length));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0 ? 0 : (prev - 1 + filtered.length) % filtered.length,
        );
      } else if (event.key === 'Enter' && filtered[activeIndex]) {
        event.preventDefault();
        const item = filtered[activeIndex];
        if (item.onRun) {
          item.onRun();
        } else if (item.href) {
          const anchor = document.createElement('a');
          anchor.href = item.href;
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
          anchor.click();
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  const iconForGroup = (group: CommandAction['group']) => {
    switch (group) {
      case 'Navigation':
        return <Compass className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />;
      case 'Projects & Labs':
        return <Layers className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />;
      case 'Actions':
        return <FileText className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />;
      default:
        return <Sparkles className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[12vh] sm:p-6 sm:pt-[14vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="specular-rim relative z-10 flex max-h-[70vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#121216] shadow-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
              <label htmlFor="command-palette-search" className="sr-only">
                Search portfolio sections, projects, or actions
              </label>
              <input
                ref={inputRef}
                id="command-palette-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, project, skill, or action..."
                className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/25 hover:text-zinc-100 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Results List */}
            <div className="flex-1 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-zinc-400">
                  No matching commands for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <ul role="listbox" aria-label="Available commands" className="space-y-1">
                  {filtered.map((item, idx) => {
                    const isFocused = idx === activeIndex;
                    const commonClass = `flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                      isFocused
                        ? 'bg-blue-500/15 text-white'
                        : 'text-zinc-300 hover:bg-white/[0.04] hover:text-zinc-100'
                    }`;

                    const inner = (
                      <>
                        <span className="flex min-w-0 items-center gap-3">
                          {item.id === 'action-copy-email' ? (
                            copiedNotice ? (
                              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                            ) : (
                              <Copy className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                            )
                          ) : (
                            iconForGroup(item.group)
                          )}
                          <span className="truncate">{item.label}</span>
                        </span>
                        <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-zinc-400">
                          <span>{item.hint ?? item.group}</span>
                          {item.external && (
                            <ArrowUpRight className="h-3 w-3 text-zinc-500" aria-hidden="true" />
                          )}
                        </span>
                      </>
                    );

                    return (
                      <li key={item.id} role="option" aria-selected={isFocused}>
                        {item.external && item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={onClose}
                            className={commonClass}
                          >
                            {inner}
                          </a>
                        ) : (
                          <button
                            type="button"
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => item.onRun?.()}
                            className={commonClass}
                          >
                            {inner}
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Keyboard Shortcut Footer */}
            <div className="flex items-center justify-between border-t border-white/10 bg-[#0E0E12] px-4 py-2.5 font-mono text-[11px] text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <Command className="h-3 w-3 text-zinc-500" aria-hidden="true" />
                <span>Navigate with ↑ ↓ · Enter to run</span>
              </span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
