export type ActivityIconName = 'terminal' | 'wrench' | 'trophy' | 'git-branch'
export type ActivityVariant = 'light-wide' | 'dark' | 'lime' | 'bordered'

export interface ActivityItem {
  number: string
  title: string
  description: string
  icon: ActivityIconName
  variant: ActivityVariant
  focusNote: string
}

export const ACTIVITIES_HEADER = {
  label: '02 / PILLARS',
  heading: 'Learn something. Build something. Share something.',
} as const

export const ACTIVITIES: ActivityItem[] = [
  {
    number: '01',
    title: 'Technical Sessions',
    description:
      'Interactive learning sessions where students explore programming, development, AI, cloud computing and emerging technologies.',
    icon: 'terminal',
    variant: 'light-wide',
    focusNote: 'Concept breakdowns & live demos',
  },
  {
    number: '02',
    title: 'Workshops',
    description:
      'Practical, hands-on workshops that help students learn tools, frameworks and technologies by building.',
    icon: 'wrench',
    variant: 'dark',
    focusNote: 'Hands-on tooling & workflows',
  },
  {
    number: '03',
    title: 'Hackathons',
    description:
      'Collaborative challenges where students work in teams, solve problems and develop creative solutions.',
    icon: 'trophy',
    variant: 'lime',
    focusNote: 'Team sprints & rapid prototyping',
  },
  {
    number: '04',
    title: 'Open Source',
    description:
      'Encourage students to explore GitHub, contribute to open-source projects and build their developer profiles.',
    icon: 'git-branch',
    variant: 'bordered',
    focusNote: 'Git workflows & public contributions',
  },
]
