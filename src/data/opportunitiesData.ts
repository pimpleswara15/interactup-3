export type OpportunityCategory =
  | 'Competitions'
  | 'Events'
  | 'Workshops'
  | 'Internships'
  | 'Live Projects'
  | 'Entrepreneurship'
  | 'Leadership'
  | 'Volunteering';

export interface OpportunityItem {
  id: string;
  title: string;
  category: OpportunityCategory;
  authenticity: 'verified' | 'sample';
  statusLabel: string;
  mode: string;
  location: string;
  audience: string;
  summary: string;
  details: string[];
  officialUrl: string;
  officialLabel: string;
  radarAngle: number; // degrees for radar blip placement
  radarRadius: number; // 0.25 to 0.85
}

export const OPPORTUNITY_CATEGORIES: OpportunityCategory[] = [
  'Competitions',
  'Events',
  'Workshops',
  'Internships',
  'Live Projects',
  'Entrepreneurship',
  'Leadership',
  'Volunteering',
];

export const OPPORTUNITIES_DATA: OpportunityItem[] = [
  {
    id: 'uni-immersion-delhi',
    title: 'University Immersion Program — New Delhi',
    category: 'Workshops',
    authenticity: 'verified',
    statusLabel: 'VERIFIED FLAGSHIP PROGRAM',
    mode: 'In-Person Cohort (2–7 Days)',
    location: 'New Delhi, India',
    audience: 'College Cohorts (Management, Engineering, Law, Liberal Arts)',
    summary:
      'Modular multi-day experiential learning immersion featuring live Delhi market challenges, crisis-room simulations, strategic mind games, and structured behavioral debriefs.',
    details: [
      'Customizable 2 to 7 day experiential curriculum for university batches.',
      'Combines expert workshops, personality sprints, and real-world market execution.',
      'Includes structured behavioral observation and city cultural integration.',
    ],
    officialUrl: 'https://www.interactup.in/',
    officialLabel: 'Explore Official Immersion Info on interactup.in',
    radarAngle: 38,
    radarRadius: 0.42,
  },
  {
    id: 'nexus-hackathon',
    title: 'InteractUp Nexus National Hackathon',
    category: 'Competitions',
    authenticity: 'verified',
    statusLabel: 'VERIFIED FLAGSHIP SERIES',
    mode: 'Online / Multi-Round',
    location: 'Pan-India (Unstop)',
    audience: 'Student Developers, UI/UX Designers & Product Builders',
    summary:
      'Flagship multi-round national hackathon challenging student teams on UI/UX design, web reimagination, and full-stack digital problem-solving.',
    details: [
      'Recognized InteractUp competitive track hosted on Unstop.',
      'Tests creative direction, frontend engineering, and user-centered storytelling.',
      'Check official Unstop and interactup.in announcements for active cycles.',
    ],
    officialUrl: 'https://unstop.com/',
    officialLabel: 'Search Official Listings on Unstop',
    radarAngle: 112,
    radarRadius: 0.68,
  },
  {
    id: 'signal-critical-thinking',
    title: 'Signal: National Level Critical Thinking Competition',
    category: 'Competitions',
    authenticity: 'verified',
    statusLabel: 'VERIFIED FLAGSHIP SERIES',
    mode: 'Online Live Assessment',
    location: 'Pan-India (Unstop)',
    audience: 'All Streams (Engineering, Law, Medicine, Commerce, Arts, Management)',
    summary:
      'National online competition evaluating real-time analytical clarity, composure under high-pressure prompts, and impromptu strategic argumentation.',
    details: [
      'Designed to test unscripted critical thinking rather than rote preparation.',
      'Focuses on structured articulation and sound reasoning under time pressure.',
      'Check interactup.in or Unstop for upcoming editions.',
    ],
    officialUrl: 'https://unstop.com/',
    officialLabel: 'View on Unstop',
    radarAngle: 165,
    radarRadius: 0.54,
  },
  {
    id: 'core-committee-internships',
    title: 'National Core Committee & Leadership Tracks',
    category: 'Internships',
    authenticity: 'verified',
    statusLabel: 'VERIFIED RECURRING TRACK',
    mode: 'Remote / Hybrid',
    location: 'Pan-India',
    audience: 'Ambitious Students & Early-Career Leaders',
    summary:
      'Structured selection cohorts for roles across Founder’s Office, Strategy, Skill Development Committee, Social Media, and Community Management.',
    details: [
      'Evaluates alignment with InteractUp’s NGO mission and live pitch execution.',
      'Offers hands-on ownership in national events, strategy, and community growth.',
      'Active intakes are announced on interactup.in and Unstop.',
    ],
    officialUrl: 'https://www.interactup.in/',
    officialLabel: 'Check Official Channels on interactup.in',
    radarAngle: 218,
    radarRadius: 0.48,
  },
  {
    id: 'be-a-cofounder-meet',
    title: 'Be a Co-Founder: Strangers Meet & Event Hosting',
    category: 'Entrepreneurship',
    authenticity: 'verified',
    statusLabel: 'VERIFIED COMMUNITY FORMAT',
    mode: 'Interactive Meet / Hybrid',
    location: 'Ecosystem Format',
    audience: 'Aspiring Founders, Builders & Operators',
    summary:
      'Structured peer networking and venture-ideation format pairing ambitious strangers to explore co-founder chemistry, startup concepts, and live execution.',
    details: [
      'Encourages cross-disciplinary founder collaboration beyond campus silos.',
      'Combines rapid pitching, problem discovery, and peer critique.',
      'Check official InteractUp channels for scheduled dates.',
    ],
    officialUrl: 'https://www.interactup.in/',
    officialLabel: 'Follow Schedule on interactup.in',
    radarAngle: 274,
    radarRadius: 0.72,
  },
  {
    id: 'public-speaking-leadership',
    title: 'Skill Development & Public Speaking Ecosystem',
    category: 'Leadership',
    authenticity: 'verified',
    statusLabel: 'VERIFIED CORE INITIATIVE',
    mode: 'Community Cohorts',
    location: 'Pan-India Digital Community',
    audience: 'Students & Young Professionals Overcoming Stage Anxiety',
    summary:
      'Pro bono community track led by the Skill Development Committee to conquer stage anxiety, build executive communication, and practice peer leadership.',
    details: [
      'Free, inclusive community open to learners across all academic streams.',
      'Emphasizes practical speaking reps, feedback loops, and executive presence.',
      'Join via official community touchpoints on interactup.in.',
    ],
    officialUrl: 'https://www.interactup.in/',
    officialLabel: 'Join via interactup.in',
    radarAngle: 315,
    radarRadius: 0.36,
  },
  {
    id: 'sample-live-project-ui',
    title: 'Sample Interface: Industry Market Research Sprint',
    category: 'Live Projects',
    authenticity: 'sample',
    statusLabel: 'SAMPLE INTERFACE PREVIEW — NOT A LIVE LISTING',
    mode: 'Illustrative 4-Week Squad Format',
    location: 'Sample Template',
    audience: 'Illustrative Multidisciplinary Student Squad',
    summary:
      'Interface demonstration showing how future live industry project briefs can be structured inside Opportunity Radar once officially published by InteractUp.',
    details: [
      'Clearly labelled sample preview — no fake deadlines, stipends, or sponsors.',
      'Demonstrates squad-based research, mentor checkpoints, and final deck delivery.',
      'Replaceable directly in src/data/opportunitiesData.ts with live verified briefs.',
    ],
    officialUrl: 'https://www.interactup.in/',
    officialLabel: 'Verify Live Projects on interactup.in',
    radarAngle: 76,
    radarRadius: 0.8,
  },
  {
    id: 'sample-event-campus',
    title: 'Sample Interface: Regional Campus Dialogue Summit',
    category: 'Events',
    authenticity: 'sample',
    statusLabel: 'SAMPLE INTERFACE PREVIEW — NOT A LIVE LISTING',
    mode: 'Illustrative Campus Event',
    location: 'Sample Template',
    audience: 'Illustrative Host Institution & Peer Chapter',
    summary:
      'Interface demonstration illustrating how regional campus events and open dialogues appear when scheduled by partner institutions.',
    details: [
      'Clearly labelled sample preview — not an active scheduled event.',
      'Designed to preview event card layout, filters, and detail panel.',
    ],
    officialUrl: 'https://www.interactup.in/',
    officialLabel: 'Check Official Events on interactup.in',
    radarAngle: 342,
    radarRadius: 0.64,
  },
  {
    id: 'sample-volunteering-drive',
    title: 'Sample Interface: Campus Outreach & Peer Mentoring Volunteer',
    category: 'Volunteering',
    authenticity: 'sample',
    statusLabel: 'SAMPLE INTERFACE PREVIEW — NOT A LIVE LISTING',
    mode: 'Illustrative Pro Bono Drive',
    location: 'Sample Template',
    audience: 'Illustrative Student Volunteers',
    summary:
      'Interface demonstration showing how NGO volunteering drives and peer outreach initiatives appear in the Opportunity Radar.',
    details: [
      'Clearly labelled sample preview — no fabricated volunteer quotas or dates.',
      'Built to support immediate activation when InteractUp publishes new drives.',
    ],
    officialUrl: 'https://www.interactup.in/',
    officialLabel: 'Connect via interactup.in',
    radarAngle: 245,
    radarRadius: 0.78,
  },
];
