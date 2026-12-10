import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/profile';
import { BrandMark } from './BrandMark';
import { scrollToTarget } from './SmoothScrollProvider';

type ActiveNav = 'overview' | 'gallery' | 'process' | 'skills' | 'experience' | 'contact';

type NavItem = {
  id: ActiveNav;
  label: string;
  route?: string;
  section?: 'process' | 'skills' | 'experience' | 'contact';
};

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview', route: '/' },
  { id: 'gallery', label: 'Gallery', route: '/gallery' },
  { id: 'process', label: 'Process', section: 'process' },
  { id: 'skills', label: 'Skills', section: 'skills' },
  { id: 'experience', label: 'Experience', section: 'experience' },
  { id: 'contact', label: 'Contact', section: 'contact' }
];

function NavRollItem({
  label,
  active,
  onClick,
  reduce
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  reduce: boolean | null;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className="group inline-flex cursor-pointer items-center gap-2 font-display text-[13px] font-medium uppercase tracking-[0.06em] text-[var(--fg)]"
    >
      {active && (
        <motion.span
          layoutId="nav-active-dot"
          transition={
            reduce
              ? { duration: 0 }
              : { type: 'spring', stiffness: 460, damping: 32 }
          }
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#65AFFF]"
        />
      )}
      <span className="relative inline-block h-[1.3em] overflow-hidden leading-[1.3em]">
        <span className="block transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-full">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-full block text-[#65AFFF] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-full"
        >
          {label}
        </span>
      </span>
    </button>
  );
}

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState<ActiveNav>('overview');

  const location = useLocation();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const activeNavRef = useRef<ActiveNav>('overview');

  const { scrollY, scrollYProgress } = useScroll();
  const progressX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    mass: 0.25
  });

  const isGallery = location.pathname.startsWith('/gallery');

  const setActiveNavSafe = useCallback((next: ActiveNav) => {
    if (activeNavRef.current !== next) {
      activeNavRef.current = next;
      setActiveNav(next);
    }
  }, []);

  // Always-visible frosted glass floating bar on scroll
  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 32);
  });

  // rAF-throttled scroll-spy across Overview / Gallery / Process / Skills / Experience / Contact
  useEffect(() => {
    if (isGallery) {
      setActiveNavSafe('gallery');
      return;
    }

    setActiveNavSafe('overview');

    let rafId = 0;
    const updateFromScroll = () => {
      rafId = 0;
      const processEl = document.getElementById('process');
      const expEl = document.getElementById('experience');
      const skillsEl = document.getElementById('skills');
      const contactEl = document.getElementById('contact');
      if (!expEl || !contactEl) return;

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120;
      const contactRect = contactEl.getBoundingClientRect();
      const skillsRect = skillsEl?.getBoundingClientRect();
      const expRect = expEl.getBoundingClientRect();
      const processRect = processEl?.getBoundingClientRect();

      if (atBottom || contactRect.top <= window.innerHeight * 0.65) {
        setActiveNavSafe('contact');
      } else if (skillsRect && skillsRect.top <= window.innerHeight * 0.48) {
        setActiveNavSafe('skills');
      } else if (expRect.top <= window.innerHeight * 0.42) {
        setActiveNavSafe('experience');
      } else if (processRect && processRect.top <= window.innerHeight * 0.45) {
        setActiveNavSafe('process');
      } else {
        setActiveNavSafe('overview');
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isGallery, location.pathname, setActiveNavSafe]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (item: NavItem) => {
    setMenuOpen(false);

    if (item.route) {
      setActiveNavSafe(item.id);
      if (location.pathname === item.route) {
        scrollToTarget(0);
      } else {
        navigate(item.route);
      }
      return;
    }

    if (item.section) {
      setActiveNavSafe(item.id);
      if (location.pathname === '/') {
        if (item.section === 'contact') {
          scrollToTarget('bottom');
        } else {
          scrollToTarget(`#${item.section}`, {
            offset: item.section === 'process' ? -12 : -84
          });
        }
      } else {
        navigate('/', { state: { scrollTo: item.section } });
      }
    }
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div
          className={`pointer-events-auto relative overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            scrolled
              ? 'mx-auto mt-3 w-[min(94vw,1360px)] rounded-full border border-[var(--nav-glass-border)] bg-[var(--nav-glass)] px-5 shadow-[var(--nav-glass-shadow)] backdrop-blur-xl backdrop-saturate-150 md:px-7'
              : 'editorial-container mt-0 rounded-none border-b border-transparent bg-transparent px-0 shadow-none backdrop-blur-0'
          }`}
        >
          <div
            className={`flex items-center justify-between transition-[height] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              scrolled ? 'h-14 md:h-[60px]' : 'h-16 md:h-20'
            }`}
          >
            {/* Exact MA. Monogram */}
            <Link
              to="/"
              aria-label="Muhammad Abu Huraira — Home"
              onClick={(e) => {
                if (location.pathname === '/') {
                  e.preventDefault();
                  scrollToTarget(0);
                  setActiveNavSafe('overview');
                }
              }}
              className="text-[var(--fg)] transition-opacity duration-200 hover:opacity-80"
            >
              <BrandMark
                size="sm"
                showWordmark
                wordmark={PROFILE.shortName}
                className="[&>span:last-child]:hidden sm:[&>span:last-child]:inline"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => (
                <NavRollItem
                  key={item.id}
                  label={item.label}
                  active={activeNav === item.id}
                  onClick={() => handleNavClick(item)}
                  reduce={reduce}
                />
              ))}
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
            className="absolute inset-x-0 bottom-0 h-[2px] bg-[#65AFFF]"
          />
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#1b1c1e] px-6 pb-10 pt-28 text-[#f5f5f5] transition-all duration-300 md:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item)}
              className="flex cursor-pointer items-center gap-3 text-left font-display text-4xl font-bold uppercase tracking-tight"
            >
              {activeNav === item.id && <span className="h-3 w-3 rounded-full bg-[#65AFFF]" />}
              {item.label}
            </button>
          ))}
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
