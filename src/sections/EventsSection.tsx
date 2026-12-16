import { useState } from 'react'
import { Calendar } from 'lucide-react'
import { EVENTS_HEADER } from '../data/events'
import {
  JOURNEY_STEPS,
  getJourneyStepName,
  getStepForCategory,
  type JourneyStepNumber,
} from '../data/journey'
import { useEvents } from '../lib/useEvents'
import { useReveal } from '../lib/useReveal'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

type StepFilter = 'All' | JourneyStepNumber

const STEP_FILTER_OPTIONS: { value: StepFilter; label: string }[] = [
  { value: 'All', label: 'All' },
  ...JOURNEY_STEPS.map((stepItem) => ({ value: stepItem.step as StepFilter, label: stepItem.name })),
]

export function EventsSection() {
  const { ref, visible } = useReveal<HTMLElement>()
  const { events } = useEvents()
  const [selectedStep, setSelectedStep] = useState<StepFilter>('All')

  const filteredEvents =
    selectedStep === 'All'
      ? events
      : events.filter((eventItem) => getStepForCategory(eventItem.category) === selectedStep)

  const activeStepLabel =
    selectedStep === 'All'
      ? 'All'
      : (STEP_FILTER_OPTIONS.find((option) => option.value === selectedStep)?.label ??
        getJourneyStepName(selectedStep))

  return (
    <section
      ref={ref}
      id="events"
      className={`scroll-reveal scroll-mt-20 border-b border-theme-border bg-theme-section py-16 transition-colors duration-200 sm:py-24 ${
        visible ? 'is-visible' : ''
      }`}
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading label={EVENTS_HEADER.label} heading={EVENTS_HEADER.heading} />

          {events.length >= 4 && (
            <div
              role="group"
              aria-label="Filter events by step"
              className="flex flex-wrap gap-2"
            >
              {STEP_FILTER_OPTIONS.map((option) => {
                const active = selectedStep === option.value
                return (
                  <button
                    key={option.label}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedStep(option.value)}
                    className={`min-h-[44px] border px-3.5 text-xs font-semibold uppercase tracking-[0.08em] transition-all duration-150 ${
                      active
                        ? 'neon-btn-primary border-ink bg-ink text-canvas dark:border-lime dark:bg-lime dark:text-ink'
                        : 'border-theme-border bg-theme-card text-theme-secondary hover:border-ink hover:text-theme-text dark:hover:border-lime'
                    }`}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {filteredEvents.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3">
            {filteredEvents.map((eventItem) => {
              const step = getStepForCategory(eventItem.category)
              return (
              <article
                key={eventItem.id}
                className="neon-card group flex flex-col justify-between border border-ink bg-theme-card dark:border-theme-border"
              >
                <div>
                  {eventItem.imageUrl ? (
                    <div className="aspect-[16/10] overflow-hidden border-b border-ink bg-ink/5 dark:border-theme-border dark:bg-theme-elevated">
                      <img
                        src={eventItem.imageUrl}
                        alt={eventItem.imageAlt || eventItem.title}
                        width={800}
                        height={500}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[16/10] items-center justify-between border-b border-ink bg-ink px-6 text-canvas dark:border-theme-border dark:bg-theme-elevated dark:text-theme-text">
                      <span className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-lime">
                        {eventItem.category}
                      </span>
                      <Calendar
                        className="neon-icon-glyph h-5 w-5 text-lime"
                        aria-hidden="true"
                      />
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="border border-ink bg-lime px-2.5 py-0.5 text-xs font-bold uppercase tracking-[0.08em] text-ink">
                        {eventItem.category}
                      </span>
                      <time className="text-xs font-semibold uppercase tracking-[0.1em] text-theme-secondary">
                        {eventItem.date}
                      </time>
                    </div>

                    {step !== null && (
                      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.1em] text-theme-secondary dark:text-lime">
                        Step {step} · {getJourneyStepName(step)}
                      </p>
                    )}

                    <h3
                      className={`${step !== null ? 'mt-2' : 'mt-4'} font-display text-2xl font-bold tracking-tight text-theme-text`}
                    >
                      {eventItem.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-theme-secondary">
                      {eventItem.description}
                    </p>
                  </div>
                </div>
              </article>
              )
            })}
          </div>
        ) : (
          <div className="neon-card group mt-10 grid grid-cols-1 gap-8 border border-ink bg-theme-card p-5 dark:border-theme-border min-[375px]:p-7 sm:mt-14 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3">
                <Calendar
                  className="neon-icon-glyph h-5 w-5 text-theme-text dark:text-lime"
                  aria-hidden="true"
                />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-theme-secondary">
                  {selectedStep === 'All'
                    ? 'Upcoming schedule'
                    : `Filter: ${activeStepLabel}`}
                </p>
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-theme-text sm:text-3xl">
                No upcoming events announced yet.
              </h3>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-theme-secondary">
                Event dates and registration links appear here only once they are confirmed. Join
                the community to hear when our first session opens.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              {selectedStep !== 'All' && (
                <Button variant="outline" onClick={() => setSelectedStep('All')}>
                  Show all steps
                </Button>
              )}
              <Button href="#join" variant="lime">
                <span>Stay updated</span>
                <span aria-hidden="true">↗</span>
              </Button>
            </div>
          </div>
        )}
      </Container>
    </section>
  )
}
