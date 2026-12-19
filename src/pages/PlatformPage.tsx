import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { YouthverseStage } from '../components/experiences/YouthverseStage';
import { Reveal } from '../components/editorial/Reveal';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { useSound } from '../services/soundStore';

const TOOLS = [
  { label: 'Career Graph', to: '/career-graph', hint: 'Map skills, gaps and the path between them.' },
  { label: 'Skill Gap Finder', to: '/skill-gap', hint: 'A short diagnostic against the roles you want.' },
  { label: 'UP! Match', to: '/matchmaker', hint: 'Opportunities matched to your direction.' },
  { label: 'Challenge Arena', to: '/arena', hint: 'Missions, streaks and submissions.' },
  { label: 'Impact Passport', to: '/passport', hint: 'A shareable record of verified contribution.' },
  { label: 'Dashboard', to: '/dashboard', hint: 'Your progress across the ecosystem.' },
];

/**
 * The interactive platform lives here so the organisation's story owns the
 * homepage. Everything that already worked — the 3D universe, the four worlds,
 * the career tools — stays reachable in one click from the primary navigation.
 */
export const PlatformPage: React.FC = () => {
  const { playCue } = useSound();
  useDocumentMeta(
    'Platform — InteractUp',
    'The InteractUp platform: four interactive worlds, a career graph, skill gap diagnostics, challenge arena and impact passport.'
  );

  return (
    <main className="pt-[68px]">
      <div className="mx-auto max-w-[1320px] px-4 pt-12 sm:px-6 lg:px-10">
        <Reveal immediate>
          <div className="flex flex-col justify-between gap-4 border-b pb-8 md:flex-row md:items-end" style={{ borderColor: 'var(--border-subtle)' }}>
            <div>
              <p className="eu-eyebrow">The platform</p>
              <h1 className="eu-display mt-3 text-[2rem] leading-tight sm:text-[2.7rem]">
                Practice is better with a map.
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary">
                Four interactive worlds and six working tools. Explore a planet, run a diagnostic, or
                open your impact passport.
              </p>
            </div>
            <Link to="/initiatives" onClick={() => playCue('navigate')} className="eu-underline-link">
              Back to the initiatives
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>

      <div className="mx-auto max-w-[1320px] px-4 pb-14 sm:px-6 lg:px-10">
        <YouthverseStage frameClassName="h-[420px] sm:h-[500px] lg:h-[560px]" />
      </div>

      <section className="pb-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <p className="eu-eyebrow">Tools</p>
          <div className="mt-4 grid gap-px sm:grid-cols-2 lg:grid-cols-3" style={{ backgroundColor: 'var(--border-subtle)' }}>
            {TOOLS.map((tool, index) => (
              <Reveal key={tool.to} delay={index * 0.03} className="h-full">
                <Link
                  to={tool.to}
                  onClick={() => playCue('navigate')}
                  className="group flex h-full flex-col justify-between gap-6 p-6"
                  style={{ backgroundColor: 'var(--bg-void)' }}
                >
                  <span className="eu-index-numeral">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <h2 className="font-display text-lg font-bold text-ink transition-colors group-hover:text-[var(--brand-terracotta)]">
                      {tool.label}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">{tool.hint}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
