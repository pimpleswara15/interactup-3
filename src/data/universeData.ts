export interface UniverseNode {
  id: string;
  label: string;
  subtitle: string;
  regionTag: string;
  isVerifiedLocation: boolean;
  lat: number;
  lon: number;
  category: 'Flagship Hub' | 'Digital Ecosystem' | 'Illustrative Node';
  description: string;
  highlights: string[];
  linkedRoute: string;
  linkedLabel: string;
  accentColor: string;
}

export interface UniverseConnection {
  from: string;
  to: string;
}

/**
 * Authenticity policy:
 * Only New Delhi is verified as an active physical program hub (University Immersion Program).
 * All other nodes represent InteractUp's verified digital programs or clearly labelled
 * illustrative network nodes demonstrating national ecosystem connectivity.
 */
export const UNIVERSE_NODES: UniverseNode[] = [
  {
    id: 'delhi-immersion',
    label: 'New Delhi — University Immersion Hub',
    subtitle: 'Verified Program Location',
    regionTag: 'VERIFIED PHYSICAL HUB',
    isVerifiedLocation: true,
    lat: 28.6139,
    lon: 77.209,
    category: 'Flagship Hub',
    description:
      'Verified location for InteractUp’s modular University Immersion Program (2–7 days), combining live Delhi market challenges, crisis-room simulations, strategic mind games, and behavioral debriefs.',
    highlights: [
      '2 to 7 day customizable institutional cohorts',
      'Live market execution & crisis-room simulations',
      'Structured behavioral tracking & mentor debriefs',
    ],
    linkedRoute: '/campus-network',
    linkedLabel: 'Explore Campus Immersion',
    accentColor: '#C8FF00',
  },
  {
    id: 'nexus-arena',
    label: 'InteractUp Nexus Arena',
    subtitle: 'Illustrative Network Node — National Digital Hackathon',
    regionTag: 'ILLUSTRATIVE NODE // DIGITAL',
    isVerifiedLocation: false,
    lat: 19.076,
    lon: 72.8777,
    category: 'Digital Ecosystem',
    description:
      'Represents InteractUp’s national online hackathon ecosystem (such as the InteractUp Nexus National Hackathon hosted via Unstop) connecting student builders, designers, and developers across India.',
    highlights: [
      'Multi-round digital problem solving & web reimagination',
      'Cross-campus team formation across academic streams',
      'Hosted on official partner challenge portals',
    ],
    linkedRoute: '/events',
    linkedLabel: 'View Nexus & Events',
    accentColor: '#9D4EDD',
  },
  {
    id: 'signal-grid',
    label: 'Signal Critical Thinking Grid',
    subtitle: 'Illustrative Network Node — National Online Arena',
    regionTag: 'ILLUSTRATIVE NODE // STRATEGY',
    isVerifiedLocation: false,
    lat: 12.9716,
    lon: 77.5946,
    category: 'Digital Ecosystem',
    description:
      'Represents Signal: National Level Critical Thinking Competition and STRAT-X strategic challenges, sharpening analytical composure and real-time decision making without rote scripts.',
    highlights: [
      'Impromptu high-pressure strategic debate',
      'Real-time business & market analysis challenges',
      'Open to Engineering, Law, Management, Medical, Commerce & Arts',
    ],
    linkedRoute: '/#radar',
    linkedLabel: 'Open Opportunity Radar',
    accentColor: '#38BDF8',
  },
  {
    id: 'stage-collective',
    label: 'Public Speaking & Stage Collective',
    subtitle: 'Illustrative Network Node — Peer Skill Circle',
    regionTag: 'ILLUSTRATIVE NODE // SKILLS',
    isVerifiedLocation: false,
    lat: 17.385,
    lon: 78.4867,
    category: 'Illustrative Node',
    description:
      'Illustrative node representing InteractUp’s Skill Development Committee and stage-confidence circles helping students conquer stage anxiety and build executive communication.',
    highlights: [
      'Conquer stage anxiety through live peer feedback',
      'Structured speaking frameworks & executive presence',
      'Pro bono community-led skill progression',
    ],
    linkedRoute: '/communities',
    linkedLabel: 'Explore Communities',
    accentColor: '#C8FF00',
  },
  {
    id: 'founders-node',
    label: 'Co-Founder & Venture Node',
    subtitle: 'Illustrative Network Node — Startup Ideation',
    regionTag: 'ILLUSTRATIVE NODE // VENTURES',
    isVerifiedLocation: false,
    lat: 13.0827,
    lon: 80.2707,
    category: 'Illustrative Node',
    description:
      'Illustrative node representing peer founder formats such as "Be a Co-Founder: Strangers Meet & Event Hosting" and early-stage collaborative startup execution.',
    highlights: [
      'Cross-disciplinary co-founder matching & ideation',
      'Live project execution beyond classroom theory',
      'Core committee & Founder’s Office leadership exposure',
    ],
    linkedRoute: '/dimension/entrepreneur',
    linkedLabel: 'Enter Entrepreneur Dimension',
    accentColor: '#A855F7',
  },
  {
    id: 'campus-bridge',
    label: 'Multidisciplinary Campus Bridge',
    subtitle: 'Illustrative Network Node — Institutional Connect',
    regionTag: 'ILLUSTRATIVE NODE // CAMPUSES',
    isVerifiedLocation: false,
    lat: 22.5726,
    lon: 88.3639,
    category: 'Illustrative Node',
    description:
      'Illustrative node representing InteractUp’s cross-stream philosophy uniting Engineering, Medical, Law, Management, Commerce, Arts, and Science learners into one connected network.',
    highlights: [
      'Breaks isolated single-discipline college silos',
      'Peer-to-peer mentorship & career orientation',
      'Open institutional collaboration enquiries',
    ],
    linkedRoute: '/dimension/college',
    linkedLabel: 'Enter College Dimension',
    accentColor: '#38BDF8',
  },
  {
    id: 'industry-interface',
    label: 'Industry & Leadership Interface',
    subtitle: 'Illustrative Network Node — Corporate & NGO Bridge',
    regionTag: 'ILLUSTRATIVE NODE // CAREERS',
    isVerifiedLocation: false,
    lat: 18.5204,
    lon: 73.8567,
    category: 'Illustrative Node',
    description:
      'Illustrative node representing live industry projects, remote leadership internships (Strategy, Community, Founder’s Office), and partner engagement opportunities.',
    highlights: [
      'Bridges academia with real-world execution expectations',
      'Multi-stage pitch & committee leadership pathways',
      'Brand & talent engagement collaborations',
    ],
    linkedRoute: '/partners',
    linkedLabel: 'Partner With InteractUp',
    accentColor: '#C8FF00',
  },
];

export const UNIVERSE_CONNECTIONS: UniverseConnection[] = [
  { from: 'delhi-immersion', to: 'nexus-arena' },
  { from: 'delhi-immersion', to: 'signal-grid' },
  { from: 'delhi-immersion', to: 'stage-collective' },
  { from: 'delhi-immersion', to: 'campus-bridge' },
  { from: 'nexus-arena', to: 'signal-grid' },
  { from: 'nexus-arena', to: 'founders-node' },
  { from: 'signal-grid', to: 'industry-interface' },
  { from: 'stage-collective', to: 'campus-bridge' },
  { from: 'founders-node', to: 'industry-interface' },
  { from: 'campus-bridge', to: 'founders-node' },
  { from: 'industry-interface', to: 'delhi-immersion' },
];
