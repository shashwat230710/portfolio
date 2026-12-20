import { AnimatePresence, motion } from 'framer-motion';
import { Menu } from 'lucide-react';
import { DOCK_LINKS, PERSONAL_INFO } from '../data';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface FloatingDockProps {
  visible: boolean;
  activeSection: string;
  onOpenMenu: () => void;
}

/**
 * Floating bottom glassmorphism navigation dock appearing smoothly after
 * scrolling past the hero. Houses the circular monogram badge, active section
 * links, and the Menu pill triggering the full-screen overlay drawer.
 */
export function FloatingDock({ visible, activeSection, onOpenMenu }: FloatingDockProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.14, ease: EDITORIAL_EASE }}
          className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 will-change-transform"
        >
          <nav
            aria-label="Floating bottom navigation"
            className="flex items-center gap-1.5 rounded-full border border-white/15 bg-[#141418]/98 px-2 py-2 shadow-xl"
          >
            {/* Circular White Monogram Badge */}
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4F4F5] font-mono text-xs font-bold tracking-tight text-[#111114] transition-transform duration-200 hover:scale-105"
            >
              {PERSONAL_INFO.initials}
            </a>

            {/* Primary Dock Section Links */}
            <div className="flex items-center gap-0.5 px-1">
              {DOCK_LINKS.map((link) => {
                const isActive =
                  activeSection === link.id ||
                  (link.id === 'work' &&
                    (activeSection === 'context' || activeSection === 'lab')) ||
                  (link.id === 'about' && activeSection === 'achievements');
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    className={`relative rounded-full px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-[#F4F4F5]'
                        : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="dock-active-pill"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white/12"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Bordered Menu Pill Button */}
            <button
              type="button"
              onClick={onOpenMenu}
              aria-label="Open full-screen navigation drawer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-2 text-xs font-medium text-[#F4F4F5] transition-colors hover:border-white/40 hover:bg-white/12 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Menu</span>
              <Menu className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
