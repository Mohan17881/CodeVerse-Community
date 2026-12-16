import { GitBranch, Terminal, Users, Wrench } from 'lucide-react'
import {
  JOURNEY_HEADER,
  JOURNEY_STEPS,
  type JourneyIconName,
} from '../data/journey'
import { useReveal } from '../lib/useReveal'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

function JourneyIcon({ name, className }: { name: JourneyIconName; className: string }) {
  switch (name) {
    case 'terminal':
      return <Terminal className={className} aria-hidden="true" />
    case 'wrench':
      return <Wrench className={className} aria-hidden="true" />
    case 'users':
      return <Users className={className} aria-hidden="true" />
    case 'git-branch':
      return <GitBranch className={className} aria-hidden="true" />
  }
}

export function JourneySection() {
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="journey"
      className={`scroll-reveal scroll-mt-20 border-b border-theme-border bg-theme-main py-16 transition-colors duration-200 sm:py-24 ${
        visible ? 'is-visible' : ''
      }`}
    >
      <Container>
        <SectionHeading label={JOURNEY_HEADER.label} heading={JOURNEY_HEADER.heading} />
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-theme-secondary sm:text-xl">
          {JOURNEY_HEADER.intro}
        </p>

        <ol className="mt-10 grid grid-cols-1 gap-10 sm:mt-14 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-7">
          {JOURNEY_STEPS.map((stepItem, index) => {
            const isLast = index === JOURNEY_STEPS.length - 1
            return (
              <li key={stepItem.step} className="relative">
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-full z-10 -translate-x-1/2 translate-y-1.5 font-display text-xl font-bold leading-none text-theme-secondary lg:left-full lg:top-1/2 lg:translate-y-[-50%]"
                  >
                    <span className="lg:hidden">↓</span>
                    <span className="hidden lg:inline">→</span>
                  </span>
                )}

                <article className="neon-card flex h-full flex-col border border-ink bg-theme-card p-5 transition-all duration-200 hover:-translate-y-0.5 dark:border-theme-border min-[375px]:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-theme-secondary">
                      Step {stepItem.step}
                    </p>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-ink bg-lime text-ink dark:border-lime">
                      <JourneyIcon name={stepItem.icon} className="h-5 w-5" />
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-theme-text">
                    {stepItem.name}
                  </h3>
                  <p className="mt-2 text-base italic text-theme-secondary">
                    “{stepItem.kidLine}”
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-theme-secondary">
                    {stepItem.description}
                  </p>

                  <div className="mt-auto">
                    <div className="mt-7 border-t border-theme-border pt-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-theme-secondary">
                        You leave with
                      </p>
                      <p className="mt-1.5 font-display text-base font-bold tracking-tight text-theme-text">
                        {stepItem.outcome}
                      </p>
                    </div>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-theme-secondary dark:text-lime">
                      {stepItem.formatTag}
                    </p>
                  </div>
                </article>
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}
