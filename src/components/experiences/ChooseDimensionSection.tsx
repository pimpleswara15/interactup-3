import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  GraduationCap,
  Rocket,
  Users,
} from 'lucide-react';
import { DIMENSIONS_DATA, DimensionPortal } from '../../data/dimensionsData';
import { useSound } from '../../services/soundStore';

const PORTAL_ICONS: Record<DimensionPortal['slug'], React.ReactNode> = {
  student: <GraduationCap className="h-6 w-6" />,
  college: <Building2 className="h-6 w-6" />,
  company: <Briefcase className="h-6 w-6" />,
  community: <Users className="h-6 w-6" />,
  entrepreneur: <Rocket className="h-6 w-6" />,
};

export const ChooseDimensionSection: React.FC = () => {
  const [activeSlug, setActiveSlug] = useState<string>('student');
  const { playCue } = useSound();

  return (
    <section
      id="dimensions"
      className="relative border-t border-theme surface-page py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-lime-accent">
              Choose Your Dimension // Five Portals
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-5xl">
              FIND YOUR PLACE IN THE ECOSYSTEM.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            Tailored entry points for students, colleges, corporate partners, communities, and
            aspiring founders.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {DIMENSIONS_DATA.map((portal, index) => {
            const isTopRow = index < 2;
            const isHovered = activeSlug === portal.slug;

            return (
              <motion.article
                key={portal.slug}
                onMouseEnter={() => setActiveSlug(portal.slug)}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className={`surface-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 transition ${
                  isTopRow ? 'lg:col-span-3' : 'lg:col-span-2'
                } ${isHovered ? 'border-[#84CC16]' : ''}`}
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-ink-muted">
                      PORTAL {portal.index}
                    </span>
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-2xl border border-theme surface-input transition-transform duration-300 group-hover:scale-110"
                      style={{ color: portal.accentColor === '#C8FF00' ? '#65A30D' : portal.accentColor }}
                    >
                      {PORTAL_ICONS[portal.slug]}
                    </div>
                  </div>

                  <p className="mt-4 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-lime-accent">
                    {portal.badgeText}
                  </p>

                  <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                    {portal.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {portal.shortDescription}
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex items-center justify-between border-t border-theme pt-4">
                  <span className="font-mono-tech text-[11px] text-ink-muted">
                    {portal.keyOfferings.length} PATHWAYS
                  </span>
                  <Link
                    to={`/dimension/${portal.slug}`}
                    onClick={() => playCue('navigate')}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C8FF00] px-4 py-2 font-grotesk text-xs font-bold uppercase tracking-wider text-[#050814] transition hover:bg-[#dcff66]"
                  >
                    ENTER
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
