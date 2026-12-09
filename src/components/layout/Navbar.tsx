import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Globe2,
  LogIn,
  Menu,
  Moon,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { DIMENSIONS_DATA } from '../../data/dimensionsData';
import { useAuth } from '../../services/authContext';
import { SoundMode } from '../../services/soundEngine';
import { useSound } from '../../services/soundStore';
import { useTheme } from '../../services/themeStore';
import { MagneticButton } from '../ui/MagneticButton';

interface NavbarProps {
  onOpenJoin: () => void;
}

interface NavItem {
  label: string;
  to: string;
  previewTitle: string;
  previewDesc: string;
  tag: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: 'Universe',
    to: '/',
    previewTitle: '3D YOUTHVERSE OVERVIEW',
    previewDesc:
      'Orbit the central four-planet 3D universe and zoom into Skillverse, Opportunity Galaxy, Challenge Zone, and Impact World.',
    tag: 'HOME',
  },
  {
    label: 'Skillverse',
    to: '/worlds/skillverse',
    previewTitle: 'WORLD 01 // SKILLVERSE',
    previewDesc:
      'Public speaking, fluency debates, AI & career readiness, and interactive Career Graph constellation.',
    tag: 'WORLD 01',
  },
  {
    label: 'Opportunities',
    to: '/worlds/opportunity-galaxy',
    previewTitle: 'WORLD 02 // OPPORTUNITY GALAXY',
    previewDesc:
      'Scan internships, live industry projects, competitions, campus activations, and UP! Match.',
    tag: 'WORLD 02',
  },
  {
    label: 'Challenges',
    to: '/worlds/challenge-zone',
    previewTitle: 'WORLD 03 // CHALLENGE ZONE',
    previewDesc:
      'Mission-style debates, workshops, collaborative events, and Challenge Arena streaks.',
    tag: 'WORLD 03',
  },
  {
    label: 'Impact',
    to: '/worlds/impact-world',
    previewTitle: 'WORLD 04 // IMPACT WORLD',
    previewDesc:
      'Visual InteractUp journey timeline, completed projects, and shareable Impact Passport.',
    tag: 'WORLD 04',
  },
  {
    label: 'Dashboard',
    to: '/dashboard',
    previewTitle: 'ROLE-ADAPTIVE DASHBOARD',
    previewDesc:
      'Personalized progress for Students alongside College, Company, and Community workspaces.',
    tag: 'WORKSPACE',
  },
];

const SOUND_MODES: { mode: SoundMode; label: string; short: string }[] = [
  { mode: 'funny', label: 'Funny Mode', short: 'Funny' },
  { mode: 'futuristic', label: 'Futuristic Mode', short: 'Futuristic' },
  { mode: 'minimal', label: 'Minimal Mode', short: 'Minimal' },
  { mode: 'silent', label: 'Silent Mode', short: 'Silent' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenJoin }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundMenuOpen, setSoundMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<NavItem>(NAV_ITEMS[0]);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, role } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { soundMode, setSoundMode, playCue } = useSound();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSoundMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setSoundMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleNavClick = (to: string) => {
    playCue('navigate');
    setMenuOpen(false);
    if (to.startsWith('/#')) {
      const hashId = to.slice(2);
      if (location.pathname === '/') {
        const el = document.getElementById(hashId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      navigate('/');
      setTimeout(() => {
        document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    navigate(to);
  };

  const isActive = (to: string) => {
    if (to.startsWith('/#')) {
      return location.pathname === '/' && location.hash === to.slice(1);
    }
    return location.pathname === to;
  };

  const currentSoundShort =
    SOUND_MODES.find((s) => s.mode === soundMode)?.short ?? 'Funny';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-theme bg-white/85 dark:bg-[#050814]/88 backdrop-blur-xl'
            : 'bg-gradient-to-b from-[#f6f7fb]/95 via-[#f6f7fb]/60 to-transparent dark:from-[#050814]/92 dark:via-[#050814]/60 dark:to-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-3 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => playCue('navigate')}
            className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
            aria-label="InteractUp Home"
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#84CC16]/60 bg-slate-900 dark:bg-[#0A1024] transition group-hover:border-[#C8FF00]">
              <Globe2 className="h-5 w-5 text-[#C8FF00] transition-transform duration-500 group-hover:rotate-45" />
              <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#C8FF00]" />
            </div>
            <div className="leading-none">
              <span className="block font-display text-base font-extrabold tracking-tight text-ink sm:text-lg">
                INTERACT<span className="text-lime-accent">UP</span>{' '}
                <span className="font-mono-tech text-[10px] text-[#7C3AED] dark:text-[#9D4EDD]">
                  3.0
                </span>
              </span>
              <span className="block font-mono-tech text-[9px] tracking-[0.16em] text-ink-muted">
                THE YOUTHVERSE
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.to);
              return (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.to)}
                  className={`rounded-full px-3.5 py-1.5 font-grotesk text-xs font-medium tracking-wide transition ${
                    active
                      ? 'bg-[#C8FF00] font-bold text-[#050814]'
                      : 'text-ink-secondary hover:bg-slate-200/70 dark:hover:bg-white/[0.06] hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Controls: Theme Toggle, Sound Personality Switcher, Join CTA, Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Light/Dark Theme Toggle */}
            <button
              type="button"
              onClick={() => {
                playCue('click');
                toggleTheme();
              }}
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-theme surface-card text-ink transition hover:border-[#7C3AED]"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-[#C8FF00]" />
              ) : (
                <Moon className="h-4 w-4 text-[#6D28D9]" />
              )}
            </button>

            {/* Sound Mode Toggle Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  playCue('click');
                  setSoundMenuOpen((o) => !o);
                }}
                aria-expanded={soundMenuOpen}
                aria-label={`Sound personality: ${currentSoundShort}. Change sound mode.`}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full border px-2.5 sm:px-3 font-mono-tech text-[10px] uppercase tracking-wider transition ${
                  soundMode === 'silent'
                    ? 'border-theme surface-card text-ink-muted'
                    : 'border-[#7C3AED]/40 bg-[#7C3AED]/10 text-[#6D28D9] dark:text-purple-200'
                }`}
              >
                {soundMode === 'silent' ? (
                  <VolumeX className="h-3.5 w-3.5" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" />
                )}
                <span className="hidden sm:inline">{currentSoundShort}</span>
              </button>

              <AnimatePresence>
                {soundMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    className="glass-panel absolute right-0 mt-2 w-48 rounded-2xl p-1.5 shadow-xl"
                  >
                    <p className="px-2.5 py-1.5 font-mono-tech text-[9px] uppercase tracking-wider text-ink-muted">
                      Sound Personality
                    </p>
                    {SOUND_MODES.map((s) => (
                      <button
                        key={s.mode}
                        type="button"
                        onClick={() => {
                          setSoundMode(s.mode);
                          setSoundMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-medium transition ${
                          soundMode === s.mode
                            ? 'bg-[#C8FF00] font-bold text-[#050814]'
                            : 'text-ink hover:bg-slate-200/70 dark:hover:bg-white/10'
                        }`}
                      >
                        <span>{s.label}</span>
                        {soundMode === s.mode && (
                          <span className="font-mono-tech text-[9px]">ON</span>
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/auth"
              onClick={() => playCue('navigate')}
              aria-label={isAuthenticated ? 'Account settings' : 'Login or Register'}
              title={isAuthenticated ? `Signed in (${role})` : 'Login / Register'}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-theme surface-card px-2.5 sm:px-3 font-grotesk text-[11px] font-semibold text-ink transition hover:border-[#8657FF]"
            >
              <LogIn className="h-3.5 w-3.5 text-[#8657FF]" />
              <span className="hidden md:inline">{isAuthenticated ? 'Account' : 'Login'}</span>
            </Link>

            <MagneticButton
              onClick={() => {
                playCue('click');
                onOpenJoin();
              }}
              className="hidden items-center gap-1.5 rounded-full bg-[#C8FF45] px-4 py-2 font-grotesk text-xs font-bold uppercase tracking-wider text-[#080B18] shadow-[0_0_20px_rgba(200,255,69,0.28)] transition hover:bg-[#d8ff70] sm:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Join
            </MagneticButton>

            <button
              onClick={() => {
                playCue('click');
                setMenuOpen((prev) => !prev);
              }}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close universe menu' : 'Open universe menu'}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-theme surface-card px-3 font-mono-tech text-[11px] uppercase tracking-wider text-ink transition hover:border-[#7C3AED]"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              <span className="hidden sm:inline">{menuOpen ? 'Close' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 overflow-y-auto surface-page backdrop-blur-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Full-screen Youthverse Navigation"
          >
            <div className="bg-editorial-grid min-h-full px-4 py-6 sm:px-8 lg:px-12">
              <div className="mx-auto max-w-7xl">
                <div className="flex items-center justify-between border-b border-theme pb-5">
                  <div className="flex items-center gap-3">
                    <Globe2 className="h-5 w-5 text-lime-accent" />
                    <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-ink-secondary">
                      INTERACTUP 3.0 // CAREER GRAPH DIRECTORY
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      playCue('click');
                      setMenuOpen(false);
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-theme surface-card px-4 py-2 font-mono-tech text-xs text-ink transition hover:border-[#7C3AED]"
                  >
                    <X className="h-4 w-4" />
                    CLOSE
                  </button>
                </div>

                <div className="mt-8 grid gap-10 lg:grid-cols-12">
                  <div className="space-y-2 lg:col-span-7">
                    <p className="mb-3 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                      Core Ecosystem Journey (DISCOVER → CONNECT → PARTICIPATE → GROW)
                    </p>
                    {NAV_ITEMS.map((item, i) => (
                      <button
                        key={item.label}
                        onMouseEnter={() => setHoveredItem(item)}
                        onFocus={() => setHoveredItem(item)}
                        onClick={() => handleNavClick(item.to)}
                        className="group flex w-full items-center justify-between border-b border-theme py-3 text-left transition hover:border-[#84CC16]"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono-tech text-xs text-ink-muted group-hover:text-lime-accent">
                            0{i + 1}
                          </span>
                          <span className="font-display text-2xl font-bold text-ink transition group-hover:translate-x-2 group-hover:text-lime-accent sm:text-3xl">
                            {item.label}
                          </span>
                        </div>
                        <ArrowUpRight className="h-5 w-5 text-ink-muted transition group-hover:text-lime-accent" />
                      </button>
                    ))}

                    <div className="flex flex-wrap gap-2 pt-4">
                      {[
                        { label: 'Login / Account', to: '/auth' },
                        ...(role === 'admin' ? [{ label: 'Admin Console', to: '/admin' }] : []),
                        { label: 'Career Graph', to: '/career-graph' },
                        { label: 'Skill Gap Finder', to: '/skill-gap' },
                        { label: 'UP! Match', to: '/matchmaker' },
                        { label: 'Challenge Arena', to: '/arena' },
                        { label: 'Impact Passport', to: '/passport' },
                        { label: 'About', to: '/about' },
                        { label: 'Communities', to: '/communities' },
                        { label: 'Campus Network', to: '/campus-network' },
                        { label: 'Live Projects', to: '/live-projects' },
                        { label: 'Events', to: '/events' },
                        { label: 'Partners', to: '/partners' },
                        { label: 'Contact', to: '/contact' },
                      ].map((extra) => (
                        <button
                          key={extra.to}
                          onClick={() => handleNavClick(extra.to)}
                          className="rounded-full border border-theme surface-card px-3.5 py-1.5 font-grotesk text-xs font-medium text-ink-secondary transition hover:border-[#7C3AED] hover:text-ink"
                        >
                          {extra.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6 lg:col-span-5">
                    <motion.div
                      key={hoveredItem.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="glass-panel-lime rounded-3xl p-6"
                    >
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-lime-accent">
                        {hoveredItem.tag}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold text-ink">
                        {hoveredItem.previewTitle}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {hoveredItem.previewDesc}
                      </p>
                      <button
                        onClick={() => handleNavClick(hoveredItem.to)}
                        className="mt-4 inline-flex items-center gap-1.5 font-grotesk text-xs font-bold uppercase tracking-wider text-lime-accent hover:underline"
                      >
                        Open Feature <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </motion.div>

                    <div className="glass-panel rounded-3xl p-6">
                      <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                        Choose Your Dimension
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-2">
                        {DIMENSIONS_DATA.map((dim) => (
                          <button
                            key={dim.slug}
                            onClick={() => handleNavClick(`/dimension/${dim.slug}`)}
                            className="flex items-center justify-between rounded-xl border border-theme surface-input px-3 py-2.5 text-left transition hover:border-[#7C3AED]"
                          >
                            <span className="font-grotesk text-xs font-semibold text-ink">
                              {dim.title}
                            </span>
                            <span className="font-mono-tech text-[10px] text-ink-muted">
                              {dim.index}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        playCue('click');
                        setMenuOpen(false);
                        onOpenJoin();
                      }}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#C8FF00] py-3.5 font-grotesk text-sm font-bold uppercase tracking-wider text-[#050814]"
                    >
                      <Sparkles className="h-4 w-4" />
                      Join InteractUp Ecosystem
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
