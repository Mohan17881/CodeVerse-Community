import { STAY_CURRENT_CONTENT } from '../data/journey'
import { useReveal } from '../lib/useReveal'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

export function StayCurrentSection() {
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="stay-current"
      className={`scroll-reveal scroll-mt-20 border-b border-theme-border bg-theme-section py-12 transition-colors duration-200 sm:py-16 ${
        visible ? 'is-visible' : ''
      }`}
    >
      <Container>
        <SectionHeading
          label={STAY_CURRENT_CONTENT.label}
          heading={STAY_CURRENT_CONTENT.heading}
        />
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-theme-secondary">
          {STAY_CURRENT_CONTENT.text}
        </p>

        <ul className="mt-8 flex flex-wrap gap-2">
          {STAY_CURRENT_CONTENT.topics.map((topic) => (
            <li key={topic}>
              <span className="inline-flex min-h-[36px] items-center border border-ink bg-theme-card px-3.5 text-sm font-semibold text-theme-text dark:border-theme-border">
                {topic}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
