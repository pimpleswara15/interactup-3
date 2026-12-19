import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Linkedin } from 'lucide-react';
import { OFFICIAL_LINKS } from '../../data/ecosystemData';
import { useSound } from '../../services/soundStore';

const ORGANISATION_LINKS = [
  { label: 'About InteractUp', to: '/about' },
  { label: 'Initiatives', to: '/initiatives' },
  { label: 'Impact & Events', to: '/impact' },
  { label: 'Campus Clubs', to: '/campus-clubs' },
  { label: 'Partnerships', to: '/partnerships' },
  { label: 'Contact', to: '/contact' },
];

const PLATFORM_LINKS = [
  { label: 'Skillverse', to: '/worlds/skillverse' },
  { label: 'Opportunity Galaxy', to: '/worlds/opportunity-galaxy' },
  { label: 'Challenge Zone', to: '/worlds/challenge-zone' },
  { label: 'Impact World', to: '/worlds/impact-world' },
  { label: 'Career Graph', to: '/career-graph' },
  { label: 'Skill Gap Finder', to: '/skill-gap' },
  { label: 'UP! Match', to: '/matchmaker' },
  { label: 'Impact Passport', to: '/passport' },
];

const FACTS = [
  { label: 'Founded', value: '2025' },
  { label: 'Based in', value: 'New Delhi, India' },
  { label: 'Campus chapters', value: '45+' },
  { label: 'For students', value: 'Free to join' },
];

export const Footer: React.FC = () => {
  const { playCue } = useSound();

  return (
    <footer className="eu-band-teal mt-0">
      <div className="mx-auto max-w-[1320px] px-4 pb-10 pt-14 sm:px-6 lg:px-10 lg:pt-20">
        {/* Closing invitation */}
        <div className="grid gap-8 border-b pb-12 lg:grid-cols-12" style={{ borderColor: 'rgba(243,240,232,0.22)' }}>
          <div className="lg:col-span-7">
            <p className="eu-eyebrow">Join the movement</p>
            <h2 className="eu-display mt-4 max-w-xl text-[1.9rem] leading-[1.08] sm:text-[2.6rem]" style={{ color: 'var(--band-teal-fg)' }}>
              Every student deserves a room where their voice is heard.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed" style={{ color: 'rgba(243,240,232,0.72)' }}>
              InteractUp is free for students. Colleges can open a campus chapter. Brands can help
              fund the rooms, competitions and projects that make it real.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end lg:justify-end">
            <Link
              to="/campus-clubs"
              onClick={() => playCue('navigate')}
              className="eu-btn w-full justify-between bg-[#F3F0E8] px-5 py-3 text-[#142D3B] lg:w-auto"
            >
              Bring InteractUp to your campus
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/partnerships"
              onClick={() => playCue('navigate')}
              className="eu-btn w-full justify-between border px-5 py-3 lg:w-auto"
              style={{ borderColor: 'rgba(243,240,232,0.4)', color: '#F3F0E8' }}
            >
              Partner with InteractUp
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Directory */}
        <div className="grid gap-10 pt-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" onClick={() => playCue('navigate')} className="inline-flex items-center gap-2.5">
              <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
                <rect width="28" height="28" fill="#C66A45" />
                <path
                  d="M7.5 20.5 20.5 7.5M12 7.5h8.5V16"
                  stroke="#F3F0E8"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                  fill="none"
                />
              </svg>
              <span>
                <span className="block font-display text-lg font-extrabold tracking-[-0.03em]" style={{ color: '#F3F0E8' }}>
                  InteractUp
                </span>
                <span className="mt-1 block font-mono-tech text-[9px] uppercase tracking-[0.18em]" style={{ color: 'rgba(243,240,232,0.72)' }}>
                  Youth development · Beyond Campus
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed" style={{ color: 'rgba(243,240,232,0.72)' }}>
              A community-led youth-development organisation turning classroom potential into
              real-world capability.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={OFFICIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="InteractUp on LinkedIn"
                className="flex h-9 w-9 items-center justify-center border transition-colors hover:border-[#C66A45]"
                style={{ borderColor: 'rgba(243,240,232,0.3)', color: '#F3F0E8' }}
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={OFFICIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="InteractUp on Instagram"
                className="flex h-9 w-9 items-center justify-center border transition-colors hover:border-[#C66A45]"
                style={{ borderColor: 'rgba(243,240,232,0.3)', color: '#F3F0E8' }}
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={OFFICIAL_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border px-3 text-[11px] font-semibold transition-colors hover:border-[#C66A45]"
                style={{ borderColor: 'rgba(243,240,232,0.3)', color: '#F3F0E8' }}
              >
                interactup.in
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label="Organisation" className="lg:col-span-3">
            <p className="eu-eyebrow" style={{ color: 'rgba(243,240,232,0.55)' }}>
              Organisation
            </p>
            <ul className="mt-4 space-y-2.5">
              {ORGANISATION_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={() => playCue('navigate')}
                    className="text-sm transition-colors hover:text-[#E0A184]"
                    style={{ color: 'rgba(243,240,232,0.78)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Platform" className="lg:col-span-2">
            <p className="eu-eyebrow" style={{ color: 'rgba(243,240,232,0.55)' }}>
              Platform
            </p>
            <ul className="mt-4 space-y-2.5">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={() => playCue('navigate')}
                    className="text-sm transition-colors hover:text-[#E0A184]"
                    style={{ color: 'rgba(243,240,232,0.78)' }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="eu-eyebrow" style={{ color: 'rgba(243,240,232,0.55)' }}>
              At a glance
            </p>
            <dl className="mt-4 space-y-3">
              {FACTS.map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-3 border-b pb-2" style={{ borderColor: 'rgba(243,240,232,0.14)' }}>
                  <dt className="text-[11px] uppercase tracking-[0.12em]" style={{ color: 'rgba(243,240,232,0.55)' }}>
                    {fact.label}
                  </dt>
                  <dd className="text-sm font-semibold" style={{ color: '#F3F0E8' }}>
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
            <Link
              to="/impact"
              onClick={() => playCue('navigate')}
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold"
              style={{ color: '#E0A184' }}
            >
              See verified impact
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Colophon */}
        <div
          className="mt-12 flex flex-col gap-3 border-t pt-6 text-[11px] leading-relaxed sm:flex-row sm:items-start sm:justify-between"
          style={{ borderColor: 'rgba(243,240,232,0.22)', color: 'rgba(243,240,232,0.6)' }}
        >
          <p>© {new Date().getFullYear()} InteractUp. A community-led youth-development organisation, New Delhi.</p>
          <p className="max-w-md sm:text-right">
            Statistics are reproduced as published by InteractUp. Photography slots are marked
            where official images are still pending. No partner, testimonial or achievement is
            displayed without verification.
          </p>
        </div>
      </div>
    </footer>
  );
};
