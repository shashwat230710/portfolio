import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Command } from 'lucide-react';
import { NAV_LINKS } from './data';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { EducationHighlightsSection } from './components/EducationHighlightsSection';
import { ContactFooter } from './components/ContactFooter';
import { ResumeModal } from './components/ResumeModal';
import { CommandPalette } from './components/CommandPalette';
import { ResumeMarquee, ScrollProgressBar } from './components/InteractiveSurfaces';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);
  const [showFloatingCmd, setShowFloatingCmd] = useState<boolean>(false);

  const handleJumpToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const handleKeyShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyShortcut);
    return () => window.removeEventListener('keydown', handleKeyShortcut);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 240) {
        setActiveSection('');
      }
      setShowFloatingCmd(window.scrollY > 520);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return () => window.removeEventListener('scroll', handleScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 240) {
          setActiveSection('');
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-22% 0px -52% 0px',
        threshold: [0.08, 0.2, 0.45],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090B] text-zinc-100">
        {/* Global 2px scroll progress bar pinned to the very top of the viewport */}
        <ScrollProgressBar />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-blue-500 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <Header
          activeSection={activeSection}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main id="main-content">
          <Hero onOpenCommandPalette={() => setPaletteOpen(true)} />
          <ResumeMarquee />
          <ProjectsSection />
          <ExperienceSection />
          <SkillsSection />
          <EducationHighlightsSection />
          <ContactFooter />
        </main>

        {/* Desktop-only floating quick-command button after scrolling past hero */}
        <AnimatePresence>
          {showFloatingCmd && (
            <motion.button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open quick command palette"
              initial={{ opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.92 }}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className="specular-rim fixed right-6 bottom-6 z-30 hidden items-center gap-2 rounded-xl border border-white/15 bg-[#121216]/95 px-3.5 py-2 font-mono text-xs text-zinc-300 shadow-lg backdrop-blur-md transition-colors duration-150 hover:border-blue-400/50 hover:text-white md:inline-flex cursor-pointer"
            >
              <Command className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              <span>⌘K</span>
            </motion.button>
          )}
        </AnimatePresence>

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onOpenResume={() => setResumeOpen(true)}
          onJumpToSection={handleJumpToSection}
        />
      </div>
    </MotionConfig>
  );
}
