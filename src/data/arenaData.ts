export type ChallengeCategory =
  | 'All'
  | 'Design & Web'
  | 'Critical Thinking'
  | 'Strategy'
  | 'Immersion'
  | 'Venture Ideation';

export interface ArenaChallenge {
  id: string;
  title: string;
  category: Exclude<ChallengeCategory, 'All'>;
  authenticity: 'verified-format' | 'demo';
  badgeLabel: string;
  teamFormat: 'Solo or Team (1–4)' | 'Solo' | 'Squad (2–5)';
  durationNote: string;
  summary: string;
  brief: string;
  deliverables: string[];
  officialReference?: string;
}

export const ARENA_CATEGORIES: ChallengeCategory[] = [
  'All',
  'Design & Web',
  'Critical Thinking',
  'Strategy',
  'Immersion',
  'Venture Ideation',
];

export const ARENA_CHALLENGES: ArenaChallenge[] = [
  {
    id: 'arena-nexus-format',
    title: 'InteractUp Nexus: Digital Reimagination Arena',
    category: 'Design & Web',
    authenticity: 'verified-format',
    badgeLabel: 'VERIFIED INTERACTUP FORMAT',
    teamFormat: 'Solo or Team (1–4)',
    durationNote: 'Practice Arena · Official editions hosted on Unstop',
    summary:
      'Practice crafting a high-craft web experience, interactive 3D journey, and clean user architecture inspired by the InteractUp Nexus National Hackathon.',
    brief:
      'Design and build an interactive digital experience that solves discoverability and engagement for multidisciplinary youth communities. Focus on visual clarity, responsiveness, and zero fluff.',
    deliverables: [
      'Interactive prototype or deployed web link',
      '1-paragraph architecture & UX rationale',
      'Team member breakdown (if competing as a squad)',
    ],
    officialReference: 'https://unstop.com/',
  },
  {
    id: 'arena-signal-debate',
    title: 'Signal: Rapid Critical Thinking Brief',
    category: 'Critical Thinking',
    authenticity: 'verified-format',
    badgeLabel: 'VERIFIED INTERACTUP FORMAT',
    teamFormat: 'Solo',
    durationNote: 'Practice Prompt · Official rounds via Signal',
    summary:
      'Sharpen impromptu analytical composure inspired by Signal: National Level Critical Thinking Competition.',
    brief:
      'Analyze a real-world tension: "Should university education replace final-year theory exams with mandatory live industry execution sprints?" Argue trade-offs across engineering, law, and management lenses.',
    deliverables: [
      'Structured 3-point thesis & counter-argument summary',
      'Link to a 2-minute pitch video or written memo URL',
    ],
    officialReference: 'https://unstop.com/',
  },
  {
    id: 'arena-demo-delhi-gtm',
    title: 'Delhi Street-to-Digital Market Sprint (Demo Challenge)',
    category: 'Strategy',
    authenticity: 'demo',
    badgeLabel: 'DEMO CHALLENGE — NOT AN OFFICIAL EVENT',
    teamFormat: 'Squad (2–5)',
    durationNote: 'Interactive Prototype Demo',
    summary:
      'Clearly labelled demo challenge simulating the field research and rapid strategy formulation style of a University Immersion sprint.',
    brief:
      'Pick a local neighborhood service or campus venture and design a low-cost 14-day discovery and community distribution playbook without paid ads.',
    deliverables: [
      'Target persona & observation notes URL',
      '14-day distribution plan & success metric',
    ],
  },
  {
    id: 'arena-demo-immersion-crisis',
    title: 'Crisis Room: Cross-Campus Summit Pivot (Demo Challenge)',
    category: 'Immersion',
    authenticity: 'demo',
    badgeLabel: 'DEMO CHALLENGE — NOT AN OFFICIAL EVENT',
    teamFormat: 'Solo or Team (1–4)',
    durationNote: 'Interactive Prototype Demo',
    summary:
      'Clearly labelled demo simulation testing leadership decision-making when an in-person campus summit faces a sudden venue shift 12 hours before launch.',
    brief:
      'Outline your communication sequence to attendees, speakers, and institutional partners, plus your hybrid fallback plan to preserve experience quality.',
    deliverables: [
      'Crisis communication & fallback execution link',
      'Role ownership matrix for your squad',
    ],
  },
  {
    id: 'arena-demo-cofounder-pitch',
    title: 'Zero-to-One Co-Founder Problem Pitch (Demo Challenge)',
    category: 'Venture Ideation',
    authenticity: 'demo',
    badgeLabel: 'DEMO CHALLENGE — NOT AN OFFICIAL EVENT',
    teamFormat: 'Solo or Team (1–4)',
    durationNote: 'Interactive Prototype Demo',
    summary:
      'Clearly labelled demo challenge modeled around peer venture ideation and "Be a Co-Founder" meetups.',
    brief:
      'Define one painful problem experienced by university students outside tier-1 metros, validate why current solutions fail, and outline an MVP you could ship in 10 days.',
    deliverables: [
      'Problem-solution deck or Notion doc URL',
      'MVP scope & first 10 users outreach plan',
    ],
  },
];
