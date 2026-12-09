import React, { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { JOURNEY_STAGES } from '../../data/journeyData';
import { useSound } from '../../services/soundStore';
import { useTheme } from '../../services/themeStore';

export const FutureInMotionSection: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const { playCue } = useSound();
  const { isDark } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      JOURNEY_STAGES.length - 1,
      Math.max(0, Math.floor(latest * JOURNEY_STAGES.length))
    );
    setActiveIndex(idx);
  });

  const activeStage = JOURNEY_STAGES[activeIndex];
  const displayAccent =
    !isDark && activeStage.accentColor === '#C8FF00' ? '#4D7C0F' : activeStage.accentColor;

  return (
    <section
      id="journey"
      ref={containerRef}
      className="relative border-t border-theme surface-page py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-lime-accent">
            Your Future, In Motion // Growth Arc
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-5xl">
            YOU DON&apos;T JUST JOIN. YOU GROW.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            Scroll through or tap any stage to trace how students evolve from passive spectators into
            confident ecosystem leaders.
          </p>
        </div>

        <div className="no-scrollbar mt-8 flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap">
          {JOURNEY_STAGES.map((stage, idx) => {
            const active = idx === activeIndex;
            const passed = idx < activeIndex;
            return (
              <React.Fragment key={stage.step}>
                <button
                  onClick={() => {
                    playCue('click');
                    setActiveIndex(idx);
                  }}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 font-grotesk text-xs font-bold tracking-wider transition ${
                    active
                      ? 'border-[#84CC16] bg-[#C8FF00] text-[#050814]'
                      : passed
                        ? 'border-[#84CC16]/45 bg-[#C8FF00]/20 text-lime-accent'
                        : 'border-theme surface-card text-ink-secondary hover:text-ink'
                  }`}
                >
                  <span className="font-mono-tech text-[10px] opacity-75">{stage.step}</span>
                  {stage.keyword}
                </button>
                {idx < JOURNEY_STAGES.length - 1 && (
                  <ArrowRight className="hidden h-3.5 w-3.5 text-ink-muted sm:inline" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            {JOURNEY_STAGES.map((stage, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  onClick={() => {
                    playCue('nodeOpen');
                    setActiveIndex(idx);
                  }}
                  className={`w-full rounded-2xl border p-5 text-left transition ${
                    active
                      ? 'glass-panel-lime border-[#84CC16]'
                      : 'surface-card hover:border-[#7C3AED]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono-tech text-xs font-semibold tracking-wider ${
                        active ? 'text-lime-accent' : 'text-ink-muted'
                      }`}
                    >
                      {stage.step} // {stage.keyword}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: active ? displayAccent : '#94A3B8' }}
                    />
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-ink">
                    {stage.headline}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {stage.explanation}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <motion.div
              key={activeStage.step}
              initial={{ opacity: 0.4, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-9"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full blur-[70px]"
                style={{ backgroundColor: `${activeStage.accentColor}28` }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                    {activeStage.metricNote}
                  </span>
                  <Sparkles className="h-4 w-4" style={{ color: displayAccent }} />
                </div>

                <div className="my-8">
                  <span
                    className="block font-display text-4xl font-extrabold tracking-tight sm:text-6xl"
                    style={{ color: displayAccent }}
                  >
                    {activeStage.keyword}
                  </span>
                  <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: displayAccent }}
                      initial={{ width: 0 }}
                      animate={{
                        width: `${((activeIndex + 1) / JOURNEY_STAGES.length) * 100}%`,
                      }}
                      transition={{ duration: 0.35 }}
                    />
                  </div>
                </div>

                <h4 className="font-display text-2xl font-bold text-ink">
                  {activeStage.headline}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {activeStage.explanation}
                </p>

                <div className="mt-6 rounded-2xl border border-theme surface-input p-4">
                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-ink-muted">
                    IN PRACTICE AT INTERACTUP
                  </p>
                  <p className="mt-1.5 text-sm text-ink">{activeStage.realExperience}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
