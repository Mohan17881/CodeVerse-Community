import { AUDIENCE_CONTENT, START_STEP_EVENT } from '../data/journey'
import { useReveal } from '../lib/useReveal'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

export function AudienceSection() {
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="audience"
      className={`scroll-reveal scroll-mt-20 border-b border-theme-border bg-theme-main py-16 transition-colors duration-200 sm:py-24 ${
        visible ? 'is-visible' : ''
      }`}
    >
      <Container>
        <SectionHeading label={AUDIENCE_CONTENT.label} heading={AUDIENCE_CONTENT.heading} />

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCE_CONTENT.cards.map((card) => (
            <a
              key={card.startStep}
              href="#join"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent(START_STEP_EVENT, { detail: card.startStep }),
                )
              }
              className="neon-card group flex flex-col border border-ink bg-theme-card p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-lime dark:border-theme-border motion-reduce:hover:translate-y-0"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-theme-secondary dark:text-lime">
                {card.stepLabel}
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-theme-text">
                {card.title}
              </h3>
              <p className="mt-3 flex-1 text-base leading-relaxed text-theme-secondary">
                {card.text}
              </p>
              <p className="mt-6 inline-flex items-center gap-1.5 font-display text-sm font-bold tracking-tight text-theme-text">
                <span>Pick this step</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:-translate-y-0"
                >
                  ↗
                </span>
              </p>
            </a>
          ))}
        </div>
      </Container>
    </section>
  )
}
