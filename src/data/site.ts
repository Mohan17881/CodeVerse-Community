export const HERO_CONTENT = {
  eyebrow: 'A STUDENT-DRIVEN TECHNOLOGY COMMUNITY · KITS',
  headlineTop: 'From “how does it work?”',
  headlineAccent: 'to “I built it.”',
  description: 'Four steps that take you from theory to real code, together with other students.',
  primaryCta: 'See the 4 steps',
  secondaryCta: 'Join',
  helperLine: 'No experience needed · Start at any step',
} as const

export const TEAM_CONTENT = {
  label: '07 / THE TEAM',
  heading: 'Who is behind CodeVerse.',
  description: 'CodeVerse is student-led, and we are building the team and faculty support around it.',
  initiator: {
    quote:
      'Students learn a lot of theory but rarely see how technology really works. CodeVerse is how we close that gap.',
    motto: 'Learn, build, ship, together.',
    name: 'Mohana Krishna Doddi',
    role: 'Community Initiator',
    photoUrl: '/assets/community/initiator.jpg',
    links: [
      { label: 'GitHub', href: 'https://github.com/Mohan17881' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohana-krishna-doddi-620108379/' },
      { label: 'mohankrishna178@gmail.com', href: 'mailto:mohankrishna178@gmail.com' },
    ],
  },
  // TODO: Add the faculty coordinator name and designation once confirmed.
  facultyCoordinator: {
    name: '',
    designation: '',
  },
} as const

export const JOIN_CONTENT = {
  label: '08 / GET INVOLVED',
  heading: 'Pick your starting step.',
  description:
    "You don't need to know everything to get started. Choose where you want to begin and we will help you from there.",
  secondaryText: 'Learn together. Build together. Grow together.',
} as const

export const CONTACT_CONTENT = {
  label: '09 / CONTACT',
  heading: 'Propose a session or collaborate with us.',
  description:
    'Have a session idea, want to collaborate, or have a question about CodeVerse? Reach out directly.',
} as const

export const FOOTER_CONTENT = {
  note: 'Made with curiosity and code.',
  copyright: '© 2026 CodeVerse. All rights reserved.',
} as const
