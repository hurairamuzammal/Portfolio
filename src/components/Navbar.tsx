import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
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
  { id: 'experience', label: 'Experience', section: 'experience' }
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

  // Zero-reflow IntersectionObserver scroll-spy across Overview / Process / Skills / Experience / Contact
  useEffect(() => {
    if (isGallery) {
      setActiveNavSafe('gallery');
      return;
    }

    setActiveNavSafe('overview');

    const sectionIds: Array<'process' | 'skills' | 'experience' | 'contact'> = [
      'process',
      'skills',
      'experience',
      'contact'
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target.id);
          } else {
            visible.delete(entry.target.id);
          }
        }
        // Pick the deepest visible section in page order, or fallback to overview
        if (visible.has('contact')) {
          setActiveNavSafe('contact');
        } else if (visible.has('skills')) {
          setActiveNavSafe('skills');
        } else if (visible.has('experience')) {
          setActiveNavSafe('experience');
        } else if (visible.has('process')) {
          setActiveNavSafe('process');
        } else if (window.scrollY < window.innerHeight * 0.6) {
          setActiveNavSafe('overview');
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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
          className={`pointer-events-auto relative overflow-hidden transition-[background-color,border-color,box-shadow,margin,padding,border-radius,max-width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            scrolled
              ? 'mx-auto mt-3.5 w-[min(92vw,840px)] rounded-full border border-[var(--nav-glass-border)] bg-[var(--bg-elevated)]/95 px-6 shadow-[var(--nav-glass-shadow)] md:px-7'
              : 'editorial-container mt-0 rounded-none border-b border-transparent bg-transparent px-0 shadow-none'
          }`}
        >
          <div
            className={`flex items-center justify-between transition-[height] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              scrolled ? 'h-[62px] md:h-[68px]' : 'h-16 md:h-20'
            }`}
          >
            {/* Animated CS1 MAH Logo + Name Entrance */}
            <div className="overflow-hidden py-1">
              <motion.div
                initial={reduce ? false : { y: '115%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.65, delay: 1.02, ease: [0.23, 1, 0.32, 1] }}
                className="will-change-transform"
              >
                <Link
                  to="/"
                  aria-label="Muhammad Abu Huraira - Home"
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
              </motion.div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
              {NAV_ITEMS.map((item, idx) => (
                <div key={item.id} className="overflow-hidden py-1">
                  <motion.div
                    initial={reduce ? false : { y: '115%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 1.08 + idx * 0.04,
                      ease: [0.23, 1, 0.32, 1]
                    }}
                    className="will-change-transform"
                  >
                    <NavRollItem
                      label={item.label}
                      active={activeNav === item.id}
                      onClick={() => handleNavClick(item)}
                      reduce={reduce}
                    />
                  </motion.div>
                </div>
              ))}
            </nav>

            {/* Right Controls: Theme Toggle + Mobile Menu Trigger */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.24, ease: [0.23, 1, 0.32, 1] }}
              className="flex items-center gap-3 will-change-transform"
            >
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                className="hover-fluid inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)]"
              >
                {theme === 'light' ? (
                  <Moon className="h-4 w-4 text-[#1b1c1e]" />
                ) : (
                  <Sun className="h-4 w-4 text-[#7CC4FA]" />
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
            </motion.div>
          </div>

          {/* GPU Scroll Progress Hairline */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: scrollYProgress, transformOrigin: '0% 50%' }}
            className="absolute inset-x-0 bottom-0 h-[2px] bg-[#7CC4FA]"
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
