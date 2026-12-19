import React, { Suspense, lazy, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, MousePointerClick, RotateCcw } from 'lucide-react';
import { YOUTHVERSE_WORLDS, YouthverseWorld } from '../../data/worldsData';
import { useSound } from '../../services/soundStore';

const YouthverseScene3D = lazy(() =>
  import('../universe/YouthverseScene3D').then((m) => ({
    default: m.YouthverseScene3D,
  }))
);

interface YouthverseStageProps {
  className?: string;
  /** Extra classes for the stage frame, used to vary height per placement. */
  frameClassName?: string;
}

/**
 * The interactive 3D Youthverse: a central InteractUp globe with four orbiting
 * worlds. Drag to orbit, hover to read, select to fly in, and open the world.
 *
 * The Three.js scene is lazy-loaded, paused while off screen, and swaps to a
 * labelled 2D world list when WebGL is unavailable.
 */
export const YouthverseStage: React.FC<YouthverseStageProps> = ({
  className = '',
  frameClassName = 'h-[min(380px,65svh)] sm:h-[440px] lg:h-[500px]',
}) => {
  const navigate = useNavigate();
  const { playCue } = useSound();
  const [focusedWorld, setFocusedWorld] = useState<YouthverseWorld | null>(null);

  const handleFocusWorld = (world: YouthverseWorld | null) => {
    playCue(world ? 'nodeOpen' : 'click');
    setFocusedWorld(world);
  };

  const handleEnterWorld = (world: YouthverseWorld) => {
    playCue('navigate');
    navigate(world.worldRoute);
  };

  // Keyboard: 1–4 select a world, Esc returns to the overview.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        event.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (event.key === 'Escape' && focusedWorld) {
        handleFocusWorld(null);
      } else if (['1', '2', '3', '4'].includes(event.key)) {
        handleFocusWorld(YOUTHVERSE_WORLDS[Number(event.key) - 1]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [focusedWorld]);

  return (
    <div className={className}>
      <div
        className="relative overflow-hidden border"
        style={{
          borderColor: 'var(--border-subtle)',
          boxShadow: '0 40px 80px -60px rgba(20, 45, 59, 0.55)',
        }}
      >
        <div className={`eu-stage relative w-full ${frameClassName}`}>
          <Suspense
            fallback={
              <div className="bg-editorial-grid flex h-full w-full flex-col items-center justify-center">
                <span
                  className="h-2 w-2 animate-pulse rounded-full"
                  style={{ backgroundColor: 'var(--brand-terracotta)' }}
                  aria-hidden="true"
                />
                <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                  Loading the Youthverse
                </p>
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

          {/* Stage label */}
          <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2">
            <span
              className="block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: 'var(--brand-terracotta)' }}
              aria-hidden="true"
            />
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-ink-muted">
              Interactive · The Youthverse
            </span>
          </div>

          {/* Reset */}
          {focusedWorld && (
            <button
              type="button"
              onClick={() => handleFocusWorld(null)}
              className="absolute right-3 top-3 z-20 inline-flex items-center gap-1.5 border bg-[var(--bg-navy)] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-ink transition-colors hover:border-[var(--brand-terracotta)]"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Overview
            </button>
          )}

          {/* Focused world panel — inside the frame from sm up */}
          {focusedWorld && (
            <div
              className="absolute inset-x-3 bottom-3 z-20 hidden border p-4 sm:block"
              style={{
                backgroundColor: 'var(--surface-glass-lime)',
                borderColor: 'var(--border-accent)',
                backdropFilter: 'blur(14px)',
              }}
            >
              <div className="flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-ink-muted">
                    {focusedWorld.index} · {focusedWorld.uniqueExperienceTitle}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold leading-tight text-ink">
                    {focusedWorld.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                    {focusedWorld.tagline}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleEnterWorld(focusedWorld)}
                  className="eu-btn eu-btn-primary eu-btn-sm shrink-0"
                >
                  Enter
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile focused panel sits below the frame so it never covers the globe */}
      {focusedWorld && (
        <div
          className="mt-2 border p-4 sm:hidden"
          style={{ borderColor: 'var(--border-accent)', backgroundColor: 'var(--bg-navy)' }}
        >
          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-ink-muted">
            {focusedWorld.index} · {focusedWorld.uniqueExperienceTitle}
          </p>
          <h3 className="mt-1 font-display text-base font-bold text-ink">{focusedWorld.name}</h3>
          <p className="mt-1 text-xs leading-relaxed text-ink-secondary">{focusedWorld.tagline}</p>
          <button
            type="button"
            onClick={() => handleEnterWorld(focusedWorld)}
            className="eu-btn eu-btn-primary eu-btn-sm mt-3 w-full"
          >
            Enter {focusedWorld.name}
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* World selector */}
      <div className="mt-3">
        <div
          className="no-scrollbar flex flex-wrap gap-1.5"
          role="group"
          aria-label="Select a world in the 3D Youthverse"
        >
          {YOUTHVERSE_WORLDS.map((world) => {
            const isFocused = focusedWorld?.slug === world.slug;
            return (
              <button
                key={world.slug}
                type="button"
                aria-pressed={isFocused}
                onClick={() => (isFocused ? handleEnterWorld(world) : handleFocusWorld(world))}
                className="inline-flex min-w-0 items-center gap-2 border px-3 py-2 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors sm:py-1.5 sm:text-[10px]"
                style={{
                  borderColor: isFocused ? 'var(--brand-teal)' : 'var(--border-subtle)',
                  backgroundColor: isFocused ? 'var(--brand-teal)' : 'transparent',
                  color: isFocused ? 'var(--brand-ivory)' : 'var(--text-secondary)',
                }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: world.primaryColor }}
                  aria-hidden="true"
                />
                {world.name}
              </button>
            );
          })}
        </div>

        <p className="mt-2 hidden items-center gap-1.5 text-[10px] uppercase tracking-[0.1em] text-ink-muted sm:flex">
          <MousePointerClick className="h-3 w-3" aria-hidden="true" />
          Drag to orbit · select to enter
        </p>
      </div>
    </div>
  );
};
