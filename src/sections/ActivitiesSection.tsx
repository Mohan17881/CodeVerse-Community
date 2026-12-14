import { GitBranch, Terminal, Trophy, Wrench } from 'lucide-react'
import {
  ACTIVITIES,
  ACTIVITIES_HEADER,
  type ActivityIconName,
  type ActivityVariant,
} from '../data/activities'
import { useReveal } from '../lib/useReveal'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

function ActivityIcon({ name, className }: { name: ActivityIconName; className: string }) {
  switch (name) {
    case 'terminal':
      return <Terminal className={className} aria-hidden="true" />
    case 'wrench':
      return <Wrench className={className} aria-hidden="true" />
    case 'trophy':
      return <Trophy className={className} aria-hidden="true" />
    case 'git-branch':
      return <GitBranch className={className} aria-hidden="true" />
  }
}

const VARIANT_CLASSES: Record<
  ActivityVariant,
  { wrapper: string; number: string; title: string; body: string; note: string; iconBox: string }
> = {
  'light-wide': {
    wrapper:
      'neon-card group lg:col-span-7 border border-ink bg-theme-card p-5 min-[375px]:p-7 sm:p-9 transition-all duration-200 hover:-translate-y-0.5 dark:border-theme-border',
    number: 'text-theme-secondary',
    title: 'text-theme-text',
    body: 'text-theme-secondary',
    note: 'border-t border-theme-border text-theme-secondary',
    iconBox:
      'neon-icon-glyph border border-ink bg-lime text-ink',
  },
  dark: {
    wrapper:
      'neon-card group lg:col-span-5 border border-ink bg-ink p-5 min-[375px]:p-7 sm:p-9 text-canvas transition-all duration-200 hover:-translate-y-0.5 dark:border-theme-border dark:bg-theme-elevated dark:text-theme-text',
    number: 'text-lime',
    title: 'text-canvas dark:text-theme-text',
    body: 'text-muted-light dark:text-theme-secondary',
    note: 'border-t border-white/15 text-lime dark:border-theme-border dark:text-lime',
    iconBox:
      'neon-icon-glyph border border-lime bg-ink text-lime dark:bg-theme-card',
  },
  lime: {
    wrapper:
      'neon-card group lg:col-span-5 border border-ink bg-lime p-5 min-[375px]:p-7 sm:p-9 text-ink transition-all duration-200 hover:-translate-y-0.5 dark:border-lime/70 dark:bg-theme-card dark:text-theme-text',
    number: 'text-ink dark:text-lime',
    title: 'text-ink dark:text-theme-text',
    body: 'text-ink dark:text-theme-secondary',
    note: 'border-t border-ink/25 text-ink dark:border-theme-border dark:text-lime',
    iconBox:
      'neon-icon-glyph border border-ink bg-canvas text-ink dark:border-lime dark:bg-lime dark:text-[#09090F]',
  },
  bordered: {
    wrapper:
      'neon-card group lg:col-span-7 border border-theme-border border-l-4 border-l-ink bg-theme-card p-5 min-[375px]:p-7 sm:p-9 transition-all duration-200 hover:border-ink dark:border-l-lime dark:hover:border-lime/70',
    number: 'text-theme-secondary',
    title: 'text-theme-text',
    body: 'text-theme-secondary',
    note: 'border-t border-theme-border text-theme-secondary',
    iconBox:
      'neon-icon-glyph border border-ink bg-ink text-canvas dark:border-theme-border dark:bg-theme-elevated dark:text-lime',
  },
}

export function ActivitiesSection() {
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="pillars"
      className={`scroll-reveal scroll-mt-20 border-b border-theme-border bg-theme-main py-16 transition-colors duration-200 sm:py-24 ${
        visible ? 'is-visible' : ''
      }`}
    >
      <Container>
        <SectionHeading label={ACTIVITIES_HEADER.label} heading={ACTIVITIES_HEADER.heading} />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 lg:grid-cols-12 lg:gap-6">
          {ACTIVITIES.map((activity) => {
            const styles = VARIANT_CLASSES[activity.variant]
            return (
              <article key={activity.number} className={`flex flex-col justify-between ${styles.wrapper}`}>
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`font-display text-sm font-bold tracking-[0.14em] ${styles.number}`}
                    >
                      {activity.number}
                    </span>
                    <span className={`inline-flex h-10 w-10 items-center justify-center ${styles.iconBox}`}>
                      <ActivityIcon name={activity.icon} className="h-5 w-5" />
                    </span>
                  </div>

                  <h3
                    className={`mt-6 font-display text-2xl font-bold tracking-tight sm:text-3xl ${styles.title}`}
                  >
                    {activity.title}
                  </h3>
                  <p className={`mt-3 max-w-xl text-base leading-relaxed ${styles.body}`}>
                    {activity.description}
                  </p>
                </div>

                <p className={`mt-7 pt-4 text-xs font-semibold uppercase tracking-[0.12em] ${styles.note}`}>
                  {activity.focusNote}
                </p>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
