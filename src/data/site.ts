export interface PrincipleItem {
  title: string
  description: string
}

export const HERO_CONTENT = {
  eyebrow: 'A STUDENT-DRIVEN TECHNOLOGY COMMUNITY',
  headlineTop: "Don't just learn",
  headlineMiddle: 'technology.',
  headlineAccent: 'Build with it.',
  description:
    'A community for curious students to explore technology, collaborate, and turn ideas into real projects.',
  primaryCta: 'Join the community',
  secondaryCta: 'Explore events',
  identityWords: ['BUILD.', 'LEARN.', 'SHIP.'] as const,
  identityCaption: 'TECHNOLOGY · COMMUNITY · COLLABORATION',
} as const

export const ABOUT_CONTENT = {
  label: '01 / ABOUT US',
  heading: "More than learning. It's about building.",
  description:
    "Technology moves fast. Learning it shouldn't happen alone. CodeVerse brings students together to explore ideas, share knowledge, experiment with technology and create things that matter.",
  principles: [
    {
      title: 'Learn',
      description: 'Explore new technologies, understand concepts and learn from peers.',
    },
    {
      title: 'Build',
      description: 'Turn knowledge into projects, experiments and practical solutions.',
    },
    {
      title: 'Collaborate',
      description: 'Work together, share ideas and contribute to the developer community.',
    },
  ] satisfies PrincipleItem[],
  initiator: {
    quote: 'Building CodeVerse, one idea at a time.',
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
} as const

export const JOIN_CONTENT = {
  label: '05 / GET INVOLVED',
  heading: 'Your next idea starts here.',
  description:
    "You don't need to know everything to get started. Bring your curiosity, willingness to learn and passion for building.",
  secondaryText: 'Learn together. Build together. Grow together.',
} as const

export const CONTACT_CONTENT = {
  label: '06 / CONTACT',
  heading: 'Questions, ideas, or collaboration.',
  description:
    'Have a workshop idea, want to collaborate on a student session, or ask about CodeVerse? Reach out directly.',
} as const

export const FOOTER_CONTENT = {
  note: 'Made with curiosity and code.',
  copyright: '© 2026 CodeVerse. All rights reserved.',
} as const
