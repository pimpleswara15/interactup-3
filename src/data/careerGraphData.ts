export interface CareerPathNode {
  id: string;
  title: string;
  shortLabel: string;
  tagline: string;
  description: string;
  requiredSkills: string[];
  relatedInterests: string[];
  linkedOpportunityIds: string[];
  linkedArenaChallengeId: string;
  accentColor: string;
  // Normalized coordinates inside SVG viewBox (0..1000 x 0..620)
  x: number;
  y: number;
}

export const CAREER_PATHS: CareerPathNode[] = [
  {
    id: 'product-tech',
    title: 'Product & Tech Builder',
    shortLabel: 'Product & Tech',
    tagline: 'Design, engineer & ship digital products people love.',
    description:
      'Combines technical execution, UI/UX craft, and product thinking through national hackathons like InteractUp Nexus and live digital sprints.',
    requiredSkills: [
      'Frontend / Software',
      'Problem Solving',
      'Design & Storytelling',
      'Communication',
    ],
    relatedInterests: ['Product & UI/UX', 'Tech & Engineering', 'Startup Building'],
    linkedOpportunityIds: ['nexus-hackathon', 'be-a-cofounder-meet'],
    linkedArenaChallengeId: 'arena-nexus-format',
    accentColor: '#38BDF8',
    x: 205,
    y: 135,
  },
  {
    id: 'strategy-consulting',
    title: 'Strategy & Consulting',
    shortLabel: 'Strategy',
    tagline: 'Crack ambiguous market problems with structured clarity.',
    description:
      'Built for analytical thinkers tackling live New Delhi market challenges, crisis-room simulations, and high-pressure case evaluations.',
    requiredSkills: [
      'Market Research',
      'Problem Solving',
      'Communication',
      'Operations & Execution',
    ],
    relatedInterests: ['Business Strategy', 'Critical Thinking'],
    linkedOpportunityIds: ['uni-immersion-delhi', 'signal-critical-thinking', 'sample-live-project-ui'],
    linkedArenaChallengeId: 'arena-demo-delhi-gtm',
    accentColor: '#C8FF00',
    x: 795,
    y: 135,
  },
  {
    id: 'startup-founder',
    title: 'Startup Founder',
    shortLabel: 'Founder',
    tagline: 'Turn raw ideas into teams, prototypes, and ventures.',
    description:
      'Unites cross-stream builders via "Be a Co-Founder: Strangers Meet", zero-to-one ideation sprints, and Founder’s Office operational ownership.',
    requiredSkills: [
      'Pitching & Debate',
      'Team Leadership',
      'Problem Solving',
      'Operations & Execution',
    ],
    relatedInterests: ['Startup Building', 'Public Speaking', 'Product & UI/UX'],
    linkedOpportunityIds: ['be-a-cofounder-meet', 'core-committee-internships', 'nexus-hackathon'],
    linkedArenaChallengeId: 'arena-demo-cofounder-pitch',
    accentColor: '#F472B6',
    x: 865,
    y: 330,
  },
  {
    id: 'executive-leadership',
    title: 'Executive & Leadership',
    shortLabel: 'Leadership',
    tagline: 'Conquer stage anxiety and lead multidisciplinary rooms.',
    description:
      'Focuses on executive presence, public speaking mastery, and leading National Core Committees such as the Skill Development Committee.',
    requiredSkills: [
      'Communication',
      'Team Leadership',
      'Pitching & Debate',
      'Operations & Execution',
    ],
    relatedInterests: ['Public Speaking', 'Community Leadership', 'Business Strategy'],
    linkedOpportunityIds: [
      'public-speaking-ecosystem',
      'core-committee-internships',
      'uni-immersion-delhi',
    ],
    linkedArenaChallengeId: 'arena-demo-immersion-crisis',
    accentColor: '#A855F7',
    x: 750,
    y: 505,
  },
  {
    id: 'policy-law',
    title: 'Policy, Law & Impact',
    shortLabel: 'Policy & Law',
    tagline: 'Argue clearly, reason fast, and shape civic & institutional dialogue.',
    description:
      'Connects law, humanities, and social-impact learners with impromptu critical thinking arenas like Signal and national NGO stewardship.',
    requiredSkills: [
      'Pitching & Debate',
      'Communication',
      'Market Research',
      'Problem Solving',
    ],
    relatedInterests: ['Law & Policy', 'Critical Thinking', 'Public Speaking'],
    linkedOpportunityIds: ['signal-critical-thinking', 'uni-immersion-delhi', 'public-speaking-ecosystem'],
    linkedArenaChallengeId: 'arena-signal-debate',
    accentColor: '#2DD4BF',
    x: 250,
    y: 505,
  },
  {
    id: 'community-brand',
    title: 'Community & Brand',
    shortLabel: 'Community',
    tagline: 'Build movements, host rooms, and amplify student voices.',
    description:
      'Channels storytellers, organizers, and community builders into campus engagement, event hosting, and brand narrative tracks.',
    requiredSkills: [
      'Design & Storytelling',
      'Communication',
      'Team Leadership',
      'Operations & Execution',
    ],
    relatedInterests: ['Community Leadership', 'Public Speaking', 'Product & UI/UX'],
    linkedOpportunityIds: ['public-speaking-ecosystem', 'core-committee-internships', 'be-a-cofounder-meet'],
    linkedArenaChallengeId: 'arena-demo-immersion-crisis',
    accentColor: '#FB923C',
    x: 135,
    y: 330,
  },
];

export interface SkillGapResult {
  ownedSkills: string[];
  missingSkills: string[];
  readinessPct: number;
  interestOverlapCount: number;
}

export function analyzeSkillGap(
  path: CareerPathNode,
  userSkills: string[],
  userInterests: string[]
): SkillGapResult {
  const ownedSkills = path.requiredSkills.filter((s) => userSkills.includes(s));
  const missingSkills = path.requiredSkills.filter((s) => !userSkills.includes(s));
  const interestOverlapCount = path.relatedInterests.filter((i) =>
    userInterests.includes(i)
  ).length;

  const skillRatio =
    path.requiredSkills.length > 0 ? ownedSkills.length / path.requiredSkills.length : 0;
  const interestBonus = Math.min(0.15, interestOverlapCount * 0.06);
  const readinessPct = Math.min(100, Math.round((skillRatio * 0.85 + interestBonus) * 100));

  return {
    ownedSkills,
    missingSkills,
    readinessPct,
    interestOverlapCount,
  };
}

export interface SkillLearningActivity {
  skill: string;
  actionTitle: string;
  format: string;
  description: string;
  linkedOpportunityId: string;
  linkedChallengeId: string;
  route: string;
}

export const SKILL_LEARNING_ACTIVITIES: Record<string, SkillLearningActivity> = {
  Communication: {
    skill: 'Communication',
    actionTitle: 'Join Public Speaking & Stage Confidence Circle',
    format: 'Community Learning Circle',
    description:
      'Conquer stage anxiety through live peer feedback loops and structured speaking sprints.',
    linkedOpportunityId: 'public-speaking-ecosystem',
    linkedChallengeId: 'arena-signal-debate',
    route: '/communities',
  },
  'Problem Solving': {
    skill: 'Problem Solving',
    actionTitle: 'Tackle Signal Critical Thinking Brief',
    format: 'Rapid Case Challenge',
    description:
      'Practice breaking down ambiguous scenarios under time constraints without rote scripts.',
    linkedOpportunityId: 'signal-critical-thinking',
    linkedChallengeId: 'arena-signal-debate',
    route: '/arena',
  },
  'Frontend / Software': {
    skill: 'Frontend / Software',
    actionTitle: 'Build in InteractUp Nexus Reimagination Arena',
    format: 'Hackathon / Product Build',
    description:
      'Design and ship a working web experience with responsive architecture and clean UX.',
    linkedOpportunityId: 'nexus-hackathon',
    linkedChallengeId: 'arena-nexus-format',
    route: '/arena',
  },
  'Market Research': {
    skill: 'Market Research',
    actionTitle: 'Run a Delhi Street-to-Digital Market Sprint',
    format: 'Field Strategy Simulation',
    description:
      'Mirror the University Immersion market challenge by gathering primary consumer insights.',
    linkedOpportunityId: 'uni-immersion-delhi',
    linkedChallengeId: 'arena-demo-delhi-gtm',
    route: '/campus-network',
  },
  'Design & Storytelling': {
    skill: 'Design & Storytelling',
    actionTitle: 'Ship a Visual Narrative in Nexus Arena',
    format: 'UI/UX & Brand Sprint',
    description:
      'Turn complex workflows into clear visual hierarchy and persuasive product storytelling.',
    linkedOpportunityId: 'nexus-hackathon',
    linkedChallengeId: 'arena-nexus-format',
    route: '/arena',
  },
  'Team Leadership': {
    skill: 'Team Leadership',
    actionTitle: 'Lead a Squad in Crisis-Room Simulation',
    format: 'Team Coordination & Core Committee Track',
    description:
      'Coordinate teammates across streams under sudden constraints and step into National Core Committees.',
    linkedOpportunityId: 'core-committee-internships',
    linkedChallengeId: 'arena-demo-immersion-crisis',
    route: '/arena',
  },
  'Pitching & Debate': {
    skill: 'Pitching & Debate',
    actionTitle: 'Pitch at Be a Co-Founder & Signal Debates',
    format: 'Live Pitch & Argumentation',
    description:
      'Defend product theses and counter-arguments live in front of peers and industry mentors.',
    linkedOpportunityId: 'be-a-cofounder-meet',
    linkedChallengeId: 'arena-signal-debate',
    route: '/matchmaker',
  },
  'Operations & Execution': {
    skill: 'Operations & Execution',
    actionTitle: 'Execute a 4-Week Squad Deliverable or Core Track',
    format: 'Live Project / Founder’s Office',
    description:
      'Translate plans into shipped milestones, stakeholder communication, and structured debriefs.',
    linkedOpportunityId: 'core-committee-internships',
    linkedChallengeId: 'arena-demo-immersion-crisis',
    route: '/live-projects',
  },
};
