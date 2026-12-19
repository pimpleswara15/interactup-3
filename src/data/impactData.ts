/**
 * IMPACT, EVENTS & CREDIBILITY — verified record
 *
 * Sourcing policy for this file:
 *  - Figures are reproduced exactly as InteractUp publishes them, with the
 *    source attached to each one. Nothing is estimated, rounded up or modelled.
 *  - Events are listed only where a public InteractUp channel (official site,
 *    official Instagram, LinkedIn, or an official Unstop listing) documents it.
 *  - Two formats mentioned in the brief — a "Shark Tank – Product Innovation
 *    Challenge" and "Leadership Talks Season 2" — could not be verified against
 *    any InteractUp-owned channel at the time of writing, so they are
 *    deliberately absent rather than published as fact.
 *  - Testimonials and named leadership profiles are withheld until written
 *    consent exists; the UI states this openly instead of inventing quotes.
 */

export interface ImpactStat {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  source: string;
}

/** Published by InteractUp on interactup.in and its LinkedIn company profile. */
export const IMPACT_STATS: ImpactStat[] = [
  {
    value: 4500,
    suffix: '+',
    label: 'Community members across India',
    source: 'InteractUp LinkedIn company profile',
  },
  {
    value: 45,
    suffix: '+',
    label: 'Campus chapters',
    source: 'interactup.in',
  },
  {
    value: 13,
    suffix: '',
    label: 'Flagship initiatives in the directory',
    source: 'interactup.in initiative directory',
  },
  {
    value: 400,
    suffix: '+',
    label: 'Business casing outlines solved by members',
    source: 'InteractUp community milestone, interactup.in',
  },
];

export const ORGANISATION_FACTS = [
  { label: 'Founded', value: '2025' },
  { label: 'Headquarters', value: 'New Delhi, India' },
  { label: 'Type', value: 'Community-led national NGO' },
  { label: 'Participation', value: 'Free for students' },
];

export type MomentCategory =
  | 'International'
  | 'Competition'
  | 'Immersion'
  | 'Live project'
  | 'Community';

export interface VerifiedMoment {
  id: string;
  title: string;
  category: MomentCategory;
  format: string;
  summary: string;
  highlights: string[];
  sourceLabel: string;
  sourceUrl: string;
  /** Shown as a quiet qualifier under the card when relevant. */
  note?: string;
}

export const VERIFIED_MOMENTS: VerifiedMoment[] = [
  {
    id: 'intl-youth-summit',
    title: 'InteractUp International Youth Summit',
    category: 'International',
    format: 'International summit',
    summary:
      'Young people from different countries exchange perspectives, discuss global challenges, develop proposals and explore leadership, entrepreneurship and international collaboration.',
    highlights: [
      'Delegates from multiple countries in one programme',
      'Selection through the International Youth Summit Position Challenge',
    ],
    sourceLabel: 'Official Unstop listing',
    sourceUrl:
      'https://unstop.com/competitions/international-youth-summit-position-challenge-dec-2026-edition-interactup-1825463/amp',
    note: 'The published December 2026 edition was announced for 20 December 2026.',
  },
  {
    id: 'brics-diplomatic-championship',
    title: 'BRICS Diplomatic Championship 2026',
    category: 'International',
    format: 'Delegation debate',
    summary:
      'Held as part of the InteractUp International Youth Summit: student delegations represented seven countries, presented national positions, debated global issues and defended their stances.',
    highlights: [
      'Student delegations representing seven countries',
      'Position papers, cross-delegation debate and defence of stance',
      'International delegates and judges on the panel',
    ],
    sourceLabel: 'InteractUp official Instagram',
    sourceUrl: 'https://www.instagram.com/interactup',
  },
  {
    id: 'the-great-debate',
    title: 'The Great Debate',
    category: 'Competition',
    format: 'National debate competition',
    summary:
      'A national-level debate competition where students and young professionals argue questions on India’s democracy, federalism and political representation.',
    highlights: [
      'Defending assigned viewpoints against opposing arguments',
      'Cross-questioning and surprise motions',
      'Tests critical thinking and composure, not prepared scripts',
    ],
    sourceLabel: 'InteractUp official Instagram',
    sourceUrl: 'https://www.instagram.com/interactup',
  },
  {
    id: 'network-to-net-worth',
    title: 'Network to Net Worth',
    category: 'Live project',
    format: '10-day professional live project',
    summary:
      'An InteractUp Professionals cohort built around a national networking case — practical professional relationship building rather than classroom theory.',
    highlights: [
      'Structured ten-day professional assignment',
      'Run through InteractUp Professionals',
    ],
    sourceLabel: 'Official Unstop listing',
    sourceUrl:
      'https://unstop.com/competitions/national-networking-case-competition-online-network-to-net-worth-interactup-1678429/amp',
  },
  {
    id: 'university-immersion',
    title: 'University Immersion Programme — New Delhi',
    category: 'Immersion',
    format: '2–7 day in-person cohort',
    summary:
      'A customisable experiential programme for departments across engineering, management, law and liberal arts: live market challenges, crisis simulations and structured mentor debriefs in the capital.',
    highlights: [
      'Live Delhi market challenges with real customer observation',
      'Crisis-room and strategic decision simulations',
      'Behavioural observation and individual debriefs',
    ],
    sourceLabel: 'interactup.in',
    sourceUrl: 'https://www.interactup.in/',
  },
  {
    id: 'nexus-hackathon',
    title: 'InteractUp Nexus — National Hackathon',
    category: 'Competition',
    format: 'Multi-round national hackathon',
    summary:
      'A national hackathon challenging student teams across UI/UX design, website reimagination and technical innovation, judged on craft as well as strategy.',
    highlights: [
      'Cross-campus multidisciplinary teams',
      'Evaluated on visual craft, engineering quality and strategic clarity',
    ],
    sourceLabel: 'InteractUp on Unstop',
    sourceUrl: 'https://unstop.com/',
  },
  {
    id: 'signal-competition',
    title: 'Signal — National Critical Thinking Competition',
    category: 'Competition',
    format: 'Live national competition',
    summary:
      'Real-time competition testing impromptu analytical reasoning, strategic framing and composure — no pre-prepared scripts, no rehearsal.',
    highlights: [
      'Open across academic streams nationwide',
      'Rapid-response critical thinking rounds',
    ],
    sourceLabel: 'InteractUp on Unstop',
    sourceUrl: 'https://unstop.com/',
  },
  {
    id: 'co-founder-meet',
    title: 'Be a Co-Founder — Strangers Meet',
    category: 'Community',
    format: 'Peer-led networking format',
    summary:
      'A startup ideation and founder-chemistry session that deliberately puts ambitious builders in a room outside their existing friend circles.',
    highlights: [
      'Hands-on ideation and team formation',
      'Encourages ownership and collaborative hosting',
    ],
    sourceLabel: 'interactup.in',
    sourceUrl: 'https://www.interactup.in/',
  },
];

export interface Milestone {
  marker: string;
  title: string;
  detail: string;
}

/**
 * A milestone path rather than a dated timeline: only the founding year and the
 * December 2026 summit have public dates, so nothing else is given a date it
 * cannot support.
 */
export const MILESTONES: Milestone[] = [
  {
    marker: '2025',
    title: 'InteractUp is founded in New Delhi',
    detail:
      'A community-led national NGO built around one idea: soft skills are learned by practising them in front of real people.',
  },
  {
    marker: '01',
    title: 'National core committees form',
    detail:
      'Skill Development, Founder’s Office & Strategy, and Community & Campus Operations take shape as standing bodies, staffed through pitch-based selection.',
  },
  {
    marker: '02',
    title: 'Weekly fluency practice becomes the habit',
    detail:
      'Fluency and weekend sessions, Connect Circles and speaking rounds turn stage confidence into a repeatable weekly practice rather than a workshop.',
  },
  {
    marker: '03',
    title: 'The campus network scales',
    detail:
      'InteractUp publishes a network of 45+ campus chapters, bringing competitions, live projects and international pathways directly to partner colleges.',
  },
  {
    marker: '04',
    title: 'Live industry work begins',
    detail:
      'Pan-India cohorts execute mystery audits, market research and corporate collaborations — the first time the work leaves the classroom entirely.',
  },
  {
    marker: '05',
    title: 'The work goes international',
    detail:
      'InteractUp International convenes monthly cross-border meets, culminating in an International Youth Summit with delegations from seven countries.',
  },
];

/** Public channels only. No private or scraped content is reproduced. */
export const SOCIAL_CHANNELS = [
  {
    label: 'Official website',
    handle: 'interactup.in',
    url: 'https://www.interactup.in/',
    description: 'Programme pages, chapter onboarding and the official contact route.',
  },
  {
    label: 'LinkedIn',
    handle: '/company/interactup',
    url: 'https://www.linkedin.com/company/interactup/',
    description: 'Organisation profile, team updates and professional announcements.',
  },
  {
    label: 'Instagram',
    handle: '@interactup',
    url: 'https://www.instagram.com/interactup',
    description: 'Event photography, summit recaps and competition announcements.',
  },
  {
    label: 'Unstop',
    handle: 'InteractUp competitions',
    url: 'https://unstop.com/',
    description: 'Open competitions, live projects and summit selection challenges.',
  },
] as const;

/**
 * Verified leadership structures — collective bodies, not invented individuals.
 * Mirrors src/data/humanWallData.ts.
 */
export const LEADERSHIP_STRUCTURES = [
  {
    name: 'Skill Development Committee',
    remit:
      'Designs the communication frameworks, critical-thinking sprints and stage-confidence work that every initiative runs on.',
    focus: 'Public speaking · Critical thinking · Executive presence',
  },
  {
    name: 'Founder’s Office & Strategy',
    remit:
      'Drives national initiatives, institutional partnerships, event architecture and the strategic growth of the ecosystem.',
    focus: 'Strategy · Institutional outreach · Programme design',
  },
  {
    name: 'Community & Campus Operations',
    remit:
      'Keeps multidisciplinary peer spaces active and welcoming, and runs the campus chapter relationships on the ground.',
    focus: 'Peer engagement · Campus operations · Event hosting',
  },
  {
    name: 'University Immersion Mentors',
    remit:
      'Working professionals and domain mentors who facilitate immersion cohorts and challenge students to defend decisions in real time.',
    focus: 'Market simulations · Behavioural observation · Debriefs',
  },
];

/**
 * Consent-gated testimonials. Intentionally empty: no quote is published until
 * a student, faculty member or partner has approved it in writing.
 */
export const VOICE_SLOTS = [
  {
    role: 'Student',
    status: 'Awaiting verified consent',
    placeholder: 'A participant account of moving from stage fear to a national competition stage.',
  },
  {
    role: 'Faculty coordinator',
    status: 'Awaiting verified consent',
    placeholder: 'A campus perspective on what a chapter changed for the department.',
  },
  {
    role: 'Partner organisation',
    status: 'Awaiting verified consent',
    placeholder: 'A partner view on collaborating on live projects and youth engagement.',
  },
];
