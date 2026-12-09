export type HumanWallCategory =
  | 'All'
  | 'Core Committees'
  | 'Mentors & Leadership'
  | 'Editable Member Slots';

export interface HumanWallEntry {
  id: string;
  displayName: string;
  roleTitle: string;
  category: Exclude<HumanWallCategory, 'All'>;
  isPlaceholder: boolean;
  tag: string;
  initials: string;
  accentColor: string;
  summary: string;
  focusAreas: string[];
  story: string;
  officialActionNote: string;
}

/**
 * Authenticity policy:
 * Public records verify InteractUp's collective committee structure (Skill Development Committee,
 * Founder's Office & Strategy, Community & Campus Operations, and University Immersion mentors)
 * rather than named corporate officers. No fictional individuals are invented here; individual
 * member slots are explicitly marked as editable placeholders awaiting official approved profiles.
 */
export const HUMAN_WALL_ENTRIES: HumanWallEntry[] = [
  {
    id: 'skill-dev-committee',
    displayName: 'Skill Development Committee',
    roleTitle: 'Verified National Core Body',
    category: 'Core Committees',
    isPlaceholder: false,
    tag: 'VERIFIED STRUCTURE',
    initials: 'SD',
    accentColor: '#C8FF00',
    summary:
      'Designs communication frameworks, critical thinking sprints, and stage-confidence initiatives to help members overcome stage anxiety.',
    focusAreas: ['Public Speaking', 'Critical Thinking', 'Executive Presence'],
    story:
      'Operates as one of InteractUp’s foundational committees, focusing on turning academic knowledge into clear, persuasive real-world communication across streams.',
    officialActionNote: 'Recruits periodically via multi-stage pitch & assessment cohorts.',
  },
  {
    id: 'founders-office-strategy',
    displayName: 'Founder’s Office & Strategy Team',
    roleTitle: 'Verified National Core Body',
    category: 'Core Committees',
    isPlaceholder: false,
    tag: 'VERIFIED STRUCTURE',
    initials: 'FO',
    accentColor: '#9D4EDD',
    summary:
      'Drives national initiatives, institutional partnerships, event architecture, and strategic growth across InteractUp’s ecosystem.',
    focusAreas: ['Strategic Scaling', 'Institutional Outreach', 'Program Design'],
    story:
      'Bridges high-level vision with day-to-day execution — coordinating national competitions, remote leadership cohorts, and partner collaborations.',
    officialActionNote: 'Inducts high-ownership student leaders through live pitch evaluations.',
  },
  {
    id: 'immersion-mentors-collective',
    displayName: 'University Immersion Mentors',
    roleTitle: 'Industry Practitioners & Facilitators',
    category: 'Mentors & Leadership',
    isPlaceholder: false,
    tag: 'VERIFIED PROGRAM ROLE',
    initials: 'IM',
    accentColor: '#38BDF8',
    summary:
      'Guides New Delhi immersion cohorts through live market challenges, crisis-room simulations, behavioral tracking, and structured debriefs.',
    focusAreas: ['Behavioral Observation', 'Market Simulations', 'Crisis Debriefs'],
    story:
      'Working professionals and domain mentors who challenge students to defend decisions in real time rather than relying on textbook answers.',
    officialActionNote: 'Individual mentor names & portraits can be added once officially approved.',
  },
  {
    id: 'community-ops-leads',
    displayName: 'Community & Campus Operations',
    roleTitle: 'Verified Ecosystem Stewardship',
    category: 'Core Committees',
    isPlaceholder: false,
    tag: 'VERIFIED STRUCTURE',
    initials: 'CO',
    accentColor: '#C8FF00',
    summary:
      'Keeps multidisciplinary peer spaces active, inclusive, and welcoming for students across engineering, medical, law, commerce, arts, and science.',
    focusAreas: ['Peer Engagement', 'Cross-Stream Moderation', 'Event Hosting'],
    story:
      'Ensures that every newcomer entering InteractUp finds meaningful dialogue, practical peer support, and clear pathways to participate.',
    officialActionNote: 'Active across InteractUp’s pro bono digital community touchpoints.',
  },
  {
    id: 'placeholder-member-01',
    displayName: 'Official Leadership Profile Slot 01',
    roleTitle: 'Editable Placeholder — President / National Lead',
    category: 'Editable Member Slots',
    isPlaceholder: true,
    tag: 'EDITABLE PLACEHOLDER',
    initials: '01',
    accentColor: '#64748B',
    summary:
      'Reserved slot for an officially approved InteractUp leadership portrait, verified name, academic/professional background, and leadership quote.',
    focusAreas: ['Awaiting Official Name', 'Awaiting Approved Photo', 'Awaiting Bio'],
    story:
      'Per InteractUp authenticity standards, no fictional person or unverified portrait is generated here. Drop verified JSON details into src/data/humanWallData.ts.',
    officialActionNote: 'Ready for official confirmation from InteractUp core team.',
  },
  {
    id: 'placeholder-member-02',
    displayName: 'Official Community Story Slot 02',
    roleTitle: 'Editable Placeholder — Campus Fellow / Alumni',
    category: 'Editable Member Slots',
    isPlaceholder: true,
    tag: 'EDITABLE PLACEHOLDER',
    initials: '02',
    accentColor: '#64748B',
    summary:
      'Reserved slot for a verified InteractUp participant story — highlighting real transformation from stage anxiety to national competition leadership.',
    focusAreas: ['Awaiting Verified Story', 'Awaiting Approved Photo', 'Awaiting Consent'],
    story:
      'Designed for authentic member spotlights showcasing how cross-campus collaboration and immersion sprints shaped a real learner’s trajectory.',
    officialActionNote: 'Ready for official confirmation from InteractUp core team.',
  },
  {
    id: 'placeholder-member-03',
    displayName: 'Official Mentor Profile Slot 03',
    roleTitle: 'Editable Placeholder — Industry Mentor',
    category: 'Editable Member Slots',
    isPlaceholder: true,
    tag: 'EDITABLE PLACEHOLDER',
    initials: '03',
    accentColor: '#64748B',
    summary:
      'Reserved slot for an approved industry mentor or guest speaker portrait and verified session highlight.',
    focusAreas: ['Awaiting Official Name', 'Awaiting Organization', 'Awaiting Quote'],
    story:
      'Allows seamless publication of verified mentor profiles without altering page layout or interactive drawer behavior.',
    officialActionNote: 'Ready for official confirmation from InteractUp core team.',
  },
];
