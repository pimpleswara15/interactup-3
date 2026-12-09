import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bookmark,
  CheckCircle2,
  ExternalLink,
  Filter,
  FlaskConical,
  MapPin,
  Radar,
  RotateCcw,
  Search,
  Users,
  X,
} from 'lucide-react';
import {
  OPPORTUNITIES_DATA,
  OPPORTUNITY_CATEGORIES,
  OpportunityCategory,
  OpportunityItem,
} from '../../data/opportunitiesData';
import { useYouthverse } from '../../services/platformStore';
import { useSound } from '../../services/soundStore';
import { useTheme } from '../../services/themeStore';

export const OpportunityRadarSection: React.FC = () => {
  const { isOpportunitySaved, toggleSaveOpportunity } = useYouthverse();
  const { playCue } = useSound();
  const { isDark } = useTheme();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | OpportunityCategory>('All');
  const [showSamplePreviews, setShowSamplePreviews] = useState(true);
  const [selectedOpportunity, setSelectedOpportunity] = useState<OpportunityItem | null>(null);

  const filteredOpportunities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OPPORTUNITIES_DATA.filter((item) => {
      if (!showSamplePreviews && item.authenticity === 'sample') return false;
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.audience.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory, showSamplePreviews]);

  const resetFilters = () => {
    playCue('click');
    setSearchQuery('');
    setSelectedCategory('All');
    setShowSamplePreviews(true);
  };

  const radarRingStroke = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.12)';

  return (
    <section
      id="radar"
      className="surface-section-alt relative border-t border-theme py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-lime-accent">
              Opportunity Radar // Live Signals
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-5xl">
              YOUR NEXT OPPORTUNITY IS CLOSER THAN YOU THINK.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-ink-muted">
              Swipe cards on mobile or filter on desktop. Save opportunities straight to your UP!
              Match watchlist &amp; Impact Passport.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Interactive Radar Display */}
          <div className="lg:col-span-5">
            <div className="glass-panel relative overflow-hidden rounded-3xl p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-lime-accent">
                  <Radar className="h-4 w-4" />
                  LIVE TELEMETRY SCAN
                </span>
                <span className="font-mono-tech text-[11px] text-ink-muted">
                  {filteredOpportunities.length} SIGNALS
                </span>
              </div>

              <div className="relative mx-auto mt-4 aspect-square w-full max-w-[280px] sm:max-w-[320px]">
                <svg viewBox="0 0 200 200" className="h-full w-full">
                  <defs>
                    <linearGradient id="radar-beam" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#84CC16" stopOpacity="0" />
                      <stop offset="100%" stopColor="#84CC16" stopOpacity="0.28" />
                    </linearGradient>
                  </defs>
                  {[25, 50, 75, 92].map((r) => (
                    <circle
                      key={r}
                      cx="100"
                      cy="100"
                      r={r}
                      fill="none"
                      stroke={radarRingStroke}
                      strokeDasharray={r === 50 ? '2 2' : undefined}
                    />
                  ))}
                  <line x1="8" y1="100" x2="192" y2="100" stroke={radarRingStroke} />
                  <line x1="100" y1="8" x2="100" y2="192" stroke={radarRingStroke} />

                  <g className="origin-center animate-radar-sweep" style={{ transformOrigin: '100px 100px' }}>
                    <path d="M100,100 L192,100 A92,92 0 0,0 165,35 Z" fill="url(#radar-beam)" />
                    <line x1="100" y1="100" x2="192" y2="100" stroke="#84CC16" strokeWidth="1.2" strokeOpacity="0.75" />
                  </g>

                  {filteredOpportunities.map((item) => {
                    const rad = (item.radarAngle * Math.PI) / 180;
                    const dist = item.radarRadius * 86;
                    const cx = 100 + Math.cos(rad) * dist;
                    const cy = 100 + Math.sin(rad) * dist;
                    const isSelected = selectedOpportunity?.id === item.id;
                    const color =
                      item.authenticity === 'verified'
                        ? isDark
                          ? '#C8FF00'
                          : '#65A30D'
                        : '#7C3AED';

                    return (
                      <g
                        key={item.id}
                        onClick={() => {
                          playCue('nodeOpen');
                          setSelectedOpportunity(item);
                        }}
                        className="cursor-pointer"
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspect ${item.title}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            playCue('nodeOpen');
                            setSelectedOpportunity(item);
                          }
                        }}
                      >
                        <circle
                          cx={cx}
                          cy={cy}
                          r={isSelected ? 9 : 6}
                          fill={color}
                          fillOpacity={isSelected ? 0.35 : 0.18}
                        />
                        <circle
                          cx={cx}
                          cy={cy}
                          r={isSelected ? 4 : 3}
                          fill={color}
                          stroke={isDark ? '#050814' : '#FFFFFF'}
                          strokeWidth="1"
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-theme pt-4 text-xs">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5 text-ink-secondary">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#65A30D] dark:bg-[#C8FF00]" />
                    Verified
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-ink-muted">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#7C3AED]" />
                    Sample Preview
                  </span>
                </div>
                <button
                  onClick={() => {
                    playCue('click');
                    setShowSamplePreviews((p) => !p);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-tech text-[10px] uppercase transition ${
                    showSamplePreviews
                      ? 'border-[#7C3AED]/40 bg-[#7C3AED]/15 text-violet-700 dark:text-purple-200'
                      : 'border-[#84CC16]/50 bg-[#C8FF00]/20 text-lime-accent'
                  }`}
                >
                  <Filter className="h-3 w-3" />
                  {showSamplePreviews ? 'Verified + Samples' : 'Verified Only'}
                </button>
              </div>
            </div>
          </div>

          {/* Search, Filters & Cards */}
          <div className="min-w-0 lg:col-span-7">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search hackathons, New Delhi immersion, public speaking..."
                aria-label="Search opportunities"
                className="w-full rounded-2xl border border-theme surface-card py-3.5 pl-11 pr-4 text-sm text-ink placeholder-slate-400 transition focus:border-[#7C3AED] focus:outline-none"
              />
            </div>

            <div
              className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap"
              role="tablist"
              aria-label="Opportunity categories"
            >
              <button
                onClick={() => {
                  playCue('click');
                  setSelectedCategory('All');
                }}
                className={`shrink-0 rounded-full border px-3.5 py-1.5 font-grotesk text-xs font-medium transition ${
                  selectedCategory === 'All'
                    ? 'border-[#84CC16] bg-[#C8FF00] font-bold text-[#050814]'
                    : 'border-theme surface-card text-ink-secondary hover:text-ink'
                }`}
              >
                All Categories
              </button>
              {OPPORTUNITY_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => {
                      playCue('click');
                      setSelectedCategory(category);
                    }}
                    className={`shrink-0 rounded-full border px-3.5 py-1.5 font-grotesk text-xs font-medium transition ${
                      active
                        ? 'border-[#84CC16] bg-[#C8FF00] font-bold text-[#050814]'
                        : 'border-theme surface-card text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="mt-5">
              {filteredOpportunities.length === 0 ? (
                <div className="glass-panel rounded-3xl p-8 text-center">
                  <Radar className="mx-auto h-9 w-9 text-ink-muted" />
                  <h3 className="mt-3 font-display text-xl font-bold text-ink">
                    No matching signals found
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
                    Try resetting filters or inspect official live announcements on interactup.in.
                  </p>
                  <button
                    onClick={resetFilters}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#C8FF00] px-5 py-2.5 font-grotesk text-xs font-bold uppercase tracking-wider text-[#050814]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset Filters
                  </button>
                </div>
              ) : (
                <>
                  <p className="mb-2 font-mono-tech text-[10px] uppercase tracking-wider text-ink-muted sm:hidden">
                    SWIPE CARDS HORIZONTALLY →
                  </p>
                  <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0">
                    {filteredOpportunities.map((item) => {
                      const saved = isOpportunitySaved(item.id);
                      return (
                        <article
                          key={item.id}
                          className={`surface-card flex w-[84vw] max-w-[320px] shrink-0 snap-start flex-col justify-between rounded-2xl border p-5 transition sm:w-auto sm:max-w-none ${
                            item.authenticity === 'verified'
                              ? 'hover:border-[#84CC16]'
                              : 'border-violet-400/35'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-ink-muted">
                                {item.category}
                              </span>
                              <div className="flex items-center gap-1.5">
                                <span
                                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono-tech text-[9px] uppercase ${
                                    item.authenticity === 'verified'
                                      ? 'bg-[#C8FF00]/20 text-lime-accent'
                                      : 'bg-[#7C3AED]/15 text-violet-700 dark:text-purple-200'
                                  }`}
                                >
                                  {item.authenticity === 'verified' ? (
                                    <CheckCircle2 className="h-2.5 w-2.5" />
                                  ) : (
                                    <FlaskConical className="h-2.5 w-2.5" />
                                  )}
                                  {item.authenticity === 'verified' ? 'Verified' : 'Sample UI'}
                                </span>

                                <button
                                  type="button"
                                  onClick={() => {
                                    playCue(saved ? 'click' : 'save');
                                    toggleSaveOpportunity(item.id);
                                  }}
                                  aria-label={saved ? 'Remove bookmark' : 'Bookmark opportunity'}
                                  className={`rounded-full border p-1.5 transition ${
                                    saved
                                      ? 'border-[#84CC16] bg-[#C8FF00] text-[#050814]'
                                      : 'border-theme text-ink-muted hover:text-ink'
                                  }`}
                                >
                                  <Bookmark className={`h-3 w-3 ${saved ? 'fill-current' : ''}`} />
                                </button>
                              </div>
                            </div>

                            <h3 className="mt-3 font-display text-lg font-bold text-ink">
                              {item.title}
                            </h3>
                            <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-ink-secondary">
                              {item.summary}
                            </p>
                          </div>

                          <div className="mt-4 border-t border-theme pt-3">
                            <div className="flex items-center justify-between text-[11px] text-ink-muted">
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="h-3 w-3 text-lime-accent" />
                                {item.location}
                              </span>
                              <button
                                onClick={() => {
                                  playCue('nodeOpen');
                                  setSelectedOpportunity(item);
                                }}
                                className="font-grotesk font-semibold text-lime-accent hover:underline"
                              >
                                Inspect →
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedOpportunity && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="opportunity-detail-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                playCue('click');
                setSelectedOpportunity(null);
              }}
              className="fixed inset-0 bg-slate-900/60 dark:bg-[#02040B]/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              className="glass-panel-lime relative z-10 max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <button
                onClick={() => {
                  playCue('click');
                  setSelectedOpportunity(null);
                }}
                aria-label="Close opportunity detail"
                className="absolute right-5 top-5 rounded-full border border-theme surface-card p-2 text-ink-secondary hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider ${
                  selectedOpportunity.authenticity === 'verified'
                    ? 'bg-[#C8FF00]/20 text-lime-accent'
                    : 'bg-[#7C3AED]/15 text-violet-700 dark:text-purple-200'
                }`}
              >
                {selectedOpportunity.statusLabel}
              </span>

              <h3
                id="opportunity-detail-title"
                className="mt-4 font-display text-2xl font-bold text-ink"
              >
                {selectedOpportunity.title}
              </h3>

              <div className="mt-3 flex flex-wrap gap-2 text-xs text-ink-secondary">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-theme px-3 py-1">
                  <MapPin className="h-3.5 w-3.5 text-lime-accent" />
                  {selectedOpportunity.location}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-theme px-3 py-1">
                  <Users className="h-3.5 w-3.5 text-sky-500" />
                  {selectedOpportunity.mode}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                {selectedOpportunity.summary}
              </p>

              <div className="mt-4 rounded-2xl border border-theme surface-input p-4">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-ink-muted">
                  TARGET PARTICIPANTS
                </p>
                <p className="mt-1 text-xs font-medium text-ink">
                  {selectedOpportunity.audience}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {selectedOpportunity.details.map((d) => (
                    <li key={d} className="text-xs text-ink-secondary">
                      • {d}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={selectedOpportunity.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C8FF00] px-5 py-2.5 font-grotesk text-xs font-bold uppercase tracking-wider text-[#050814]"
                >
                  {selectedOpportunity.officialLabel}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  onClick={() => {
                    const saved = isOpportunitySaved(selectedOpportunity.id);
                    playCue(saved ? 'click' : 'save');
                    toggleSaveOpportunity(selectedOpportunity.id);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-theme surface-card px-4 py-2.5 font-grotesk text-xs font-semibold text-ink hover:border-[#84CC16]"
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${
                      isOpportunitySaved(selectedOpportunity.id) ? 'fill-[#84CC16] text-[#65A30D] dark:text-[#C8FF00]' : ''
                    }`}
                  />
                  {isOpportunitySaved(selectedOpportunity.id) ? 'Saved' : 'Save Opportunity'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
