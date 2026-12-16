export type EventCategory =
  | 'Workshop'
  | 'Hackathon'
  | 'Competition'
  | 'Technical Session'
  | 'Webinar'
  | 'Community Meetup'
  | 'Open Source'

export interface EventItem {
  id: string
  title: string
  /** ISO date string in YYYY-MM-DD format so calendar matching stays exact. */
  date: string
  time?: string
  location?: string
  category: EventCategory
  description: string
  registrationUrl?: string
  imageUrl?: string
  imageAlt?: string
  isDemo?: boolean
}

export const EVENTS_HEADER = {
  label: '05 / EVENTS',
  heading: 'What is coming up, step by step.',
} as const

export const CALENDAR_HEADER = {
  label: '06 / CALENDAR',
  heading: 'Monthly community schedule.',
} as const

export const EVENT_CATEGORIES: EventCategory[] = [
  'Workshop',
  'Hackathon',
  'Competition',
  'Technical Session',
  'Webinar',
  'Community Meetup',
  'Open Source',
]

export const CATEGORY_COLOR_MAP: Record<
  EventCategory,
  { dotClass: string; badgeClass: string; label: string }
> = {
  Workshop: {
    dotClass: 'bg-lime border border-ink',
    badgeClass:
      'bg-lime/40 border-ink text-ink dark:border-lime/60 dark:bg-lime/20 dark:text-lime',
    label: 'Workshops',
  },
  Hackathon: {
    dotClass: 'bg-ink dark:bg-theme-text',
    badgeClass:
      'bg-ink text-canvas border-ink dark:border-theme-border dark:bg-theme-elevated dark:text-theme-text',
    label: 'Hackathons',
  },
  Competition: {
    dotClass: 'bg-teal-700',
    badgeClass:
      'bg-teal-100 border-teal-800 text-teal-950 dark:border-lime/50 dark:bg-theme-elevated dark:text-theme-text',
    label: 'Competitions',
  },
  'Technical Session': {
    dotClass: 'bg-blue-700',
    badgeClass:
      'bg-blue-100 border-blue-800 text-blue-950 dark:border-theme-border dark:bg-theme-elevated dark:text-theme-text',
    label: 'Technical Sessions',
  },
  Webinar: {
    dotClass: 'bg-amber-600',
    badgeClass:
      'bg-amber-100 border-amber-800 text-amber-950 dark:border-amber-500/50 dark:bg-theme-elevated dark:text-amber-200',
    label: 'Webinars',
  },
  'Community Meetup': {
    dotClass: 'bg-stone-600 dark:bg-zinc-400',
    badgeClass:
      'bg-stone-200 border-stone-700 text-ink dark:border-theme-border dark:bg-theme-elevated dark:text-theme-text',
    label: 'Community Meetups',
  },
  'Open Source': {
    dotClass: 'bg-violet-600',
    badgeClass:
      'bg-violet-100 border-violet-800 text-violet-950 dark:border-violet-500/50 dark:bg-violet-950/40 dark:text-violet-200',
    label: 'Open Source',
  },
}

// TODO: Add real upcoming events with ISO YYYY-MM-DD dates and verified registration URLs.
export const EVENTS: EventItem[] = []
