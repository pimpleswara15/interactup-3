import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  LogIn,
  Menu,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useAuth } from '../../services/authContext';
import { SoundMode } from '../../services/soundEngine';
import { useSound } from '../../services/soundStore';
import { useTheme } from '../../services/themeStore';

interface NavbarProps {
  onOpenJoin: () => void;
}

const PRIMARY_NAV = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Initiatives', to: '/initiatives' },
  { label: 'Impact & Events', to: '/impact' },
  { label: 'Campus Clubs', to: '/campus-clubs' },
  { label: 'Partnerships', to: '/partnerships' },
  { label: 'Contact', to: '/contact' },
];

const WORLD_LINKS = [
  { label: 'Skillverse', to: '/worlds/skillverse', hint: 'Speaking, theatre, wellness, branding' },
  {
    label: 'Opportunity Galaxy',
    to: '/worlds/opportunity-galaxy',
    hint: 'Internships, live projects, startup launchpad',
  },
  { label: 'Challenge Zone', to: '/worlds/challenge-zone', hint: 'Debates, competitions, streaks' },
  { label: 'Impact World', to: '/worlds/impact-world', hint: 'Verified contribution history' },
];

const TOOL_LINKS = [
  { label: 'Career Graph', to: '/career-graph' },
  { label: 'Skill Gap Finder', to: '/skill-gap' },
  { label: 'UP! Match', to: '/matchmaker' },
  { label: 'Challenge Arena', to: '/arena' },
  { label: 'Impact Passport', to: '/passport' },
  { label: 'Dashboard', to: '/dashboard' },
];

const AUDIENCE_LINKS = [
  { label: 'Student', to: '/dimension/student' },
  { label: 'College', to: '/dimension/college' },
  { label: 'Company', to: '/dimension/company' },
  { label: 'Community', to: '/dimension/community' },
  { label: 'Entrepreneur', to: '/dimension/entrepreneur' },
];

const SOUND_MODES: { mode: SoundMode; label: string }[] = [
  { mode: 'funny', label: 'Funny' },
  { mode: 'futuristic', label: 'Futuristic' },
  { mode: 'minimal', label: 'Minimal' },
  { mode: 'silent', label: 'Silent' },
];

const Wordmark: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <span className="flex items-center gap-2.5">
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="28" height="28" fill="#C66A45" />
      <path
        d="M7.5 20.5 20.5 7.5M12 7.5h8.5V16"
        stroke="#F3F0E8"
        strokeWidth="2.2"
        strokeLinecap="square"
        fill="none"
      />
    </svg>
    <span className="leading-none">
      <span className="block font-display text-[17px] font-extrabold tracking-[-0.03em] text-ink">
        InteractUp
      </span>
      {!compact && (
        <span className="mt-1 block font-mono-tech text-[9px] uppercase tracking-[0.18em] text-ink-muted">
          Youth development · Beyond Campus
        </span>
      )}
    </span>
  </span>
);

export const Navbar: React.FC<NavbarProps> = ({ onOpenJoin }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [platformOpen, setPlatformOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const platformRef = useRef<HTMLDivElement>(null);

  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, role } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { soundMode, setSoundMode, playCue } = useSound();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setPlatformOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setPlatformOpen(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (platformRef.current && !platformRef.current.contains(event.target as Node)) {
        setPlatformOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const isActive = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  const go = (to: string) => {
    playCue('navigate');
    setMenuOpen(false);
    setPlatformOpen(false);
    navigate(to);
  };

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-40 border-b transition-all duration-300"
        style={{
          backgroundColor: scrolled ? 'var(--nav-scrolled-bg)' : 'var(--bg-void)',
          borderColor: scrolled ? 'var(--border-subtle)' : 'transparent',
          backdropFilter: scrolled ? 'blur(14px)' : undefined,
          WebkitBackdropFilter: scrolled ? 'blur(14px)' : undefined,
        }}
      >
        <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <Link
            to="/"
            onClick={() => playCue('navigate')}
            aria-label="InteractUp home"
            className="shrink-0"
          >
            <Wordmark />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-6 xl:flex">
            {PRIMARY_NAV.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => playCue('navigate')}
                  aria-current={active ? 'page' : undefined}
                  className="relative whitespace-nowrap py-2 font-grotesk text-[12.5px] font-semibold tracking-tight transition-colors"
                  style={{ color: active ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-0 h-[2px] transition-all duration-300"
                    style={{
                      width: active ? '100%' : '0%',
                      backgroundColor: 'var(--brand-terracotta)',
                    }}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="relative hidden xl:block" ref={platformRef}>
              <button
                type="button"
                onClick={() => {
                  playCue('click');
                  setPlatformOpen((open) => !open);
                }}
                aria-expanded={platformOpen}
                aria-haspopup="true"
                className="inline-flex items-center gap-1.5 border px-3.5 py-2 font-grotesk text-[12px] font-semibold tracking-tight transition-colors"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                  backgroundColor: platformOpen ? 'var(--bg-navy)' : 'transparent',
                }}
              >
                Platform
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${platformOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {platformOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.18 }}
                    className="eu-card absolute right-0 mt-2 w-[min(540px,calc(100vw-2rem))] p-4 sm:p-6"
                    style={{ boxShadow: '0 30px 60px -40px rgba(20,45,59,0.55)' }}
                  >
                    <p className="eu-eyebrow-muted">Live platform</p>
                    <div className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1 min-[420px]:grid-cols-2">
                      {WORLD_LINKS.map((world) => (
                        <button
                          key={world.to}
                          type="button"
                          onClick={() => go(world.to)}
                          className="group border-b py-2.5 text-left transition-colors last:border-b-0"
                          style={{ borderColor: 'var(--border-subtle)' }}
                        >
                          <span className="flex items-center justify-between gap-2 font-grotesk text-[13px] font-semibold text-ink group-hover:text-[var(--brand-terracotta)]">
                            {world.label}
                            <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                          </span>
                          <span className="mt-0.5 block text-[11px] leading-snug text-ink-muted">
                            {world.hint}
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="mt-5 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                      <p className="eu-eyebrow-muted">Tools</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {TOOL_LINKS.map((tool) => (
                          <button
                            key={tool.to}
                            type="button"
                            onClick={() => go(tool.to)}
                            className="border px-2.5 py-1.5 text-[11px] font-semibold text-ink-secondary transition-colors hover:border-[var(--brand-terracotta)] hover:text-ink"
                            style={{ borderColor: 'var(--border-subtle)' }}
                          >
                            {tool.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                      <p className="eu-eyebrow-muted">Audience pathways</p>
                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                        {AUDIENCE_LINKS.map((audience) => (
                          <button
                            key={audience.to}
                            type="button"
                            onClick={() => go(audience.to)}
                            className="text-[11px] text-ink-secondary underline-offset-4 hover:text-ink hover:underline"
                          >
                            {audience.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                      <span className="eu-eyebrow-muted">Interface sound</span>
                      <div className="flex gap-1">
                        {SOUND_MODES.map((sound) => (
                          <button
                            key={sound.mode}
                            type="button"
                            onClick={() => setSoundMode(sound.mode)}
                            aria-pressed={soundMode === sound.mode}
                            className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider transition-colors"
                            style={{
                              backgroundColor:
                                soundMode === sound.mode ? 'var(--brand-teal)' : 'transparent',
                              color:
                                soundMode === sound.mode ? 'var(--brand-ivory)' : 'var(--text-muted)',
                            }}
                          >
                            {sound.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => {
                playCue('click');
                toggleTheme();
              }}
              aria-label={isDark ? 'Switch to light appearance' : 'Switch to dark appearance'}
              className="hidden h-9 w-9 items-center justify-center border transition-colors hover:border-[var(--brand-terracotta)] xl:inline-flex"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link
              to="/auth"
              onClick={() => playCue('navigate')}
              aria-label={isAuthenticated ? `Account (${role})` : 'Member sign in'}
              className="hidden h-9 items-center gap-1.5 whitespace-nowrap border px-3 font-grotesk text-[12px] font-semibold transition-colors hover:border-[var(--brand-terracotta)] xl:inline-flex"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
            >
              <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
              {isAuthenticated ? 'Account' : 'Sign in'}
            </Link>

            <button
              type="button"
              onClick={() => {
                playCue('click');
                onOpenJoin();
              }}
              className="eu-btn eu-btn-primary eu-btn-sm hidden sm:inline-flex"
            >
              Join InteractUp
            </button>


            <button
              type="button"
              onClick={() => {
                playCue('click');
                setMenuOpen((open) => !open);
              }}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-11 w-11 items-center justify-center border transition-colors xl:h-10 xl:w-10 xl:hidden"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="site-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 overflow-y-auto pt-[68px] xl:hidden"
            style={{ backgroundColor: 'var(--bg-void)' }}
          >
            <div className="mx-auto max-w-[1320px] px-4 pb-[calc(4rem+env(safe-area-inset-bottom))] pt-6 sm:px-6">
              <nav aria-label="Mobile primary">
                <ul>
                  {PRIMARY_NAV.map((item, index) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        onClick={() => playCue('navigate')}
                        className="flex items-baseline justify-between gap-4 border-b py-4"
                        style={{ borderColor: 'var(--border-subtle)' }}
                      >
                        <span className="flex items-baseline gap-3">
                          <span className="eu-index-numeral">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="font-display text-xl font-bold text-ink">
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-8">
                <p className="eu-eyebrow-muted">Platform</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[...WORLD_LINKS.map((w) => ({ label: w.label, to: w.to })), ...TOOL_LINKS].map(
                    (item) => (
                      <button
                        key={item.to}
                        type="button"
                        onClick={() => go(item.to)}
                        className="border px-3 py-2 text-xs font-semibold text-ink-secondary"
                        style={{ borderColor: 'var(--border-subtle)' }}
                      >
                        {item.label}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="eu-btn eu-btn-outline flex-1 py-2.5 text-[11px]"
                >
                  {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                  {isDark ? 'Light mode' : 'Dark mode'}
                </button>
                <button
                  type="button"
                  onClick={() => setSoundMode(soundMode === 'silent' ? 'minimal' : 'silent')}
                  className="eu-btn eu-btn-outline flex-1 py-2.5 text-[11px]"
                >
                  {soundMode === 'silent' ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                  {soundMode === 'silent' ? 'Sound off' : 'Sound on'}
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenJoin();
                }}
                className="eu-btn eu-btn-primary mt-3 w-full"
              >
                Join InteractUp
              </button>

              <Link
                to="/auth"
                onClick={() => setMenuOpen(false)}
                className="mt-4 block text-center text-xs text-ink-muted underline underline-offset-4"
              >
                Member sign in
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
