import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.3, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[var(--paper-border)] bg-[var(--paper-bg)]/94 shadow-sm backdrop-blur-lg'
          : 'border-b border-[var(--paper-border)]/45 bg-[var(--paper-bg)]/78 backdrop-blur-md'
      }`}
    >
      {/* Top rose sketch scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[3px] origin-left bg-gradient-to-r from-[var(--accent-rose)] via-[var(--accent-coral)] to-[var(--accent-mustard)]"
      />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Handwritten signature logo */}
        <a
          href="#top"
          onClick={() => setMobileOpen(false)}
          className="group flex items-baseline gap-1 font-hand text-3xl font-bold tracking-tight text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-rose)] sm:text-4xl"
        >
          <span>Babitha</span>
          <span className="text-[var(--accent-rose)] transition-transform group-hover:scale-125">.</span>
        </a>

        {/* Desktop nav links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[var(--accent-rose)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--accent-rose-soft)]"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right desktop controls */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light pink theme' : 'Switch to dark theme'}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--paper-border)] bg-[var(--paper-card)] text-[var(--ink-primary)] transition-all hover:border-[var(--paper-border-strong)] hover:text-[var(--accent-rose)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={RESUME_DATA.resumePdfPath}
            download="Babitha_Palla_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--paper-border-strong)] bg-[var(--paper-card)] px-3.5 py-1.5 text-sm font-semibold text-[var(--ink-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-rose)] hover:text-[var(--accent-rose)]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>

          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-[var(--accent-rose)] px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-110 dark:text-[#1a0f15]"
          >
            Let&apos;s talk
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--paper-border)] bg-[var(--paper-card)] text-[var(--ink-primary)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--paper-border)] bg-[var(--paper-card)] text-[var(--ink-primary)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-[var(--paper-border)] bg-[var(--paper-bg)]/96 backdrop-blur-lg md:hidden"
          >
            <nav aria-label="Mobile navigation" className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-base font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--accent-rose-soft)] hover:text-[var(--accent-rose)]"
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-[var(--paper-border)] pt-3">
                <a
                  href={RESUME_DATA.resumePdfPath}
                  download="Babitha_Palla_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--paper-border-strong)] bg-[var(--paper-card)] px-4 py-2.5 text-sm font-semibold text-[var(--ink-primary)]"
                >
                  <Download className="h-4 w-4" />
                  Resume PDF
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center rounded-full bg-[var(--accent-rose)] px-4 py-2.5 text-sm font-semibold text-white dark:text-[#1a0f15]"
                >
                  Let&apos;s talk
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
