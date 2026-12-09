export type WorldSlug =
  | 'skillverse'
  | 'opportunity-galaxy'
  | 'challenge-zone'
  | 'impact-world';

export interface YouthverseWorld {
  slug: WorldSlug;
  index: string;
  name: string;
  subtitle: string;
  tagline: string;
  summary: string;
  highlights: string[];
  uniqueExperienceTitle: string;
  uniqueExperienceDesc: string;
  primaryColor: string;
  secondaryColor: string;
  ringColor: string;
  orbitRadius: number;
  orbitSpeed: number;
  initialAngle: number;
  orbitTilt: number;
  planetRadius: number;
  worldRoute: string;
  legacyIntegratedRoute: string;
  legacyIntegratedLabel: string;
}

export const YOUTHVERSE_WORLDS: YouthverseWorld[] = [
  {
    slug: 'skillverse',
    index: 'WORLD 01',
    name: 'SKILLVERSE',
    subtitle: 'Speaking · Theatre · Mind Nutrients · LinkedIn & AI',
    tagline: 'Public speaking, fluency debates, Theatre Group, Mind Nutrients & personal branding.',
    summary:
      'A living arena for public speaking, fluency sessions & debates, Theatre Group expression, Mind Nutrients wellness, AI & career readiness, and LinkedIn portfolio building.',
    highlights: [
      'Public speaking, fluency sessions & debates',
      'Theatre Group & Mind Nutrients wellness circles',
      'Personal branding & LinkedIn portfolio building',
      'AI & career readiness via Skill Constellation',
    ],
    uniqueExperienceTitle: 'Interactive Skill Constellation',
    uniqueExperienceDesc:
      'Explore connected skills on an interactive constellation — spot strengths you own and capabilities to develop next.',
    primaryColor: '#C8FF45',
    secondaryColor: '#65A30D',
    ringColor: '#E2FF8A',
    orbitRadius: 3.35,
    orbitSpeed: 0.13,
    initialAngle: 0.55,
    orbitTilt: 0.14,
    planetRadius: 0.44,
    worldRoute: '/worlds/skillverse',
    legacyIntegratedRoute: '/career-graph',
    legacyIntegratedLabel: 'Full Career Graph',
  },
  {
    slug: 'opportunity-galaxy',
    index: 'WORLD 02',
    name: 'OPPORTUNITY GALAXY',
    subtitle: 'Internships · Audits · Live Projects · Startup Launchpad',
    tagline: 'Internships, audits, market research, live projects, campus & startup launchpad.',
    summary:
      'Discover internships, freelancing, live industry projects, mystery/stock/fixed asset audits, market research, campus activations, corporate collaborations, and co-founder matching.',
    highlights: [
      'Internships, freelancing & live industry projects',
      'Mystery, stock & fixed asset audits + market research',
      'Campus Connect activations & corporate collaborations',
      'Startup Launchpad & Find Your Circle matching',
    ],
    uniqueExperienceTitle: 'Interactive Opportunity Scanner',
    uniqueExperienceDesc:
      'Search, filter by category, track Saved/Applied/Completed status, inspect deadlines, and distinguish verified vs. demo listings.',
    primaryColor: '#38BDF8',
    secondaryColor: '#0284C7',
    ringColor: '#BAE6FD',
    orbitRadius: 4.35,
    orbitSpeed: 0.095,
    initialAngle: 2.2,
    orbitTilt: -0.12,
    planetRadius: 0.48,
    worldRoute: '/worlds/opportunity-galaxy',
    legacyIntegratedRoute: '/matchmaker',
    legacyIntegratedLabel: 'UP! Match Hub',
  },
  {
    slug: 'challenge-zone',
    index: 'WORLD 03',
    name: 'CHALLENGE ZONE',
    subtitle: 'Debates · Workshops · Global Connect · Leadership',
    tagline: 'Debates, workshops, competitions, streaks, Global Connect & leadership committees.',
    summary:
      'Participate in debates, experiential workshops, competitions, community activities, collaborative challenges, Global Connect meets, and leadership committees.',
    highlights: [
      'Debates, workshops & national competitions',
      'Join/register, submit solutions & track streaks',
      'Global Connect meets & Wellness community events',
      'Leadership committee & volunteering tracks',
    ],
    uniqueExperienceTitle: 'Mission-Style Challenge Zone',
    uniqueExperienceDesc:
      'Join missions, track participation progress & streaks, submit solutions, and trigger completion celebrations.',
    primaryColor: '#8657FF',
    secondaryColor: '#5B21B6',
    ringColor: '#C4B5FD',
    orbitRadius: 5.35,
    orbitSpeed: 0.075,
    initialAngle: 3.85,
    orbitTilt: 0.16,
    planetRadius: 0.46,
    worldRoute: '/worlds/challenge-zone',
    legacyIntegratedRoute: '/arena',
    legacyIntegratedLabel: 'Challenge Arena',
  },
  {
    slug: 'impact-world',
    index: 'WORLD 04',
    name: 'IMPACT WORLD',
    subtitle: 'Certificates · Projects · Leadership · Timeline',
    tagline: 'Verified contribution history, projects, certificate status & shareable profile.',
    summary:
      'Showcase verified contribution history, certificate statuses, completed projects, leadership contributions, community participation, and personal growth.',
    highlights: [
      'Visual activity timeline & personal growth',
      'Verifiable certificate status (never fabricated)',
      'Completed projects & leadership contributions',
      'Shareable Impact Passport profile',
    ],
    uniqueExperienceTitle: 'Visual Activity Timeline',
    uniqueExperienceDesc:
      'Trace your chronological journey across InteractUp and share an authentic, verified-status Impact Profile.',
    primaryColor: '#F472B6',
    secondaryColor: '#DB2777',
    ringColor: '#FBCFE8',
    orbitRadius: 6.35,
    orbitSpeed: 0.06,
    initialAngle: 5.3,
    orbitTilt: -0.15,
    planetRadius: 0.43,
    worldRoute: '/worlds/impact-world',
    legacyIntegratedRoute: '/passport',
    legacyIntegratedLabel: 'Impact Passport',
  },
];
