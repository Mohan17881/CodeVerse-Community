import { EVENT_CATEGORIES, type EventCategory, type EventItem } from '../data/events'

interface ApiEventRow {
  id?: number | string
  title?: string
  category?: string
  event_date?: string
  date?: string
  event_time?: string | null
  time?: string | null
  description?: string | null
  registration_link?: string | null
  registrationUrl?: string | null
  image_url?: string | null
  imageUrl?: string | null
}

function toEventCategory(value: unknown): EventCategory {
  // DB categories are free text; the UI colour map is keyed by known categories.
  return (EVENT_CATEGORIES as string[]).includes(String(value))
    ? (value as EventCategory)
    : 'Technical Session'
}

function mapEventRow(row: ApiEventRow): EventItem | null {
  const dateValue = (row.event_date ?? row.date ?? '').slice(0, 10)
  if (!row.title || !dateValue) return null
  return {
    id: String(row.id ?? `${dateValue}-${row.title}`),
    title: row.title,
    date: dateValue,
    time: row.event_time ?? row.time ?? undefined,
    category: toEventCategory(row.category),
    description: row.description ?? '',
    registrationUrl: row.registration_link ?? row.registrationUrl ?? undefined,
    imageUrl: row.image_url?.trim() || row.imageUrl?.trim() || undefined,
  }
}

export async function fetchEvents(): Promise<EventItem[]> {
  const response = await fetch('/api/events')
  if (!response.ok) {
    throw new Error(`Failed to load events (${response.status}).`)
  }
  const data: unknown = await response.json()
  const rows: ApiEventRow[] = Array.isArray(data)
    ? data
    : Array.isArray((data as { events?: unknown })?.events)
      ? ((data as { events: ApiEventRow[] }).events)
      : []
  return rows
    .map(mapEventRow)
    .filter((item): item is EventItem => item !== null)
}
