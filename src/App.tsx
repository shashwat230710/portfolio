import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NAV_LINKS } from './data';
import { Hero } from './components/Hero';
import { ContextSection } from './components/ContextSection';
import { ProjectsSection } from './components/ProjectsSection';
import { FutureSystemsSection } from './components/FutureSystemsSection';
import { ToolkitSection } from './components/ToolkitSection';
import { StatementMarquee } from './components/StatementMarquee';
import { AchievementsSection } from './components/AchievementsSection';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { FloatingDock } from './components/FloatingDock';
import { OverlayMenuDrawer } from './components/OverlayMenuDrawer';
import { ResumeModal } from './components/ResumeModal';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgressBar } from './components/InteractiveSurfaces';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('work');
  const [showDock, setShowDock] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);

  const showDockRef = useRef<boolean>(false);
  const activeSectionRef = useRef<string>('work');

  const handleOpenMenu = useCallback(() => setMenuOpen(true), []);
  const handleCloseMenu = useCallback(() => setMenuOpen(false), []);
  const handleOpenResume = useCallback(() => setResumeOpen(true), []);
  const handleCloseResume = useCallback(() => setResumeOpen(false), []);

  useEffect(() => {
    let rafId = 0;
    const sectionIds = NAV_LINKS.map((link) => link.id);
    let cachedOffsets: Array<{ id: string; top: number; bottom: number }> = [];
    let lastScrollHeight = 0;

    const measureSections = () => {
      lastScrollHeight = document.documentElement.scrollHeight;
      const scrollY = window.scrollY;
      cachedOffsets = [];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        cachedOffsets.push({
          id,
          top: rect.top + scrollY,
          bottom: rect.bottom + scrollY,
        });
      }
    };

    const syncScrollState = () => {
      rafId = 0;
      const y = window.scrollY;
      const nextShowDock = y > 260;
      if (nextShowDock !== showDockRef.current) {
        showDockRef.current = nextShowDock;
        setShowDock(nextShowDock);
      }

      if (y < 220) {
        if (activeSectionRef.current !== '') {
          activeSectionRef.current = '';
          setActiveSection('');
        }
        return;
      }

      if (document.documentElement.scrollHeight !== lastScrollHeight) {
        measureSections();
      }

      const anchorY = y + window.innerHeight * 0.35;
      let nextActive = activeSectionRef.current;

      for (const sec of cachedOffsets) {
        if (sec.top <= anchorY && sec.bottom > y + window.innerHeight * 0.14) {
          nextActive = sec.id;
        }
      }

      if (nextActive !== activeSectionRef.current) {
        activeSectionRef.current = nextActive;
        setActiveSection(nextActive);
      }
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(syncScrollState);
    };

    const handleResize = () => {
      measureSections();
      handleScroll();
    };

    measureSections();
    syncScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0D0D0F] text-[#F4F4F5]">
        <ScrollProgressBar />
        <CustomCursor />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#F4F4F5] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#111114]"
        >
          Skip to main content
        </a>

        <main id="main-content">
          {/* A. Hero Section (100vh Asymmetric Split Bento) */}
          <Hero
            onOpenMenu={handleOpenMenu}
            onOpenResume={handleOpenResume}
          />

          {/* B. Editorial Context Statement */}
          <ContextSection />

          {/* C. Selected Work — Sticky Stacking Project Deck (01 — 03) */}
          <ProjectsSection />

          {/* D. Future Systems / Concepts ("Next in the lab.") */}
          <FutureSystemsSection />

          {/* E. The Toolkit (3x2 Frameless Hairline Grid) */}
          <ToolkitSection />

          {/* F. Statement Marquee Band ("BUILD. QUESTION. REPEAT.") */}
          <StatementMarquee />

          {/* G. Achievements & Editorial Visual ("Beyond the classroom.") */}
          <AchievementsSection />

          {/* H. About Section ("05 / THE PERSON BEHIND THE WORK") */}
          <AboutSection />

          {/* I. Oversized Statement Footer ("LET'S TALK.") */}
          <ContactFooter onOpenResume={handleOpenResume} />
        </main>

        <FloatingDock
          visible={showDock && !menuOpen}
          activeSection={activeSection}
          onOpenMenu={handleOpenMenu}
        />

        <OverlayMenuDrawer
          open={menuOpen}
          activeSection={activeSection}
          onClose={handleCloseMenu}
          onOpenResume={handleOpenResume}
        />

        <ResumeModal open={resumeOpen} onClose={handleCloseResume} />
      </div>
    </MotionConfig>
  );
}
