export type EventCategory =
  | 'Workshop'
  | 'Hackathon'
  | 'Competition'
  | 'Technical Session'
  | 'Webinar'
  | 'Community Meetup'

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
  label: '03 / EVENTS',
  heading: 'Where ideas turn into action.',
} as const

export const CALENDAR_HEADER = {
  label: '04 / CALENDAR',
  heading: 'Monthly community schedule.',
} as const

export const EVENT_CATEGORIES: EventCategory[] = [
  'Workshop',
  'Hackathon',
  'Competition',
  'Technical Session',
  'Webinar',
  'Community Meetup',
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
}

// TODO: Add real upcoming events with ISO YYYY-MM-DD dates and verified registration URLs.
export const EVENTS: EventItem[] = []
