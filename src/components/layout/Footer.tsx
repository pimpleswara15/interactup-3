import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Globe2 } from 'lucide-react';
import { OFFICIAL_LINKS } from '../../data/ecosystemData';
import { useSound } from '../../services/soundStore';

export const Footer: React.FC = () => {
  const { playCue } = useSound();

  return (
    <footer className="relative border-t border-theme surface-section-alt pb-24 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              onClick={() => playCue('navigate')}
              className="inline-flex items-center gap-3"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#84CC16]/50 bg-slate-900 dark:bg-[#0A1024]">
                <Globe2 className="h-5 w-5 text-[#C8FF00]" />
              </div>
              <div>
                <p className="font-display text-lg font-extrabold text-ink">
                  INTERACT<span className="text-lime-accent">UP</span> 3.0
                </p>
                <p className="font-mono-tech text-[10px] tracking-[0.18em] text-ink-muted">
                  DISCOVER · CONNECT · PARTICIPATE · GROW
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-secondary">
              A personalized national youth career-growth ecosystem connecting Career Graph, UP!
              Match, Skill Gap Finder, Challenge Arena, and Impact Passport.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={OFFICIAL_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-theme surface-card px-3.5 py-1.5 text-xs font-medium text-ink transition hover:border-[#7C3AED]"
              >
                interactup.in <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={OFFICIAL_LINKS.unstop}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-theme surface-card px-3.5 py-1.5 text-xs font-medium text-ink transition hover:border-[#7C3AED]"
              >
                Unstop <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Core Career Platform */}
          <div className="lg:col-span-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-lime-accent">
              Four Worlds &amp; Tools
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              <li>
                <Link to="/worlds/skillverse" onClick={() => playCue('navigate')} className="hover:text-ink">
                  01 · Skillverse
                </Link>
              </li>
              <li>
                <Link to="/worlds/opportunity-galaxy" onClick={() => playCue('navigate')} className="hover:text-ink">
                  02 · Opportunity Galaxy
                </Link>
              </li>
              <li>
                <Link to="/worlds/challenge-zone" onClick={() => playCue('navigate')} className="hover:text-ink">
                  03 · Challenge Zone
                </Link>
              </li>
              <li>
                <Link to="/worlds/impact-world" onClick={() => playCue('navigate')} className="hover:text-ink">
                  04 · Impact World
                </Link>
              </li>
              <li>
                <Link to="/career-graph" onClick={() => playCue('navigate')} className="hover:text-ink">
                  Career Graph &amp; Skill Gap
                </Link>
              </li>
              <li>
                <Link to="/dashboard" onClick={() => playCue('navigate')} className="hover:text-ink">
                  Progress Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Dimensions */}
          <div className="lg:col-span-2">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-ink-muted">
              Dimensions
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              <li>
                <Link to="/dimension/student" className="hover:text-ink">Student</Link>
              </li>
              <li>
                <Link to="/dimension/college" className="hover:text-ink">College</Link>
              </li>
              <li>
                <Link to="/dimension/company" className="hover:text-ink">Company</Link>
              </li>
              <li>
                <Link to="/dimension/community" className="hover:text-ink">Community</Link>
              </li>
              <li>
                <Link to="/dimension/entrepreneur" className="hover:text-ink">Entrepreneur</Link>
              </li>
            </ul>
          </div>

          {/* Organization */}
          <div className="lg:col-span-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-ink-muted">
              Ecosystem
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              <li><Link to="/about" className="hover:text-ink">About InteractUp</Link></li>
              <li><Link to="/communities" className="hover:text-ink">Communities &amp; Streams</Link></li>
              <li><Link to="/campus-network" className="hover:text-ink">Campus Network &amp; Immersion</Link></li>
              <li><Link to="/live-projects" className="hover:text-ink">Live Projects</Link></li>
              <li><Link to="/events" className="hover:text-ink">Events &amp; Experiences</Link></li>
              <li><Link to="/partners" className="hover:text-ink">Partner With Us</Link></li>
              <li><Link to="/contact" className="hover:text-ink">Contact &amp; Join</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-theme pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            INTERACTUP 3.0 — CAREER GRAPH. Verified organizational facts grounded in interactup.in.
          </p>
          <p className="font-mono-tech text-[11px]">
            LOCAL PROTOTYPE PERSISTENCE · DEMO ITEMS CLEARLY LABELLED
          </p>
        </div>
      </div>
    </footer>
  );
};
