import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/profile';
import { BrandMark } from './BrandMark';

type ActiveNav = 'overview' | 'process' | 'gallery' | 'experience' | 'contact';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeNav, setActiveNav] = useState<ActiveNav>('overview');

  const location = useLocation();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const prevYRef = useRef(0);

  const { scrollY, scrollYProgress } = useScroll();
  const progressX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    mass: 0.25
  });

  const isGallery = location.pathname.startsWith('/gallery');

  // Auto-hide on scroll down, reveal immediately on scroll up
  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = prevYRef.current;
    prevYRef.current = latest;

    if (menuOpen) {
      setHidden(false);
      return;
    }

    if (latest <= 80) {
      setHidden(false);
    } else if (latest - prev > 6) {
      setHidden(true);
    } else if (latest - prev < -4) {
      setHidden(false);
    }
  });

  // Scroll-spy across Overview / Process / Gallery / Experience / Contact
  useEffect(() => {
    if (isGallery) {
      setActiveNav('gallery');
      return;
    }

    setActiveNav('overview');

    const updateFromScroll = () => {
      const processEl = document.getElementById('process');
      const expEl = document.getElementById('experience');
      const contactEl = document.getElementById('contact');
      if (!expEl || !contactEl) return;

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120;
      const contactRect = contactEl.getBoundingClientRect();
      const expRect = expEl.getBoundingClientRect();
      const processRect = processEl?.getBoundingClientRect();

      if (atBottom || contactRect.top <= window.innerHeight * 0.55) {
        setActiveNav('contact');
      } else if (expRect.top <= window.innerHeight * 0.42) {
        setActiveNav('experience');
      } else if (processRect && processRect.top <= window.innerHeight * 0.45) {
        setActiveNav('process');
      } else {
        setActiveNav('overview');
      }
    };

    updateFromScroll();
    window.addEventListener('scroll', updateFromScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateFromScroll);
  }, [isGallery, location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
    setHidden(false);
  }, [location.pathname, location.hash]);

  const goToSection = (hashId: 'process' | 'experience' | 'contact') => {
    setMenuOpen(false);
    setActiveNav(hashId);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
      }, 140);
    } else {
      document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderDot = (key: ActiveNav) =>
    activeNav === key ? (
      <motion.span
        layoutId="nav-active-dot"
        transition={
          reduce
            ? { duration: 0 }
            : { type: 'spring', stiffness: 460, damping: 32 }
        }
        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#65AFFF]"
      />
    ) : null;

  return (
    <>
      <motion.header
        initial={false}
        animate={reduce ? undefined : { y: hidden ? '-105%' : '0%' }}
        transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
        className="fixed inset-x-0 top-0 z-50 border-b border-[var(--border)]/70 bg-[var(--bg)]/95 transition-colors duration-300 will-change-transform"
      >
        <div className="editorial-container flex h-16 items-center justify-between md:h-20">
          {/* Exact MA. Monogram */}
          <Link
            to="/"
            aria-label="Muhammad Abu Huraira — Home"
            onClick={() => setActiveNav('overview')}
            className="text-[var(--fg)] transition-opacity duration-200 hover:opacity-80"
          >
            <BrandMark
              size="sm"
              showWordmark
              wordmark={PROFILE.shortName}
              className="[&>span:last-child]:hidden sm:[&>span:last-child]:inline"
            />
          </Link>

          {/* Desktop Navigation — live scroll-spy dot + non-clipping roll */}
          <nav className="hidden items-center gap-8 md:flex">
            <Link
              to="/"
              onClick={() => setActiveNav('overview')}
              className="group inline-flex items-center gap-2 font-display text-[13px] font-medium uppercase tracking-[0.06em] text-[var(--fg)]"
              aria-current={activeNav === 'overview' ? 'page' : undefined}
            >
              {renderDot('overview')}
              <span className="relative inline-block h-[1.3em] overflow-hidden leading-[1.3em]">
                <span className="block transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-full">
                  Overview
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-full block text-[#65AFFF] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-full"
                >
                  Overview
                </span>
              </span>
            </Link>

            <Link
              to="/gallery"
              onClick={() => setActiveNav('gallery')}
              className="group inline-flex items-center gap-2 font-display text-[13px] font-medium uppercase tracking-[0.06em] text-[var(--fg)]"
              aria-current={activeNav === 'gallery' ? 'page' : undefined}
            >
              {renderDot('gallery')}
              <span className="relative inline-block h-[1.3em] overflow-hidden leading-[1.3em]">
                <span className="block transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-full">
                  Gallery
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-full block text-[#65AFFF] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-full"
                >
                  Gallery
                </span>
              </span>
            </Link>

            <button
              type="button"
              onClick={() => goToSection('process')}
              className="group inline-flex cursor-pointer items-center gap-2 font-display text-[13px] font-medium uppercase tracking-[0.06em] text-[var(--fg)]"
              aria-current={activeNav === 'process' ? 'location' : undefined}
            >
              {renderDot('process')}
              <span className="relative inline-block h-[1.3em] overflow-hidden leading-[1.3em]">
                <span className="block transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-full">
                  Process
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-full block text-[#65AFFF] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-full"
                >
                  Process
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => goToSection('experience')}
              className="group inline-flex cursor-pointer items-center gap-2 font-display text-[13px] font-medium uppercase tracking-[0.06em] text-[var(--fg)]"
              aria-current={activeNav === 'experience' ? 'location' : undefined}
            >
              {renderDot('experience')}
              <span className="relative inline-block h-[1.3em] overflow-hidden leading-[1.3em]">
                <span className="block transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-full">
                  Experience
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-full block text-[#65AFFF] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-full"
                >
                  Experience
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => goToSection('contact')}
              className="group inline-flex cursor-pointer items-center gap-2 font-display text-[13px] font-medium uppercase tracking-[0.06em] text-[var(--fg)]"
              aria-current={activeNav === 'contact' ? 'location' : undefined}
            >
              {renderDot('contact')}
              <span className="relative inline-block h-[1.3em] overflow-hidden leading-[1.3em]">
                <span className="block transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-full">
                  Contact
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-full block text-[#65AFFF] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-full"
                >
                  Contact
                </span>
              </span>
            </button>
          </nav>

          {/* Right Controls: Theme Toggle + Mobile Menu Trigger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              className="hover-fluid inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 font-mono text-[11px] uppercase tracking-wider text-[var(--fg)]"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="h-3.5 w-3.5 text-[#1b1c1e]" />
                  <span>Dark</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5 text-[#65AFFF]" />
                  <span>Light</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] px-3.5 font-display text-xs uppercase tracking-wider text-[var(--fg)] md:hidden"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#65AFFF]" />
              {menuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        {/* GPU Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progressX, transformOrigin: '0% 50%' }}
          className="h-[2px] w-full bg-[#65AFFF]"
        />
      </motion.header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#1b1c1e] px-6 pb-10 pt-28 text-[#f5f5f5] transition-all duration-300 md:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <nav className="flex flex-col gap-4">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 font-display text-4xl font-bold uppercase tracking-tight"
          >
            {activeNav === 'overview' && <span className="h-3 w-3 rounded-full bg-[#65AFFF]" />}
            Overview
          </Link>
          <Link
            to="/gallery"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 font-display text-4xl font-bold uppercase tracking-tight"
          >
            {activeNav === 'gallery' && <span className="h-3 w-3 rounded-full bg-[#65AFFF]" />}
            Gallery
          </Link>
          <button
            type="button"
            onClick={() => goToSection('process')}
            className="flex items-center gap-3 text-left font-display text-4xl font-bold uppercase tracking-tight"
          >
            {activeNav === 'process' && <span className="h-3 w-3 rounded-full bg-[#65AFFF]" />}
            Process
          </button>
          <button
            type="button"
            onClick={() => goToSection('experience')}
            className="flex items-center gap-3 text-left font-display text-4xl font-bold uppercase tracking-tight"
          >
            {activeNav === 'experience' && <span className="h-3 w-3 rounded-full bg-[#65AFFF]" />}
            Experience
          </button>
          <button
            type="button"
            onClick={() => goToSection('contact')}
            className="flex items-center gap-3 text-left font-display text-4xl font-bold uppercase tracking-tight"
          >
            {activeNav === 'contact' && <span className="h-3 w-3 rounded-full bg-[#65AFFF]" />}
            Contact
          </button>
        </nav>

        <div className="flex items-center justify-between border-t border-[#3b3b3b] pt-6">
          <BrandMark size="sm" />
          <a href={`mailto:${PROFILE.email}`} className="font-mono text-sm text-[#65AFFF]">
            {PROFILE.email}
          </a>
        </div>
      </div>
    </>
  );
}
