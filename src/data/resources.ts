export type ResourceCategory =
  | 'Programming'
  | 'Web Development'
  | 'Artificial Intelligence'
  | 'Cloud Computing'
  | 'Open Source'
  | 'Developer Tools'

export interface ResourceItem {
  id: string
  title: string
  category: ResourceCategory
  description: string
  url: string
  source: string
}

export const RESOURCES_HEADER = {
  label: '05 / RESOURCES',
  heading: 'Keep learning beyond the classroom.',
} as const

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  'Programming',
  'Web Development',
  'Artificial Intelligence',
  'Cloud Computing',
  'Open Source',
  'Developer Tools',
]

export const RESOURCES: ResourceItem[] = [
  {
    id: 'cs50x',
    title: 'CS50x: Introduction to Computer Science',
    category: 'Programming',
    description:
      'Foundational problem solving, memory, algorithms, and software thinking from first principles.',
    url: 'https://cs50.harvard.edu/x/',
    source: 'Harvard CS50',
  },
  {
    id: 'exercism',
    title: 'Exercism',
    category: 'Programming',
    description:
      'Hands-on language tracks with test suites and practical exercises across dozens of languages.',
    url: 'https://exercism.org/',
    source: 'exercism.org',
  },
  {
    id: 'mdn',
    title: 'MDN Web Docs',
    category: 'Web Development',
    description:
      'Authoritative HTML, CSS, JavaScript, and Web API references alongside structured learning guides.',
    url: 'https://developer.mozilla.org/',
    source: 'MDN',
  },
  {
    id: 'fullstack-open',
    title: 'Full Stack Open',
    category: 'Web Development',
    description:
      'Modern web engineering covering React, TypeScript, Node.js, testing, and API architecture.',
    url: 'https://fullstackopen.com/en/',
    source: 'University of Helsinki',
  },
  {
    id: 'google-ml',
    title: 'Machine Learning Crash Course',
    category: 'Artificial Intelligence',
    description:
      'Practical introduction to ML concepts, loss functions, neural networks, and model evaluation.',
    url: 'https://developers.google.com/machine-learning/crash-course',
    source: 'Google Developers',
  },
  {
    id: 'fastai',
    title: 'Practical Deep Learning for Coders',
    category: 'Artificial Intelligence',
    description:
      'Code-first deep learning curriculum focused on training and inspecting real models early.',
    url: 'https://course.fast.ai/',
    source: 'fast.ai',
  },
  {
    id: 'aws-skill-builder',
    title: 'AWS Skill Builder',
    category: 'Cloud Computing',
    description:
      'Introductory cloud architecture, networking, storage, and deployment fundamentals.',
    url: 'https://skillbuilder.aws/',
    source: 'AWS',
  },
  {
    id: 'opensource-guide',
    title: 'Open Source Guides',
    category: 'Open Source',
    description:
      'Practical documentation on how open-source communities collaborate, review code, and maintain projects.',
    url: 'https://opensource.guide/',
    source: 'GitHub',
  },
  {
    id: 'first-contributions',
    title: 'First Contributions',
    category: 'Open Source',
    description:
      'Step-by-step walkthrough for forking a repository, creating a branch, and opening your first pull request.',
    url: 'https://github.com/firstcontributions/first-contributions',
    source: 'GitHub',
  },
  {
    id: 'roadmap-sh',
    title: 'Developer Roadmaps',
    category: 'Developer Tools',
    description:
      'Structured visual maps for exploring frontend, backend, DevOps, and tooling ecosystems.',
    url: 'https://roadmap.sh/',
    source: 'roadmap.sh',
  },
  {
    id: 'git-docs',
    title: 'Official Git Documentation',
    category: 'Developer Tools',
    description:
      'Complete reference for branching, rebasing, inspecting history, and recovering commits safely.',
    url: 'https://git-scm.com/doc',
    source: 'git-scm.com',
  },
]
