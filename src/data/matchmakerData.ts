export const INTEREST_OPTIONS = [
  'Public Speaking',
  'Critical Thinking',
  'Product & UI/UX',
  'Business Strategy',
  'Startup Building',
  'Community Leadership',
  'Law & Policy',
  'Tech & Engineering',
] as const;

export const SKILL_OPTIONS = [
  'Communication',
  'Problem Solving',
  'Frontend / Software',
  'Market Research',
  'Design & Storytelling',
  'Team Leadership',
  'Pitching & Debate',
  'Operations & Execution',
] as const;

export const CAREER_GOAL_OPTIONS = [
  'Executive & Leadership',
  'Product & Tech Builder',
  'Startup Founder',
  'Strategy & Consulting',
  'Policy, Law & Impact',
  'Community & Brand',
] as const;

export const ACTIVITY_PREFERENCE_OPTIONS = [
  'National Hackathons',
  'In-Person Immersions',
  'Critical Thinking Debates',
  'Remote Internships',
  'Co-Founder Meets',
  'Live Industry Projects',
] as const;

export const IMPROVEMENT_AREA_OPTIONS = [
  'Overcoming Stage Anxiety',
  'Structured Pitching & Debate',
  'Market & User Research',
  'Cross-Functional Leadership',
  'Product & Design Thinking',
  'Executive Composure Under Pressure',
] as const;

export type UpMatchCategory =
  | 'Internships'
  | 'Workshops'
  | 'Competitions'
  | 'Events'
  | 'Projects'
  | 'Learning';

export const UP_MATCH_CATEGORIES: UpMatchCategory[] = [
  'Internships',
  'Workshops',
  'Competitions',
  'Events',
  'Projects',
  'Learning',
];

export interface MatchableEntry {
  id: string;
  title: string;
  kind: UpMatchCategory;
  authenticity: 'verified' | 'sample';
  authenticityBadge: string;
  location: string;
  deadlineLabel: string;
  eligibility: string;
  summary: string;
  highlights: string[];
  tags: string[];
  goals: string[];
  activities: string[];
  improvements: string[];
  actionRoute: string;
  externalUrl?: string;
}

export const MATCHABLE_CATALOG: MatchableEntry[] = [
  {
    id: 'uni-immersion-delhi',
    title: 'University Immersion Program — New Delhi',
    kind: 'Workshops',
    authenticity: 'verified',
    authenticityBadge: 'Verified Official Program',
    location: 'New Delhi · 2–7 Days',
    deadlineLabel: 'Official cohort dates published on interactup.in (No fabricated deadline)',
    eligibility: 'College cohorts (Engineering, Management, Law, Liberal Arts)',
    summary:
      'Modular in-person immersion with live Delhi market challenges, crisis-room simulations, strategic mind games, and behavioral debriefs.',
    highlights: [
      '2–7 day experiential learning curriculum in New Delhi',
      'Live market execution & crisis-room debriefs',
      'Facilitated by working professionals & mentors',
    ],
    tags: ['Business Strategy', 'Public Speaking', 'Communication', 'Market Research', 'Problem Solving'],
    goals: ['Executive & Leadership', 'Strategy & Consulting', 'Policy, Law & Impact'],
    activities: ['In-Person Immersions', 'Live Industry Projects'],
    improvements: ['Executive Composure Under Pressure', 'Market & User Research', 'Overcoming Stage Anxiety'],
    actionRoute: '/campus-network',
    externalUrl: 'https://www.interactup.in/',
  },
  {
    id: 'nexus-hackathon',
    title: 'InteractUp Nexus National Hackathon',
    kind: 'Competitions',
    authenticity: 'verified',
    authenticityBadge: 'Verified Official Series',
    location: 'Pan-India (Unstop)',
    deadlineLabel: 'Check official cycle schedule on Unstop / interactup.in',
    eligibility: 'Student developers, UI/UX designers & product builders',
    summary:
      'Multi-round national hackathon focused on UI/UX design, web reimagination, and full-stack digital problem solving.',
    highlights: [
      'Recognized InteractUp flagship challenge format',
      'Tests product thinking, frontend architecture & visual storytelling',
    ],
    tags: ['Product & UI/UX', 'Tech & Engineering', 'Frontend / Software', 'Design & Storytelling', 'Problem Solving'],
    goals: ['Product & Tech Builder', 'Startup Founder'],
    activities: ['National Hackathons'],
    improvements: ['Product & Design Thinking', 'Cross-Functional Leadership'],
    actionRoute: '/arena',
    externalUrl: 'https://unstop.com/',
  },
  {
    id: 'signal-critical-thinking',
    title: 'Signal: National Level Critical Thinking Competition',
    kind: 'Competitions',
    authenticity: 'verified',
    authenticityBadge: 'Verified Official Series',
    location: 'Pan-India (Online)',
    deadlineLabel: 'Check official edition dates on Unstop / interactup.in',
    eligibility: 'Open across Engineering, Law, Medicine, Commerce, Arts & Management',
    summary:
      'High-pressure impromptu analytical competition testing real-time framing, strategic clarity, and composure without scripts.',
    highlights: [
      'Evaluates unscripted analytical composure under time constraints',
      'Open to all academic streams nationwide',
    ],
    tags: ['Critical Thinking', 'Law & Policy', 'Public Speaking', 'Pitching & Debate', 'Communication'],
    goals: ['Policy, Law & Impact', 'Strategy & Consulting', 'Executive & Leadership'],
    activities: ['Critical Thinking Debates'],
    improvements: ['Structured Pitching & Debate', 'Executive Composure Under Pressure'],
    actionRoute: '/events',
    externalUrl: 'https://unstop.com/',
  },
  {
    id: 'core-committee-internships',
    title: 'National Core Committee & Remote Leadership Internships',
    kind: 'Internships',
    authenticity: 'verified',
    authenticityBadge: 'Verified Official Track',
    location: 'Remote / Pan-India',
    deadlineLabel: 'Rolling / cohort-based announcements on interactup.in & Unstop',
    eligibility: 'Students & young professionals across streams',
    summary:
      'Leadership and execution tracks across Founder’s Office, Strategy, Skill Development Committee, Social Media, and Community Management.',
    highlights: [
      'Multi-stage evaluation including live pitch round',
      'Real ownership over national events, strategy & community ops',
    ],
    tags: ['Community Leadership', 'Business Strategy', 'Team Leadership', 'Operations & Execution'],
    goals: ['Executive & Leadership', 'Community & Brand', 'Strategy & Consulting'],
    activities: ['Remote Internships'],
    improvements: ['Cross-Functional Leadership', 'Structured Pitching & Debate'],
    actionRoute: '/#human-wall',
    externalUrl: 'https://www.interactup.in/',
  },
  {
    id: 'be-a-cofounder-meet',
    title: 'Be a Co-Founder: Strangers Meet & Event Hosting',
    kind: 'Events',
    authenticity: 'verified',
    authenticityBadge: 'Verified Community Format',
    location: 'Interactive / Hybrid',
    deadlineLabel: 'Follow upcoming meetup announcements on interactup.in',
    eligibility: 'Aspiring founders, operators & multidisciplinary builders',
    summary:
      'High-energy ideation and co-founder matching format bringing builders from diverse streams together to spark ventures.',
    highlights: [
      'Rapid peer pitching & co-founder chemistry discovery',
      'Encourages collaborative event hosting & ownership',
    ],
    tags: ['Startup Building', 'Public Speaking', 'Pitching & Debate', 'Team Leadership'],
    goals: ['Startup Founder', 'Product & Tech Builder'],
    activities: ['Co-Founder Meets'],
    improvements: ['Overcoming Stage Anxiety', 'Structured Pitching & Debate'],
    actionRoute: '/dimension/entrepreneur',
    externalUrl: 'https://www.interactup.in/',
  },
  {
    id: 'public-speaking-ecosystem',
    title: 'Skill Development & Public Speaking Learning Circle',
    kind: 'Learning',
    authenticity: 'verified',
    authenticityBadge: 'Verified Learning Initiative',
    location: 'Pan-India Digital Community',
    deadlineLabel: 'Open pro bono community — join anytime via interactup.in',
    eligibility: 'Learners overcoming stage anxiety across all streams',
    summary:
      'Free, inclusive peer learning community led by the Skill Development Committee to conquer stage anxiety and build executive presence.',
    highlights: [
      'Structured speaking practice & supportive peer feedback',
      'Zero cost — pro bono youth empowerment mission',
    ],
    tags: ['Public Speaking', 'Community Leadership', 'Communication', 'Design & Storytelling'],
    goals: ['Executive & Leadership', 'Community & Brand', 'Policy, Law & Impact'],
    activities: ['Critical Thinking Debates', 'Co-Founder Meets'],
    improvements: ['Overcoming Stage Anxiety', 'Structured Pitching & Debate'],
    actionRoute: '/communities',
    externalUrl: 'https://www.interactup.in/',
  },
  {
    id: 'sample-live-project-ui',
    title: 'Industry Market Research & GTM Squad (Demo Data)',
    kind: 'Projects',
    authenticity: 'sample',
    authenticityBadge: 'Demonstration Data — Not a Live Listing',
    location: 'Demo Template · 4 Weeks',
    deadlineLabel: 'Demo Deadline Preview: Rolling Demo Template',
    eligibility: 'Illustrative multidisciplinary student squad',
    summary:
      'Demonstration project entry showing how industry-sponsored 4-week live research squads appear inside UP! Match.',
    highlights: [
      'Clearly labelled demonstration data — no fabricated corporate client',
      'Showcases deliverable milestones & Career Graph sync',
    ],
    tags: ['Business Strategy', 'Market Research', 'Operations & Execution', 'Problem Solving'],
    goals: ['Strategy & Consulting', 'Community & Brand'],
    activities: ['Live Industry Projects'],
    improvements: ['Market & User Research', 'Cross-Functional Leadership'],
    actionRoute: '/live-projects',
  },
  {
    id: 'sample-product-internship-demo',
    title: 'Youth Tech & UI/UX Fellowship Sprint (Demo Data)',
    kind: 'Internships',
    authenticity: 'sample',
    authenticityBadge: 'Demonstration Data — Not a Live Listing',
    location: 'Demo Template · Remote',
    deadlineLabel: 'Demo Deadline Preview: Sample Cohort Format',
    eligibility: 'Illustrative product, engineering & design learners',
    summary:
      'Demonstration internship card illustrating how remote product sprints, deadlines, and application status tracking behave in UP! Match.',
    highlights: [
      'Clearly marked demonstration entry — not an active job posting',
      'Built to preview Applied & Completed tracking flows',
    ],
    tags: ['Product & UI/UX', 'Tech & Engineering', 'Frontend / Software', 'Design & Storytelling'],
    goals: ['Product & Tech Builder', 'Startup Founder'],
    activities: ['Remote Internships', 'National Hackathons'],
    improvements: ['Product & Design Thinking'],
    actionRoute: '/arena',
  },
];

export interface MatchRecommendation {
  entry: MatchableEntry;
  score: number;
  reasons: string[];
}

export function computeRecommendations(prefs: {
  interests: string[];
  skills: string[];
  careerGoal: string;
  preferredActivities: string[];
  improvementAreas?: string[];
}): MatchRecommendation[] {
  const results = MATCHABLE_CATALOG.map((entry) => {
    const reasons: string[] = [];
    let score = 0;

    prefs.interests.forEach((interest) => {
      if (entry.tags.includes(interest)) {
        score += 20;
        reasons.push(`Interest: ${interest}`);
      }
    });

    prefs.skills.forEach((skill) => {
      if (entry.tags.includes(skill)) {
        score += 18;
        reasons.push(`Skill: ${skill}`);
      }
    });

    if (prefs.careerGoal && entry.goals.includes(prefs.careerGoal)) {
      score += 24;
      reasons.push(`Goal: ${prefs.careerGoal}`);
    }

    prefs.preferredActivities.forEach((act) => {
      if (entry.activities.includes(act)) {
        score += 18;
        reasons.push(`Activity: ${act}`);
      }
    });

    (prefs.improvementAreas ?? []).forEach((imp) => {
      if (entry.improvements.includes(imp)) {
        score += 20;
        reasons.push(`Builds: ${imp}`);
      }
    });

    const normalized = Math.min(98, Math.max(entry.authenticity === 'verified' ? 35 : 22, score));
    return {
      entry,
      score: normalized,
      reasons: reasons.length > 0 ? reasons.slice(0, 3) : ['Open across all academic streams'],
    };
  });

  return results.sort((a, b) => b.score - a.score);
}
