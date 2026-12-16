import type { EventCategory } from './events'

export type JourneyStepNumber = 1 | 2 | 3 | 4

export type JourneyIconName = 'terminal' | 'wrench' | 'users' | 'git-branch'

export interface JourneyStepItem {
  step: JourneyStepNumber
  name: string
  kidLine: string
  description: string
  outcome: string
  formatTag: string
  icon: JourneyIconName
}

export const JOURNEY_STEPS: JourneyStepItem[] = [
  {
    step: 1,
    name: 'Sessions',
    kidLine: 'Open the box and look inside.',
    description:
      'We pick one technology (the internet, an app, AI) and show how it really works underneath, with live demos.',
    outcome: 'You can explain how it works.',
    formatTag: 'Concept breakdowns & live demos',
    icon: 'terminal',
  },
  {
    step: 2,
    name: 'Workshops',
    kidLine: 'Now you make one.',
    description:
      'Follow-along, hands-on builds. You write real code in the room and leave with something that runs.',
    outcome: 'You have built something.',
    formatTag: 'Hands-on tooling & workflows',
    icon: 'wrench',
  },
  {
    step: 3,
    name: 'Hackathons',
    kidLine: 'Make it together.',
    description:
      'Teams, a deadline, a problem to solve. You learn to split the work, disagree, merge and ship.',
    outcome: 'You can work in a team.',
    formatTag: 'Team sprints & rapid prototyping',
    icon: 'users',
  },
  {
    step: 4,
    name: 'Open Source',
    kidLine: 'Share it with the world.',
    description:
      'You contribute to real projects on GitHub and get your code reviewed by people outside the classroom.',
    outcome: 'Real code in a real codebase.',
    formatTag: 'Git workflows & public contributions',
    icon: 'git-branch',
  },
]

export const JOURNEY_HEADER = {
  label: '02 / THE JOURNEY',
  heading: 'Four steps from “how does it work?” to “I built it.”',
  intro: 'Each step unlocks the next. You can start at the beginning, or jump in where you are.',
} as const

export const WHY_CONTENT = {
  label: '01 / WHY WE EXIST',
  statements: [
    'Classrooms teach the theory.',
    'Few people show how tech really works.',
    'And tech changes every year.',
  ],
  highlighted: 'CodeVerse fills that gap.',
} as const

export const STAY_CURRENT_CONTENT = {
  label: '03 / STAYING CURRENT',
  heading: 'Tech changes. We help you keep up.',
  text: 'Each session picks one thing that is changing right now and explains it in plain language, so you are never learning yesterday’s tools.',
  topics: ['AI agents', 'Cloud', 'New frameworks', 'Open source'],
} as const

export interface AudienceCardItem {
  startStep: 1 | 2 | 3
  stepLabel: string
  title: string
  text: string
}

export const AUDIENCE_CONTENT = {
  label: '04 / START WHERE YOU ARE',
  heading: 'No experience needed. Every level has a place.',
  cards: [
    {
      startStep: 1,
      stepLabel: 'Start at step 1',
      title: 'Never coded?',
      text: 'Start at Step 1. We open the box together.',
    },
    {
      startStep: 2,
      stepLabel: 'Start at step 2',
      title: 'Can code a little?',
      text: 'Start at Step 2. Build your first real project.',
    },
    {
      startStep: 3,
      stepLabel: 'Start at step 3',
      title: 'Already build things?',
      text: 'Jump to Steps 3 and 4, and help teach the others.',
    },
  ] satisfies AudienceCardItem[],
} as const

export const START_STEP_EVENT = 'codeverse:start-step'

export const START_STEP_OPTIONS = [
  'Step 1: Sessions',
  'Step 2: Workshops',
  'Step 3: Hackathons',
  'Step 4: Open Source',
  'Not sure yet',
] as const

export function getStepForCategory(category: EventCategory): JourneyStepNumber | null {
  switch (category) {
    case 'Technical Session':
    case 'Webinar':
      return 1
    case 'Workshop':
      return 2
    case 'Hackathon':
    case 'Competition':
      return 3
    case 'Open Source':
      return 4
    case 'Community Meetup':
      return null
  }
}

export function getJourneyStepName(step: JourneyStepNumber): string {
  return JOURNEY_STEPS[step - 1].name
}
