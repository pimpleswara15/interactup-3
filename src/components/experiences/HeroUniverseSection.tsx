import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  MousePointerClick,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { YOUTHVERSE_WORLDS, YouthverseWorld } from '../../data/worldsData';
import { useSound } from '../../services/soundStore';
import { MagneticButton } from '../ui/MagneticButton';

const YouthverseScene3D = lazy(() =>
  import('../universe/YouthverseScene3D').then((m) => ({
    default: m.YouthverseScene3D,
  }))
);

interface HeroUniverseSectionProps {
  onOpenJoin?: () => void;
}

export const HeroUniverseSection: React.FC<HeroUniverseSectionProps> = ({ onOpenJoin }) => {
  const navigate = useNavigate();
  const { playCue } = useSound();
  const [focusedWorld, setFocusedWorld] = useState<YouthverseWorld | null>(null);

  const handleFocusWorld = (world: YouthverseWorld | null) => {
    if (world) {
      playCue('nodeOpen');
    } else {
      playCue('click');
    }
    setFocusedWorld(world);
  };

  const handleEnterWorld = (world: YouthverseWorld) => {
    playCue('navigate');
    navigate(world.worldRoute);
  };

  // Keyboard shortcuts: Esc returns to universe overview; 1-4 focus worlds
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.key === 'Escape' && focusedWorld) {
        handleFocusWorld(null);
      } else if (e.key === '1') {
        handleFocusWorld(YOUTHVERSE_WORLDS[0]);
      } else if (e.key === '2') {
        handleFocusWorld(YOUTHVERSE_WORLDS[1]);
      } else if (e.key === '3') {
        handleFocusWorld(YOUTHVERSE_WORLDS[2]);
      } else if (e.key === '4') {
        handleFocusWorld(YOUTHVERSE_WORLDS[3]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section
      id="universe"
      className="relative min-h-[88vh] overflow-hidden pt-20 pb-10 sm:pt-24 sm:pb-12"
    >
      {/* Subtle atmospheric glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 h-[380px] w-[380px] rounded-full bg-[#8657FF]/18 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-[380px] w-[380px] rounded-full bg-[#C8FF45]/14 blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Minimal Centered Hero Intro */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#84CC16]/45 bg-[#C8FF45]/20 px-3.5 py-1"
          >
            <span className="h-2 w-2 rounded-full bg-[#65A30D] dark:bg-[#C8FF45]" />
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-lime-accent">
              INTERACTUP 3.0 — THE YOUTHVERSE
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="mt-4 font-display text-3xl font-extrabold leading-[1.02] tracking-tight text-ink sm:text-5xl md:text-6xl"
          >
            BEYOND THE{' '}
            <span className="bg-gradient-to-r from-[#65A30D] via-[#8657FF] to-[#0284C7] dark:from-[#C8FF45] dark:via-[#E2FF8A] dark:to-[#8657FF] bg-clip-text text-transparent">
              CAMPUS.
            </span>{' '}
            INTO YOUR FUTURE.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base"
          >
            Enter an interactive 3D universe of four InteractUp worlds — drag to orbit, click any
            planet to zoom in, and begin your journey.
          </motion.p>
        </div>

        {/* Central 3D Four-Planet Universe Stage */}
        <div className="relative mt-6">
          <div className="surface-card relative h-[360px] w-full overflow-hidden rounded-[1.75rem] border sm:h-[480px] sm:rounded-[2rem] lg:h-[540px]">
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center">
                  <div className="text-center">
                    <Sparkles className="mx-auto h-7 w-7 animate-pulse text-lime-accent" />
                    <p className="mt-2 font-mono-tech text-xs uppercase tracking-widest text-ink-muted">
                      Launching 3D Youthverse...
                    </p>
                  </div>
                </div>
              }
            >
              <YouthverseScene3D
                worlds={YOUTHVERSE_WORLDS}
                focusedWorld={focusedWorld}
                onFocusWorld={handleFocusWorld}
                onEnterWorld={handleEnterWorld}
              />
            </Suspense>

            {/* Top-left subtle interaction guide */}
            <div className="glass-panel pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono-tech text-[9px] text-ink-secondary sm:left-4 sm:top-4 sm:py-1.5 sm:text-[10px]">
              <MousePointerClick className="h-3 w-3 text-lime-accent" />
              <span className="sm:hidden">DRAG TO ORBIT · TAP PLANET</span>
              <span className="hidden sm:inline">DRAG TO ORBIT · CLICK PLANET TO ZOOM · KEYS 1–4</span>
            </div>

            {/* Top-right Return to Universe button when focused */}
            <AnimatePresence>
              {focusedWorld && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  onClick={() => handleFocusWorld(null)}
                  className="glass-panel-lime absolute right-4 top-4 z-20 inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-grotesk text-xs font-bold text-ink transition hover:border-[#C8FF45]"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-lime-accent" />
                  Return to Universe
                </motion.button>
              )}
            </AnimatePresence>

            {/* Desktop/Tablet Floating Focused Planet Panel inside 3D stage (hidden on <sm to avoid overlapping globe on small phones) */}
            <AnimatePresence>
              {focusedWorld && (
                <motion.div
                  key={focusedWorld.slug}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ duration: 0.25 }}
                  className="glass-panel-lime absolute inset-x-5 bottom-5 z-20 hidden rounded-3xl p-6 sm:block"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="max-w-2xl">
                      <span
                        className="font-mono-tech text-[10px] uppercase tracking-[0.18em]"
                        style={{ color: focusedWorld.primaryColor === '#C8FF45' ? undefined : focusedWorld.primaryColor }}
                      >
                        {focusedWorld.index} · {focusedWorld.uniqueExperienceTitle}
                      </span>
                      <h2 className="mt-1 font-display text-2xl font-extrabold text-ink">
                        {focusedWorld.name}
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                        {focusedWorld.tagline}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleFocusWorld(null)}
                        className="rounded-full border border-theme surface-input px-4 py-2 font-grotesk text-xs font-semibold text-ink-secondary hover:text-ink"
                      >
                        Overview
                      </button>
                      <button
                        type="button"
                        onClick={() => handleEnterWorld(focusedWorld)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#C8FF45] px-5 py-2.5 font-grotesk text-xs font-bold uppercase tracking-wider text-[#080B18] transition hover:bg-[#d8ff70]"
                      >
                        Enter {focusedWorld.name}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Focused Planet Card below 3D stage (prevents overlapping globe at 360px–430px) */}
          <AnimatePresence>
            {focusedWorld && (
              <motion.div
                key={`mobile-${focusedWorld.slug}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="glass-panel-lime mt-3 rounded-2xl p-4 sm:hidden"
              >
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-lime-accent">
                  {focusedWorld.index} · {focusedWorld.uniqueExperienceTitle}
                </span>
                <h2 className="mt-1 font-display text-lg font-extrabold text-ink">
                  {focusedWorld.name}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  {focusedWorld.tagline}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleFocusWorld(null)}
                    className="rounded-full border border-theme surface-input px-3.5 py-2 font-grotesk text-xs font-semibold text-ink-secondary"
                  >
                    Overview
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEnterWorld(focusedWorld)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#C8FF45] px-4 py-2 font-grotesk text-xs font-bold uppercase text-[#080B18]"
                  >
                    Enter {focusedWorld.name}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Four Clearly Discoverable Planet Selector Pills + Primary CTAs */}
          <div className="mt-5 flex flex-col items-center justify-between gap-4 lg:flex-row">
            <div
              className="no-scrollbar flex w-full gap-2 overflow-x-auto pb-1 sm:justify-center lg:w-auto lg:justify-start"
              role="group"
              aria-label="Select a Youthverse planet"
            >
              {YOUTHVERSE_WORLDS.map((world) => {
                const isFocused = focusedWorld?.slug === world.slug;
                return (
                  <button
                    key={world.slug}
                    type="button"
                    onClick={() =>
                      isFocused ? handleEnterWorld(world) : handleFocusWorld(world)
                    }
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 font-grotesk text-xs font-bold transition ${
                      isFocused
                        ? 'border-[#84CC16] bg-[#C8FF45] text-[#080B18]'
                        : 'border-theme surface-card text-ink hover:border-[#8657FF]'
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: world.primaryColor }}
                    />
                    <span>{world.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <Link to="/worlds/opportunity-galaxy" onClick={() => playCue('navigate')}>
                <MagneticButton className="inline-flex items-center gap-2 rounded-full bg-[#C8FF45] px-5 py-2.5 font-grotesk text-xs font-bold uppercase tracking-wider text-[#080B18] transition hover:bg-[#d8ff70]">
                  <Compass className="h-3.5 w-3.5" />
                  Explore Opportunities
                </MagneticButton>
              </Link>
              <button
                type="button"
                onClick={() => {
                  playCue('click');
                  onOpenJoin?.();
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#8657FF]/50 bg-[#8657FF] px-5 py-2.5 font-grotesk text-xs font-bold uppercase tracking-wider text-white transition hover:opacity-90"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Join InteractUp
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
