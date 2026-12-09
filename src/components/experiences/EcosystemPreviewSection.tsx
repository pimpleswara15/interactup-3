import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, CalendarDays, Compass, Handshake, Layers3, Mail } from 'lucide-react';
import { useSound } from '../../services/soundStore';

const ECOSYSTEM_DESTINATIONS = [
  {
    title: 'About InteractUp',
    desc: 'Mission, vision, and how a pro bono national NGO bridges academic classrooms and real-world execution.',
    to: '/about',
    icon: <Compass className="h-5 w-5 text-lime-accent" />,
    tag: 'MOVEMENT',
  },
  {
    title: 'Communities & Streams',
    desc: 'Cross-disciplinary rooms uniting Engineering, Management, Law, Medical, Commerce, Arts & Science learners.',
    to: '/communities',
    icon: <Layers3 className="h-5 w-5 text-[#7C3AED] dark:text-[#9D4EDD]" />,
    tag: 'PEER NETWORK',
  },
  {
    title: 'Campus Network & Immersion',
    desc: 'Customizable 2–7 day University Immersion Program in New Delhi, campus engagement, and institutional pathways.',
    to: '/campus-network',
    icon: <Building2 className="h-5 w-5 text-sky-600 dark:text-[#38BDF8]" />,
    tag: 'CAMPUSES',
  },
  {
    title: 'Live Projects',
    desc: 'Hands-on execution squads bridging academic theory with real market challenges and mentor debriefs.',
    to: '/live-projects',
    icon: <Layers3 className="h-5 w-5 text-lime-accent" />,
    tag: 'EXECUTION',
  },
  {
    title: 'Events & Experiences',
    desc: 'InteractUp Nexus National Hackathon, Signal Critical Thinking Competition, and Co-Founder meets.',
    to: '/events',
    icon: <CalendarDays className="h-5 w-5 text-pink-600 dark:text-[#F472B6]" />,
    tag: 'ARENAS',
  },
  {
    title: 'Partner With Us',
    desc: 'Sponsor national challenges, engage multidisciplinary talent, or bring immersion cohorts to your institution.',
    to: '/partners',
    icon: <Handshake className="h-5 w-5 text-lime-accent" />,
    tag: 'COLLABORATION',
  },
];

export const EcosystemPreviewSection: React.FC = () => {
  const { playCue } = useSound();

  return (
    <section className="relative border-t border-theme surface-page py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-lime-accent">
              Explore Further // Full Ecosystem
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              GO DEEPER INTO INTERACTUP.
            </h2>
          </div>
          <Link
            to="/contact"
            onClick={() => playCue('navigate')}
            className="inline-flex items-center gap-2 rounded-full bg-[#C8FF00] px-5 py-2.5 font-grotesk text-xs font-bold uppercase tracking-wider text-[#050814] transition hover:bg-[#dcff66]"
          >
            <Mail className="h-3.5 w-3.5" />
            Contact &amp; Join Desk
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ECOSYSTEM_DESTINATIONS.map((dest) => (
            <Link
              key={dest.to}
              to={dest.to}
              onClick={() => playCue('navigate')}
              className="surface-card group flex flex-col justify-between rounded-2xl border p-6 transition hover:border-[#84CC16]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-theme surface-input">
                    {dest.icon}
                  </div>
                  <span className="font-mono-tech text-[10px] tracking-widest text-ink-muted">
                    {dest.tag}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-ink group-hover:text-lime-accent transition-colors">
                  {dest.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">{dest.desc}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 font-grotesk text-xs font-semibold text-lime-accent">
                Open Page <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
