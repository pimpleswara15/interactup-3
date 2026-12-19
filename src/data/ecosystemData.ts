export interface CommunityStream {
  name: string;
  focus: string;
  description: string;
}

export const MULTIDISCIPLINARY_STREAMS: CommunityStream[] = [
  {
    name: 'Engineering & Technology',
    focus: 'Hackathons, UI/UX, Product Building',
    description:
      'Builders stepping outside pure syntax to master communication, product strategy, and cross-functional teamwork.',
  },
  {
    name: 'Management & Commerce',
    focus: 'Strategy, Market Challenges, Case Execution',
    description:
      'Analytical thinkers testing business judgment in live Delhi market challenges and STRAT-X style simulations.',
  },
  {
    name: 'Law & Policy',
    focus: 'Critical Thinking, Debate, Governance',
    description:
      'Sharp arguers contributing structured reasoning and ethical clarity to multidisciplinary problem statements.',
  },
  {
    name: 'Medical & Life Sciences',
    focus: 'Leadership, Public Speaking, Peer Community',
    description:
      'Healthcare learners connecting beyond clinical silos to build executive communication and collaborative skills.',
  },
  {
    name: 'Arts, Humanities & Science',
    focus: 'Creative Direction, Research, Storytelling',
    description:
      'Human-centered thinkers bringing cultural depth, narrative craft, and original inquiry to national projects.',
  },
];

export interface ImmersionModule {
  dayRange: string;
  title: string;
  description: string;
  outcomes: string[];
}

export const IMMERSION_MODULES: ImmersionModule[] = [
  {
    dayRange: 'MODULE 01',
    title: 'Expert Workshops & Personality Sprints',
    description:
      'Interactive sessions stripping away rote theory in favor of executive communication, stage confidence, and analytical framing.',
    outcomes: ['Stage-anxiety breakthroughs', 'Structured articulation'],
  },
  {
    dayRange: 'MODULE 02',
    title: 'Live Market Challenges (New Delhi)',
    description:
      'On-ground Delhi market execution challenges where student teams observe real consumer behavior and pitch actionable strategies.',
    outcomes: ['Field research under constraints', 'Real customer insights'],
  },
  {
    dayRange: 'MODULE 03',
    title: 'Crisis-Room & Strategic Mind Games',
    description:
      'High-pressure simulations testing composure, team dynamics, resource trade-offs, and rapid decision-making.',
    outcomes: ['Composure under ambiguity', 'Cross-functional leadership'],
  },
  {
    dayRange: 'MODULE 04',
    title: 'Behavioral Observation & Debriefs',
    description:
      'Structured reflection led by facilitators who evaluate how participants think, collaborate, and adapt in real time.',
    outcomes: ['Actionable personal feedback', 'Career & leadership clarity'],
  },
];

export interface VerifiedEventRecord {
  id: string;
  title: string;
  type: 'Hackathon' | 'Competition' | 'Immersion' | 'Networking';
  status: 'Verified Flagship' | 'Verified Format';
  platform: string;
  summary: string;
  highlights: string[];
  link: string;
}

export const VERIFIED_EVENTS: VerifiedEventRecord[] = [
  {
    id: 'evt-nexus',
    title: 'InteractUp Nexus National Hackathon',
    type: 'Hackathon',
    status: 'Verified Flagship',
    platform: 'Unstop / Digital',
    summary:
      'A multi-round national hackathon challenging student teams across UI/UX design, website reimagination, and technical innovation.',
    highlights: [
      'Cross-campus multidisciplinary participation',
      'Evaluates visual craft, engineering quality, and strategic clarity',
    ],
    link: 'https://unstop.com/',
  },
  {
    id: 'evt-signal',
    title: 'Signal: National Level Critical Thinking Competition',
    type: 'Competition',
    status: 'Verified Flagship',
    platform: 'Unstop / Online Live',
    summary:
      'Real-time national competition testing impromptu analytical reasoning, strategic framing, and composure without pre-prepared scripts.',
    highlights: [
      'Open across academic streams nationwide',
      'Rapid-response critical thinking rounds',
    ],
    link: 'https://unstop.com/',
  },
  {
    id: 'evt-immersion',
    title: 'University Immersion Program (New Delhi)',
    type: 'Immersion',
    status: 'Verified Flagship',
    platform: 'In-Person · New Delhi',
    summary:
      'Customizable 2–7 day experiential learning program blending live market challenges, strategic mind games, and cultural city integration.',
    highlights: [
      'Tailored for Engineering, Management, Law & Liberal Arts departments',
      'Includes structured behavioral tracking and mentor debriefs',
    ],
    link: 'https://www.interactup.in/',
  },
  {
    id: 'evt-cofounder',
    title: 'Be a Co-Founder: Strangers Meet & Event Hosting',
    type: 'Networking',
    status: 'Verified Format',
    platform: 'Community Interactive',
    summary:
      'Peer-led startup ideation and founder chemistry session uniting ambitious builders from outside existing friend circles.',
    highlights: [
      'Hands-on ideation & team formation',
      'Encourages ownership and collaborative hosting',
    ],
    link: 'https://www.interactup.in/',
  },
];

export const OFFICIAL_LINKS = {
  website: 'https://www.interactup.in/',
  unstop: 'https://unstop.com/',
  linkedin: 'https://www.linkedin.com/company/interactup/',
  instagram: 'https://www.instagram.com/interactup',
};
