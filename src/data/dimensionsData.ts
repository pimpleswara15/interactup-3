export interface DimensionPortal {
  slug: 'student' | 'college' | 'company' | 'community' | 'entrepreneur';
  index: string;
  title: string;
  headline: string;
  shortDescription: string;
  extendedMission: string;
  accentColor: string;
  gradientClass: string;
  badgeText: string;
  keyOfferings: {
    title: string;
    detail: string;
    verifiedBasis: string;
  }[];
  actionPathways: {
    label: string;
    description: string;
    to: string;
    isExternal?: boolean;
  }[];
}

export const DIMENSIONS_DATA: DimensionPortal[] = [
  {
    slug: 'student',
    index: '01',
    title: 'STUDENT',
    headline: 'Step beyond your syllabus into real execution.',
    shortDescription:
      'Explore competitions, workshops, internships, projects, communities and leadership opportunities.',
    extendedMission:
      'Built for university learners across Engineering, Management, Law, Medicine, Commerce, Arts, and Science. InteractUp helps students overcome stage anxiety, test critical thinking in national challenges, and execute live projects alongside working professionals.',
    accentColor: '#C8FF00',
    gradientClass: 'from-[#C8FF00]/20 via-[#0E1630] to-[#050814]',
    badgeText: 'MULTIDISCIPLINARY ACCESS',
    keyOfferings: [
      {
        title: 'National Challenges & Hackathons',
        detail:
          'Compete in national arenas such as InteractUp Nexus, Signal Critical Thinking, and STRAT-X strategy challenges.',
        verifiedBasis: 'Verified InteractUp flagship challenge formats',
      },
      {
        title: 'Public Speaking & Stage Confidence',
        detail:
          'Practice structured communication, impromptu speaking, and executive presence in supportive peer cohorts.',
        verifiedBasis: 'Verified core InteractUp ecosystem pillar',
      },
      {
        title: 'Core Committee & Remote Internships',
        detail:
          'Apply for leadership and execution roles across Founder’s Office, Strategy, Social Media, and Community Management via pitch-based selection.',
        verifiedBasis: 'Verified Unstop/InteractUp internship tracks',
      },
      {
        title: 'Live Projects & Mentorship',
        detail:
          'Move from classroom theory to hands-on deliverables guided by industry practitioners and senior committee leads.',
        verifiedBasis: 'Verified experiential learning focus',
      },
    ],
    actionPathways: [
      {
        label: 'Scan Opportunity Radar',
        description: 'Filter competitions, workshops, internships, and leadership tracks.',
        to: '/#radar',
      },
      {
        label: 'Explore Communities',
        description: 'Discover peer learning spaces and skill-building circles.',
        to: '/communities',
      },
      {
        label: 'Visit Official Portal',
        description: 'Access live announcements on interactup.in.',
        to: 'https://www.interactup.in/',
        isExternal: true,
      },
    ],
  },
  {
    slug: 'college',
    index: '02',
    title: 'COLLEGE',
    headline: 'Transform campus potential into national exposure.',
    shortDescription:
      'Discover campus chapters, institutional partnerships and student engagement opportunities.',
    extendedMission:
      'Partner with InteractUp to bridge the industry-academia employability gap through customizable University Immersion Programs, inter-disciplinary workshops, and structured student engagement.',
    accentColor: '#38BDF8',
    gradientClass: 'from-[#38BDF8]/20 via-[#0E1630] to-[#050814]',
    badgeText: 'INSTITUTIONAL COLLABORATION',
    keyOfferings: [
      {
        title: 'University Immersion Program (New Delhi)',
        detail:
          'Modular 2 to 7 day experiential cohorts tailored for management, engineering, law, and liberal arts departments.',
        verifiedBasis: 'Verified flagship program on interactup.in',
      },
      {
        title: 'Live Market & Crisis-Room Simulations',
        detail:
          'Students tackle real-world Delhi market challenges, strategic mind games, and behavioral observation with structured debriefs.',
        verifiedBasis: 'Verified immersion curriculum elements',
      },
      {
        title: 'Campus Chapters & Student Mobilisation',
        detail:
          'Editable onboarding framework for institutions looking to host InteractUp workshops, speaking circles, and national competition qualifiers.',
        verifiedBasis: 'Framework ready for institutional confirmation',
      },
    ],
    actionPathways: [
      {
        label: 'Explore Campus Network',
        description: 'See how University Immersion and institutional cohorts work.',
        to: '/campus-network',
      },
      {
        label: 'Request Institutional Briefing',
        description: 'Start a verified partnership conversation via our contact desk.',
        to: '/contact?topic=college',
      },
    ],
  },
  {
    slug: 'company',
    index: '03',
    title: 'COMPANY',
    headline: 'Engage ambitious young minds solving real problems.',
    shortDescription:
      'Discover brand collaborations, sponsorships, talent engagement and corporate partnerships.',
    extendedMission:
      'Connect your brand, mentorship, or problem statements directly with multidisciplinary students and young professionals who demonstrate composure, execution rigor, and critical thinking under pressure.',
    accentColor: '#9D4EDD',
    gradientClass: 'from-[#9D4EDD]/25 via-[#0E1630] to-[#050814]',
    badgeText: 'BRAND & TALENT ECOSYSTEM',
    keyOfferings: [
      {
        title: 'Challenge & Hackathon Sponsorships',
        detail:
          'Co-host national strategy, critical thinking, or product reimagination challenges aligned with real industry scenarios.',
        verifiedBasis: 'Aligned with Nexus, Signal & STRAT-X formats',
      },
      {
        title: 'Live Industry Project Briefs',
        detail:
          'Channel curated student squads toward market research, branding sprints, or technical exploration tracks.',
        verifiedBasis: 'Verified live project ecosystem model',
      },
      {
        title: 'Mentorship & Behavioral Evaluation',
        detail:
          'Engage as industry jury members, speakers, or immersion mentors observing candidates in real-time problem solving.',
        verifiedBasis: 'Aligned with InteractUp mentor model',
      },
    ],
    actionPathways: [
      {
        label: 'View Partner Opportunities',
        description: 'Explore corporate collaboration and sponsorship formats.',
        to: '/partners',
      },
      {
        label: 'Submit Partner Enquiry',
        description: 'Prepare a structured collaboration brief.',
        to: '/contact?topic=company',
      },
    ],
  },
  {
    slug: 'community',
    index: '04',
    title: 'COMMUNITY',
    headline: 'Grow faster in rooms built on curiosity and candour.',
    shortDescription:
      'Explore events, networking, volunteering, initiatives and community participation.',
    extendedMission:
      'InteractUp operates as a pro bono, community-led national youth NGO where learning happens laterally — across streams, cities, and experience levels.',
    accentColor: '#C8FF00',
    gradientClass: 'from-[#7C3AED]/20 via-[#0E1630] to-[#050814]',
    badgeText: 'PRO BONO YOUTH MOVEMENT',
    keyOfferings: [
      {
        title: 'Multidisciplinary Peer Network',
        detail:
          'Interact openly with peers from diverse academic streams, founders, and working professionals outside rigid college cliques.',
        verifiedBasis: 'Verified core InteractUp community identity',
      },
      {
        title: 'National Core Committees & Volunteering',
        detail:
          'Contribute to the Skill Development Committee, community operations, and national event orchestration.',
        verifiedBasis: 'Verified committee structure',
      },
      {
        title: 'Peer Meets & Interactive Sessions',
        detail:
          'Participate in structured community events, speaking sessions, and collaborative meetups.',
        verifiedBasis: 'Verified community programming',
      },
    ],
    actionPathways: [
      {
        label: 'Meet The Human Wall',
        description: 'Explore community committees and leadership pillars.',
        to: '/#human-wall',
      },
      {
        label: 'Browse Community Hubs',
        description: 'See active tracks and participation pathways.',
        to: '/communities',
      },
    ],
  },
  {
    slug: 'entrepreneur',
    index: '05',
    title: 'ENTREPRENEUR',
    headline: 'Find collaborators, stress-test ideas, ship in public.',
    shortDescription:
      'Discover entrepreneurship, innovation, startup-related opportunities and collaborative projects.',
    extendedMission:
      'From impromptu co-founder meetups to high-pressure strategy simulations, InteractUp gives aspiring founders an arena to test judgment, pitch clearly, and recruit multidisciplinary builders.',
    accentColor: '#F472B6',
    gradientClass: 'from-[#EC4899]/20 via-[#0E1630] to-[#050814]',
    badgeText: 'VENTURE & IDEATION ARENA',
    keyOfferings: [
      {
        title: 'Be a Co-Founder: Strangers Meet',
        detail:
          'High-energy ideation and peer matching sessions bringing strangers together to explore startup concepts and team chemistry.',
        verifiedBasis: 'Verified InteractUp event format',
      },
      {
        title: 'Strategy & Scaling Simulations',
        detail:
          'Practice go-to-market thinking, crisis pivots, and pitch defense through structured competitions.',
        verifiedBasis: 'Verified strategic competition focus',
      },
      {
        title: 'Founder’s Office & Live Execution',
        detail:
          'Gain first-hand exposure to operational decision-making, event hosting, and building initiatives from zero to one.',
        verifiedBasis: 'Verified Founder’s Office committee track',
      },
    ],
    actionPathways: [
      {
        label: 'Explore Live Projects',
        description: 'See how startup & industry collaboration tracks are structured.',
        to: '/live-projects',
      },
      {
        label: 'Connect With Ecosystem',
        description: 'Reach out to collaborate or host a founder session.',
        to: '/contact?topic=entrepreneur',
      },
    ],
  },
];
