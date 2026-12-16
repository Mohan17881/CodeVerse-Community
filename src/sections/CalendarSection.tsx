import { useEffect, useMemo, useRef, useState } from 'react'
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Clock, MapPin } from 'lucide-react'
import {
  CALENDAR_HEADER,
  CATEGORY_COLOR_MAP,
  type EventCategory,
  type EventItem,
} from '../data/events'
import { useEvents } from '../lib/useEvents'
import { useReveal } from '../lib/useReveal'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const

const LEGEND_CATEGORIES: EventCategory[] = [
  'Technical Session',
  'Workshop',
  'Hackathon',
  'Open Source',
]

function toIsoDate(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, '0')
  const d = String(day).padStart(2, '0')
  return `${year}-${m}-${d}`
}

function formatMonthYear(year: number, monthIndex: number): string {
  return new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(
    new Date(year, monthIndex, 1),
  )
}

function formatFullDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number)
  if (!y || !m || !d) return isoDate
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(y, m - 1, d))
}

export function CalendarSection() {
  const { ref, visible } = useReveal<HTMLElement>()
  const { events } = useEvents()

  const today = useMemo(() => new Date(), [])
  const todayIso = useMemo(
    () => toIsoDate(today.getFullYear(), today.getMonth(), today.getDate()),
    [today],
  )

  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [selectedIso, setSelectedIso] = useState(todayIso)

  const eventsByDate = useMemo(() => {
    const map = new Map<string, EventItem[]>()
    for (const item of events) {
      const existing = map.get(item.date) ?? []
      existing.push(item)
      map.set(item.date, existing)
    }
    return map
  }, [events])

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay()
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
  const totalCells = Math.ceil((firstDayOfMonth + daysInMonth) / 7) * 7

  const monthPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-`
  const monthEventCount = useMemo(
    () => events.filter((eventItem) => eventItem.date.startsWith(monthPrefix)).length,
    [events, monthPrefix],
  )

  const selectedEvents = eventsByDate.get(selectedIso) ?? []

  const nextUpcomingEvent = useMemo(() => {
    const threshold = selectedIso > todayIso ? selectedIso : todayIso
    return (
      [...events]
        .sort((a, b) => a.date.localeCompare(b.date))
        .find(
          (eventItem) => eventItem.date >= threshold && eventItem.date !== selectedIso,
        ) ?? null
    )
  }, [events, selectedIso, todayIso])

  const handleJumpToEvent = (eventItem: EventItem) => {
    const [year, month] = eventItem.date.split('-').map(Number)
    if (year && month) {
      setViewYear(year)
      setViewMonth(month - 1)
    }
    setSelectedIso(eventItem.date)
  }

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1)
      setViewMonth(11)
    } else {
      setViewMonth((m) => m - 1)
    }
  }

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1)
      setViewMonth(0)
    } else {
      setViewMonth((m) => m + 1)
    }
  }

  const handleToday = () => {
    setViewYear(today.getFullYear())
    setViewMonth(today.getMonth())
    setSelectedIso(todayIso)
  }

  const hasJumpedToNextEventRef = useRef(false)

  useEffect(() => {
    if (hasJumpedToNextEventRef.current) return
    if (events.length === 0) return
    hasJumpedToNextEventRef.current = true

    if (eventsByDate.has(todayIso)) return

    const [nextEvent] = [...events]
      .sort((a, b) => a.date.localeCompare(b.date))
      .filter((eventItem) => eventItem.date > todayIso)
    if (!nextEvent) return

    handleJumpToEvent(nextEvent)
  }, [events, eventsByDate, todayIso])

  return (
    <section
      ref={ref}
      id="calendar"
      className={`scroll-reveal scroll-mt-20 bg-theme-main py-16 transition-colors duration-200 sm:py-24 ${
        visible ? 'is-visible' : ''
      }`}
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading label={CALENDAR_HEADER.label} heading={CALENDAR_HEADER.heading} />
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-theme-secondary">
            {monthEventCount === 0
              ? 'No confirmed events this month'
              : `${monthEventCount} scheduled ${monthEventCount === 1 ? 'event' : 'events'} this month`}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 lg:grid-cols-12 lg:items-start">
          <div className="neon-card border border-ink bg-theme-card dark:border-theme-border lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink px-4 py-4 dark:border-theme-border sm:px-6">
              <h3 className="font-display text-xl font-bold tracking-tight text-theme-text sm:text-2xl">
                {formatMonthYear(viewYear, viewMonth)}
              </h3>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToday}
                  className="neon-btn-primary inline-flex min-h-[44px] items-center border border-ink bg-lime px-3.5 font-display text-xs font-bold uppercase tracking-[0.08em] text-ink transition-all duration-150 hover:bg-lime-hover"
                >
                  Today
                </button>
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  aria-label="Previous month"
                  className="neon-icon-hover inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-theme-border-strong bg-theme-elevated text-theme-text transition-colors duration-150 hover:bg-ink hover:text-canvas dark:hover:border-lime dark:hover:bg-theme-card dark:hover:text-lime"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  aria-label="Next month"
                  className="neon-icon-hover inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-theme-border-strong bg-theme-elevated text-theme-text transition-colors duration-150 hover:bg-ink hover:text-canvas dark:hover:border-lime dark:hover:bg-theme-card dark:hover:text-lime"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 border-b border-theme-border bg-ink/[0.03] dark:bg-theme-elevated/60">
              {WEEKDAYS.map((day) => (
                <div
                  key={day}
                  className="py-2.5 text-center text-[11px] font-semibold uppercase tracking-[0.1em] text-theme-secondary sm:text-xs"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7">
              {Array.from({ length: totalCells }, (_, cellIndex) => {
                const dayNumber = cellIndex - firstDayOfMonth + 1
                const isCurrentMonthDay = dayNumber >= 1 && dayNumber <= daysInMonth
                const rightBorderClass =
                  (cellIndex + 1) % 7 !== 0 ? 'border-r border-theme-border' : ''
                const bottomBorderClass =
                  cellIndex < totalCells - 7 ? 'border-b border-theme-border' : ''

                if (!isCurrentMonthDay) {
                  return (
                    <div
                      key={`empty-${cellIndex}`}
                      aria-hidden="true"
                      className={`min-h-[48px] bg-ink/[0.02] dark:bg-theme-main/50 min-[375px]:min-h-[54px] sm:min-h-[72px] ${rightBorderClass} ${bottomBorderClass}`}
                    />
                  )
                }

                const iso = toIsoDate(viewYear, viewMonth, dayNumber)
                const dayEvents = eventsByDate.get(iso) ?? []
                const isToday = iso === todayIso
                const isSelected = iso === selectedIso

                return (
                  <button
                    key={iso}
                    type="button"
                    onClick={() => setSelectedIso(iso)}
                    aria-label={`${formatFullDate(iso)}${
                      dayEvents.length > 0
                        ? `, ${dayEvents.length} ${dayEvents.length === 1 ? 'event' : 'events'}: ${
                            dayEvents[0].title
                          }${dayEvents[0].time ? ` at ${dayEvents[0].time}` : ''}`
                        : ', no scheduled events'
                    }`}
                    aria-pressed={isSelected}
                    className={`group relative flex min-h-[48px] flex-col justify-between p-1.5 text-left transition-colors duration-150 min-[375px]:min-h-[54px] sm:min-h-[72px] sm:p-2.5 ${rightBorderClass} ${bottomBorderClass} ${
                      isSelected
                        ? 'bg-ink text-canvas dark:bg-lime dark:text-ink'
                        : isToday
                          ? 'bg-lime/35 text-theme-text hover:bg-lime/55 dark:bg-lime/20 dark:hover:bg-lime/30'
                          : 'bg-theme-card text-theme-text hover:bg-ink/[0.05] dark:hover:bg-theme-elevated'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-1">
                      <span
                        className={`font-display text-xs font-bold sm:text-sm ${
                          isSelected ? 'text-canvas dark:text-ink' : 'text-theme-text'
                        }`}
                      >
                        {dayNumber}
                      </span>
                      {isToday && (
                        <span
                          className={`hidden border px-1 text-[9px] font-bold uppercase tracking-[0.06em] sm:inline-block ${
                            isSelected
                              ? 'border-lime bg-lime text-ink dark:border-ink dark:bg-ink dark:text-lime'
                              : 'border-ink bg-lime text-ink'
                          }`}
                        >
                          Today
                        </span>
                      )}
                    </div>

                    {dayEvents.length > 0 && (
                      <div className="mt-1 space-y-0.5" aria-hidden="true">
                        {dayEvents.slice(0, 2).map((ev) => (
                          <span
                            key={ev.id}
                            className="block truncate text-[9px] font-semibold leading-tight sm:text-[10px]"
                          >
                            {ev.time ? `${ev.title} · ${ev.time}` : ev.title}
                          </span>
                        ))}
                        {dayEvents.length > 2 && (
                          <span className="block text-[9px] font-semibold leading-tight sm:text-[10px]">
                            +{dayEvents.length - 2} more
                          </span>
                        )}
                      </div>
                    )}

                    {dayEvents.length > 0 && (
                      <div className="mt-1 flex flex-wrap gap-1" aria-hidden="true">
                        {dayEvents.slice(0, 3).map((ev) => (
                          <span
                            key={ev.id}
                            className={`h-2 w-2 ${
                              isSelected && ev.category === 'Hackathon'
                                ? 'border border-canvas bg-canvas dark:border-ink dark:bg-ink'
                                : CATEGORY_COLOR_MAP[ev.category].dotClass
                            }`}
                          />
                        ))}
                        {dayEvents.length > 3 && (
                          <span className="text-[10px] font-bold leading-none">
                            +{dayEvents.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-theme-border px-4 py-3 sm:px-6">
              {LEGEND_CATEGORIES.map((category) => (
                <div key={category} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`inline-block h-2.5 w-2.5 ${CATEGORY_COLOR_MAP[category].dotClass}`}
                  />
                  <span className="text-xs font-medium text-theme-secondary">
                    {CATEGORY_COLOR_MAP[category].label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <aside
            aria-label="Selected date schedule"
            className="neon-card group border border-ink bg-theme-card p-5 dark:border-theme-border min-[375px]:p-6 sm:p-7 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-3 border-b border-theme-border pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-theme-secondary">
                  Selected date
                </p>
                <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-theme-text sm:text-xl">
                  {formatFullDate(selectedIso)}
                </h3>
              </div>
              <CalendarIcon
                className="neon-icon-glyph h-5 w-5 shrink-0 text-theme-text dark:text-lime"
                aria-hidden="true"
              />
            </div>

            {selectedEvents.length > 0 ? (
              <ul className="mt-5 space-y-4">
                {selectedEvents.map((eventItem) => (
                  <li
                    key={eventItem.id}
                    className="border border-ink p-4 dark:border-theme-border dark:bg-theme-elevated"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`border px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] ${CATEGORY_COLOR_MAP[eventItem.category].badgeClass}`}
                      >
                        {eventItem.category}
                      </span>
                      {eventItem.isDemo && (
                        <span className="border border-theme-border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-theme-secondary">
                          Demo
                        </span>
                      )}
                    </div>

                    <h4 className="mt-3 font-display text-lg font-bold tracking-tight text-theme-text">
                      {eventItem.title}
                    </h4>

                    {(eventItem.time || eventItem.location) && (
                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-theme-secondary">
                        {eventItem.time && (
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{eventItem.time}</span>
                          </span>
                        )}
                        {eventItem.location && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{eventItem.location}</span>
                          </span>
                        )}
                      </div>
                    )}

                    <p className="mt-3 text-sm leading-relaxed text-theme-secondary">
                      {eventItem.description}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-6">
                <p className="font-display text-lg font-bold tracking-tight text-theme-text">
                  No events scheduled for this date.
                </p>
                {nextUpcomingEvent ? (
                  <div className="mt-5 border border-ink p-4 dark:border-theme-border dark:bg-theme-elevated">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-theme-secondary">
                      Next upcoming event
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`border px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.08em] ${CATEGORY_COLOR_MAP[nextUpcomingEvent.category].badgeClass}`}
                      >
                        {nextUpcomingEvent.category}
                      </span>
                      {nextUpcomingEvent.isDemo && (
                        <span className="border border-theme-border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-theme-secondary">
                          Demo
                        </span>
                      )}
                    </div>

                    <h4 className="mt-3 font-display text-lg font-bold tracking-tight text-theme-text">
                      {nextUpcomingEvent.title}
                    </h4>

                    <div className="mt-2 space-y-1 text-xs font-medium text-theme-secondary">
                      <p className="flex items-center gap-1.5">
                        <CalendarIcon
                          className="neon-icon-glyph h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{formatFullDate(nextUpcomingEvent.date)}</span>
                      </p>
                      {nextUpcomingEvent.time && (
                        <p className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{nextUpcomingEvent.time}</span>
                        </p>
                      )}
                      {nextUpcomingEvent.location && (
                        <p className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{nextUpcomingEvent.location}</span>
                        </p>
                      )}
                    </div>

                    {nextUpcomingEvent.description && (
                      <p className="mt-3 text-sm leading-relaxed text-theme-secondary">
                        {nextUpcomingEvent.description}
                      </p>
                    )}

                    <div className="mt-4">
                      <Button
                        variant="dark"
                        className="w-full"
                        onClick={() => handleJumpToEvent(nextUpcomingEvent)}
                      >
                        <span>Jump to event date</span>
                        <span aria-hidden="true">↗</span>
                        <span className="sr-only">
                          {' '}
                          (shows {formatFullDate(nextUpcomingEvent.date)} on the calendar)
                        </span>
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="mt-2 text-sm leading-relaxed text-theme-secondary">
                      Upcoming workshops, hackathons, competitions, and technical sessions will
                      appear on the calendar once confirmed.
                    </p>
                    <div className="mt-6">
                      <Button href="#join" variant="lime" className="w-full sm:w-auto">
                        <span>Get notified via Join</span>
                        <span aria-hidden="true">↗</span>
                      </Button>
                    </div>
                  </>
                )}
              </div>
            )}
          </aside>
        </div>
      </Container>
    </section>
  )
}
