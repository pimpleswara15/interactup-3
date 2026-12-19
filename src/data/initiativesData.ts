/**
 * INTERACTUP INITIATIVES — verified directory
 *
 * Every description below is grounded in InteractUp's own published material
 * (interactup.in initiative directory, interactup.in/nutrients, and the
 * organisation's official LinkedIn / Instagram channels).
 *
 * Nothing here invents participant numbers, dates, partners or outcomes.
 * Where an initiative has no public photography or schedule detail yet, the
 * record stays descriptive instead of illustrative — the UI renders an
 * explicitly labelled media slot rather than a stock photo.
 */

export type InitiativeCategory =
  | 'Communication'
  | 'Leadership'
  | 'Innovation'
  | 'Careers'
  | 'Community'
  | 'Impact'
  | 'International';

export interface Initiative {
  slug: string;
  index: string;
  name: string;
  category: InitiativeCategory;
  /** One-line positioning used in index lists. */
  tagline: string;
  /** Verified description, close to the organisation's own wording. */
  description: string;
  /** What a participant actually does or learns. */
  experience: string[];
  /** Access / cadence, only where published. */
  access: string;
  /** Optional verified highlight. */
  highlight?: string;
  /** Where the information comes from. */
  source: string;
}

export const INITIATIVES: Initiative[] = [
  {
    slug: 'fluency-weekend-sessions',
    index: '01',
    name: 'Fluency & Weekend Sessions',
    category: 'Communication',
    tagline: 'The weekly practice floor where stage fear goes to die.',
    description:
      'Weekly certified fluency batches, impromptu debates and interpersonal skill circles designed to eliminate stage fear — 100% free.',
    experience: [
      'Progressive live speaking rounds: JAM, debate, mock press, storytelling and theatre.',
      'Instant pace and filler-word feedback so hesitant speakers can hear their own progress.',
      'Peer-led circles that pair supportive practice with real rounds, not passive lectures.',
    ],
    access: 'Weekly batches · free to join',
    highlight:
      'InteractUp describes Connect Circles and progressive speaking rounds as the core of how hesitant talkers build stage presence step by step.',
    source: 'interactup.in — initiative directory',
  },
  {
    slug: 'inspiretalk',
    index: '02',
    name: 'InspireTalk',
    category: 'Leadership',
    tagline: 'Candid execution playbooks from people who have already shipped.',
    description:
      'Exclusive speaker sessions where industry leaders, VPs and founders share candid execution playbooks and career lessons.',
    experience: [
      'Live sessions with practitioners rather than motivational speakers.',
      'Direct questions on how decisions were actually made, including what failed.',
      'Exposure to career paths that are not visible from inside a syllabus.',
    ],
    access: 'Speaker sessions · scheduled through the community',
    source: 'interactup.in — initiative directory',
  },
  {
    slug: 'theatre-group',
    index: '03',
    name: 'Theatre Group',
    category: 'Communication',
    tagline: 'Stagecraft as a confidence technology.',
    description:
      'Expressive stage acting, storytelling and scriptwriting collectives that build vocal projection and natural stage presence.',
    experience: [
      'Ensemble exercises in voice, body and presence.',
      'Storytelling and scriptwriting as structured thinking practice.',
      'Performance environments where the audience is on your side.',
    ],
    access: 'Collective rehearsals and showcases',
    source: 'interactup.in — initiative directory',
  },
  {
    slug: 'blueprint-syndicate',
    index: '04',
    name: 'Blueprint Syndicate',
    category: 'Innovation',
    tagline: 'Where an idea has to survive contact with a real business model.',
    description:
      'A collaborative innovation syndicate where builders design business models, prototype concepts and test new ideas live.',
    experience: [
      'Business model design worked through with peers from other disciplines.',
      'Prototype and concept testing instead of slide-only ideation.',
      'Feedback from builders who are shipping their own work.',
    ],
    access: 'Collaborative syndicate sessions',
    source: 'interactup.in — initiative directory',
  },
  {
    slug: 'interactup-international',
    index: '05',
    name: 'InteractUp International',
    category: 'International',
    tagline: 'A global room, open to students in every city.',
    description:
      'Monthly international youth conferences uniting delegates across countries for global dialogue, summits and cross-border exchanges.',
    experience: [
      'Delegation-style debate on international questions.',
      'Cross-border peer dialogue across time zones.',
      'Pathways into the International Youth Summit format.',
    ],
    access: 'Monthly online meets · international delegation pathways',
    highlight:
      'The International Youth Summit 2026 included the BRICS Diplomatic Championship, where student delegations represented seven countries.',
    source: 'interactup.in · InteractUp official Instagram',
  },
  {
    slug: 'interactup-social',
    index: '06',
    name: 'InteractUp Social',
    category: 'Impact',
    tagline: 'The part of leadership that happens off the stage.',
    description:
      'Grassroots social welfare drives across schools and local communities delivering education support and civic impact.',
    experience: [
      'Community drives organised with school and neighbourhood partners.',
      'Education support delivered directly rather than fundraised at arm’s length.',
      'Civic responsibility practised as logistics, not as a slogan.',
    ],
    access: 'Drive-based volunteering',
    source: 'interactup.in — initiative directory',
  },
  {
    slug: 'mind-nutrients',
    index: '07',
    name: 'Mind Nutrients',
    category: 'Careers',
    tagline: 'The hard skills that a syllabus usually skips.',
    description:
      'Invite-only peer sessions teaching hard skills including financial valuations, the latest AI updates, AI tools and practical business strategy.',
    experience: [
      'Peer-taught sessions on valuation, casing frameworks and startup models.',
      'Working knowledge of current AI tools rather than theory about them.',
      'A teach-to-learn format: members study a topic and then teach it in ten minutes.',
    ],
    access: 'Invite-only batches · apply via the weekend showcase',
    source: 'interactup.in — initiative directory',
  },
  {
    slug: 'connect-circle',
    index: '08',
    name: 'Connect Circle',
    category: 'Community',
    tagline: 'The peer support layer under every other initiative.',
    description:
      'Warm, supportive peer circles where strangers become real friends — helping members beat stress, isolation and loneliness.',
    experience: [
      'Small-group circles built for honesty, not networking theatre.',
      'A consistent set of people who notice when you go quiet.',
      'Wellness and confidence support alongside the performance work.',
    ],
    access: 'Ongoing peer circles',
    source: 'interactup.in — initiative directory',
  },
  {
    slug: 'linkedin-personal-branding',
    index: '09',
    name: 'LinkedIn Personal Branding',
    category: 'Careers',
    tagline: 'Your work, written down so other people can find it.',
    description:
      'Structured profile optimisation, organic LinkedIn reach growth, CV reviews and collaborative professional visibility.',
    experience: [
      'Profile and CV reviews against real recruiter expectations.',
      'Turning participation into published, credible professional content.',
      'Collaborative visibility — peers amplify each other’s work.',
    ],
    access: 'Ongoing reviews and cohorts',
    source: 'interactup.in — initiative directory',
  },
  {
    slug: 'live-projects',
    index: '10',
    name: 'Live Projects',
    category: 'Careers',
    tagline: 'Real assignments, real cities, real deadlines.',
    description:
      'Multi-city industry assignments including stock audits, mystery and fixed asset audits, market research and direct corporate collaborations.',
    experience: [
      'On-ground mystery audits and customer-experience evaluations.',
      'Market research executed across Indian cities with trained student observers.',
      'Deliverables reviewed by the commissioning organisation, not a faculty rubric.',
    ],
    access: 'Project cohorts · pan-India',
    source: 'interactup.in — Live Projects',
  },
  {
    slug: 'interactup-professionals',
    index: '11',
    name: 'InteractUp Professionals',
    category: 'Community',
    tagline: 'The bridge between campus and the working world.',
    description:
      'Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions and insights.',
    experience: [
      'Conversations with working professionals across industries.',
      'Referral and transition insight shared openly, without card-swapping.',
      'A community that keeps working after graduation.',
    ],
    access: 'Meetups and professional chapters',
    source: 'interactup.in — initiative directory',
  },
  {
    slug: 'start-up-group',
    index: '12',
    name: 'Start-Up Group',
    category: 'Innovation',
    tagline: 'Founders, not founder cosplay.',
    description:
      'A founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas and business exposure.',
    experience: [
      'Pitch arenas with real feedback on the business, not the deck.',
      'Exposure to funding expos and venture pathways.',
      'Peer accountability on operational checklists and early launches.',
    ],
    access: 'Founder ecosystem · application based',
    source: 'interactup.in — initiative directory',
  },
];

export const INITIATIVE_CATEGORIES: Array<'All' | InitiativeCategory> = [
  'All',
  'Communication',
  'Leadership',
  'Innovation',
  'Careers',
  'Community',
  'Impact',
  'International',
];
