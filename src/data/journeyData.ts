export interface JourneyStage {
  step: string;
  keyword: string;
  headline: string;
  explanation: string;
  realExperience: string;
  accentColor: string;
  metricNote: string;
}

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    step: '01',
    keyword: 'DISCOVER',
    headline: 'Break out of the single-campus bubble.',
    explanation:
      'Enter a multidisciplinary national network where engineering, management, law, medicine, commerce, and arts perspectives collide.',
    realExperience:
      'Explore competitions, public speaking circles, and immersion cohorts beyond your immediate college walls.',
    accentColor: '#38BDF8',
    metricNote: 'STAGE 01 // AWARENESS & HORIZON',
  },
  {
    step: '02',
    keyword: 'CONNECT',
    headline: 'Meet peers, mentors, and builders who challenge you.',
    explanation:
      'Replace passive networking with active rooms — co-founder meets, peer dialogues, and direct interaction with working professionals.',
    realExperience:
      'Form cross-campus squads with people who bring complementary thinking and shared ambition.',
    accentColor: '#9D4EDD',
    metricNote: 'STAGE 02 // MULTIDISCIPLINARY BONDS',
  },
  {
    step: '03',
    keyword: 'PARTICIPATE',
    headline: 'Test your thinking under real-world pressure.',
    explanation:
      'Step onto stages, into crisis-room simulations, critical thinking competitions like Signal, and national hackathons like Nexus.',
    realExperience:
      'Conquer stage anxiety through lived practice, structured feedback, and live market execution.',
    accentColor: '#C8FF00',
    metricNote: 'STAGE 03 // EXECUTION & COURAGE',
  },
  {
    step: '04',
    keyword: 'LEAD',
    headline: 'Take ownership of rooms, teams, and initiatives.',
    explanation:
      'Move from participant to organizer inside National Core Committees, Founder’s Office tracks, and campus community operations.',
    realExperience:
      'Develop executive presence, strategic decision-making, and accountability across live deliverables.',
    accentColor: '#F472B6',
    metricNote: 'STAGE 04 // OWNERSHIP & VOICE',
  },
  {
    step: '05',
    keyword: 'CREATE IMPACT',
    headline: 'Shape opportunities for the next wave of minds.',
    explanation:
      'Mentor incoming peers, partner with institutions and industry, and leave every community stronger than you found it.',
    realExperience:
      'Transition from finding opportunities to building the ecosystem that creates them.',
    accentColor: '#C8FF00',
    metricNote: 'STAGE 05 // MULTIPLIER EFFECT',
  },
];
