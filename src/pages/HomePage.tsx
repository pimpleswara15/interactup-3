import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { HeroUniverseSection } from '../components/experiences/HeroUniverseSection';
import { YOUTHVERSE_WORLDS } from '../data/worldsData';
import { useSound } from '../services/soundStore';

interface HomePageProps {
  onOpenJoin?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenJoin }) => {
  const { playCue } = useSound();

  return (
    <main className="pb-20 md:pb-8">
      {/* Main Experience: Genuine 3D Four-Planet Youthverse */}
      <HeroUniverseSection onOpenJoin={onOpenJoin} />

      {/* Minimal Four Worlds Directory Strip */}
      <section className="border-t border-theme surface-section-alt py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-lime-accent">
                DISCOVER · CONNECT · PARTICIPATE · GROW
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-ink sm:text-3xl">
                FOUR WORLDS OF INTERACTUP
              </h2>
            </div>
            <Link
              to="/dashboard"
              onClick={() => playCue('navigate')}
              className="font-grotesk text-xs font-bold text-lime-accent hover:underline"
            >
              Open Personal Dashboard →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {YOUTHVERSE_WORLDS.map((world) => (
              <Link
                key={world.slug}
                to={world.worldRoute}
                onClick={() => playCue('navigate')}
                className="surface-card group flex flex-col justify-between rounded-3xl border p-5 transition hover:-translate-y-1 hover:border-[#84CC16]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-ink-muted">
                      {world.index}
                    </span>
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: world.primaryColor }}
                    />
                  </div>
                  <h3 className="mt-3 font-display text-xl font-extrabold text-ink group-hover:text-lime-accent transition-colors">
                    {world.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {world.tagline}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1 font-grotesk text-xs font-bold text-lime-accent">
                  Enter World <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
