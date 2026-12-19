import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, FileEdit, ShieldCheck, UserCheck, X } from 'lucide-react';
import {
  HUMAN_WALL_ENTRIES,
  HumanWallCategory,
  HumanWallEntry,
} from '../../data/humanWallData';
import { useSound } from '../../services/soundStore';
import { useTheme } from '../../services/themeStore';

const WALL_CATEGORIES: HumanWallCategory[] = [
  'All',
  'Core Committees',
  'Mentors & Leadership',
  'Editable Member Slots',
];

export const HumanWallSection: React.FC = () => {
  const { playCue } = useSound();
  const { isDark } = useTheme();
  const [activeFilter, setActiveFilter] = useState<HumanWallCategory>('All');
  const [selectedEntry, setSelectedEntry] = useState<HumanWallEntry | null>(null);

  const visibleEntries = useMemo(() => {
    if (activeFilter === 'All') return HUMAN_WALL_ENTRIES;
    return HUMAN_WALL_ENTRIES.filter((entry) => entry.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="human-wall"
      className="surface-section-alt relative border-t border-theme py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-lime-accent">
              The Human Wall // People &amp; Committees
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-5xl">
              THE PEOPLE MAKE THE MOVEMENT.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">
              Verified national committee structures appear alongside clearly labelled editable
              slots awaiting officially approved member portraits and stories.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter Human Wall">
            {WALL_CATEGORIES.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    playCue('click');
                    setActiveFilter(cat);
                  }}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 font-grotesk text-xs font-medium transition ${
                    active
                      ? 'border-[#84CC16] bg-[#C8FF00] font-bold text-[#050814]'
                      : 'border-theme surface-card text-ink-secondary hover:text-ink'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {visibleEntries.map((entry, idx) => {
            const spanClass =
              idx === 0
                ? 'lg:col-span-5'
                : idx === 1
                  ? 'lg:col-span-7'
                  : 'lg:col-span-4';

            const monogramColor =
              !isDark && entry.accentColor === '#C8FF00' ? '#4D7C0F' : entry.accentColor;

            return (
              <motion.article
                key={entry.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                onClick={() => {
                  playCue('nodeOpen');
                  setSelectedEntry(entry);
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open profile for ${entry.displayName}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    playCue('nodeOpen');
                    setSelectedEntry(entry);
                  }
                }}
                className={`surface-card group relative cursor-pointer overflow-hidden rounded-3xl border p-6 transition ${spanClass} ${
                  entry.isPlaceholder
                    ? 'border-dashed hover:border-[#7C3AED]'
                    : 'hover:border-[#84CC16]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-theme surface-input font-display text-xl font-extrabold transition-transform duration-300 group-hover:scale-105"
                    style={{ color: monogramColor }}
                  >
                    {entry.initials}
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider ${
                      entry.isPlaceholder
                        ? 'border border-theme surface-input text-ink-muted'
                        : 'bg-[#C8FF00]/20 text-lime-accent'
                    }`}
                  >
                    {entry.isPlaceholder ? (
                      <FileEdit className="h-3 w-3" />
                    ) : (
                      <ShieldCheck className="h-3 w-3" />
                    )}
                    {entry.tag}
                  </span>
                </div>

                <div className="mt-5">
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-ink-muted">
                    {entry.roleTitle}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-ink group-hover:text-lime-accent transition-colors">
                    {entry.displayName}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {entry.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {entry.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-theme surface-input px-2.5 py-1 text-[11px] text-ink-secondary"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                <p className="mt-5 font-grotesk text-xs font-semibold text-lime-accent">
                  Open Profile Panel →
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedEntry && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="human-wall-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                playCue('click');
                setSelectedEntry(null);
              }}
              className="fixed inset-0 bg-slate-900/60 dark:bg-[#02040B]/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              className="glass-panel-lime relative z-10 max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:p-8 sm:pb-8"
            >
              <button
                onClick={() => {
                  playCue('click');
                  setSelectedEntry(null);
                }}
                aria-label="Close profile panel"
                className="absolute right-5 top-5 rounded-full border border-theme surface-card p-2 text-ink-secondary hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-4">
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-2xl border border-theme surface-input font-display text-2xl font-extrabold"
                  style={{
                    color:
                      !isDark && selectedEntry.accentColor === '#C8FF00'
                        ? '#4D7C0F'
                        : selectedEntry.accentColor,
                  }}
                >
                  {selectedEntry.initials}
                </div>
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-lime-accent">
                    {selectedEntry.tag}
                  </span>
                  <h3
                    id="human-wall-modal-title"
                    className="mt-1 font-display text-2xl font-bold text-ink"
                  >
                    {selectedEntry.displayName}
                  </h3>
                  <p className="text-xs text-ink-muted">{selectedEntry.roleTitle}</p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-ink-secondary">
                {selectedEntry.story}
              </p>

              <div className="mt-5 rounded-2xl border border-theme surface-input p-4">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-ink-muted">
                  KEY FOCUS AREAS
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedEntry.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1 rounded-full border border-theme surface-card px-3 py-1 text-xs text-ink"
                    >
                      {selectedEntry.isPlaceholder ? (
                        <UserCheck className="h-3 w-3 text-ink-muted" />
                      ) : (
                        <CheckCircle2 className="h-3 w-3 text-lime-accent" />
                      )}
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-4 text-xs text-ink-muted">
                {selectedEntry.officialActionNote}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
