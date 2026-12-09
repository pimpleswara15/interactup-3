import React, { useMemo, useState } from 'react';
import { CalendarDays, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { VERIFIED_EVENTS, VerifiedEventRecord } from '../data/ecosystemData';
import { useSound } from '../services/soundStore';

const TYPES: Array<'All' | VerifiedEventRecord['type']> = [
  'All',
  'Hackathon',
  'Competition',
  'Immersion',
  'Networking',
];

export const EventsPage: React.FC = () => {
  const { playCue } = useSound();
  const [selectedType, setSelectedType] = useState<'All' | VerifiedEventRecord['type']>('All');

  const events = useMemo(() => {
    if (selectedType === 'All') return VERIFIED_EVENTS;
    return VERIFIED_EVENTS.filter((e) => e.type === selectedType);
  }, [selectedType]);

  return (
    <main className="min-h-screen pt-24 pb-28 md:pt-28 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-lime-accent">
          Events &amp; Experiences
        </span>
        <h1 className="mt-3 max-w-4xl font-display text-4xl font-extrabold text-ink sm:text-6xl">
          ARENAS BUILT FOR ACTION, NOT PASSIVE ATTENDANCE.
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink-secondary">
          Verified flagship competitions, hackathons, immersion cohorts, and peer networking formats
          hosted by InteractUp.
        </p>

        <div className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap">
          {TYPES.map((type) => (
            <button
              key={type}
              onClick={() => {
                playCue('click');
                setSelectedType(type);
              }}
              className={`shrink-0 rounded-full border px-4 py-1.5 font-grotesk text-xs font-semibold transition ${
                selectedType === type
                  ? 'border-[#84CC16] bg-[#C8FF00] text-[#050814]'
                  : 'border-theme surface-card text-ink-secondary hover:text-ink'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {events.map((evt) => (
            <article
              key={evt.id}
              className="surface-card flex flex-col justify-between rounded-3xl border p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-lime-accent">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {evt.type} · {evt.platform}
                  </span>
                  <span className="rounded-full bg-[#C8FF00]/20 px-2.5 py-0.5 font-mono-tech text-[10px] uppercase text-lime-accent">
                    {evt.status}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold text-ink">{evt.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{evt.summary}</p>
                <ul className="mt-4 space-y-1.5 text-xs text-ink-secondary">
                  {evt.highlights.map((h) => (
                    <li key={h}>• {h}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-theme pt-4">
                <a
                  href={evt.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-grotesk text-xs font-bold uppercase tracking-wider text-lime-accent hover:underline"
                >
                  Check Official Destination <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <section className="surface-card mt-14 rounded-3xl border border-dashed p-7">
          <div className="flex items-center gap-2 text-ink">
            <ImageIcon className="h-5 w-5 text-[#7C3AED] dark:text-[#9D4EDD]" />
            <h2 className="font-display text-xl font-bold text-ink">
              Official Event Gallery Placeholders
            </h2>
          </div>
          <p className="mt-2 max-w-2xl text-sm text-ink-muted">
            Stock photos are never disguised as InteractUp event photography. These frames are
            pre-styled for officially approved photography from New Delhi Immersion, Nexus, and
            Signal cohorts.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              'SLOT 01 // University Immersion — New Delhi Field Challenge',
              'SLOT 02 // InteractUp Nexus — National Hackathon Showcase',
              'SLOT 03 // Public Speaking & Co-Founder Dialogue Sessions',
            ].map((slot) => (
              <div
                key={slot}
                className="flex aspect-video items-center justify-center rounded-2xl border border-theme surface-input p-4 text-center"
              >
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-ink-muted">
                  {slot}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
