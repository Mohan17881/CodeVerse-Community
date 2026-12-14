import { useEffect, useState } from 'react'
import { EVENTS, type EventItem } from '../data/events'
import { fetchEvents } from './eventsApi'

/**
 * Confirmed events from GET /api/events. Falls back to the static EVENTS
 * list when the backend is offline, so the sections keep rendering.
 */
export function useEvents(): { events: EventItem[] } {
  const [events, setEvents] = useState<EventItem[]>(EVENTS)

  useEffect(() => {
    let cancelled = false
    fetchEvents()
      .then((fetched) => {
        if (!cancelled) setEvents(fetched)
      })
      .catch(() => {
        if (!cancelled) setEvents(EVENTS)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return { events }
}
