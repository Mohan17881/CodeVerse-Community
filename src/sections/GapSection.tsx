import { WHY_CONTENT } from '../data/journey'
import { useReveal } from '../lib/useReveal'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

const STATEMENT_CLASS =
  'font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] text-theme-text sm:text-4xl lg:text-5xl'

export function GapSection() {
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="why"
      className={`scroll-reveal scroll-mt-20 border-b border-theme-border bg-theme-section py-16 transition-colors duration-200 sm:py-24 ${
        visible ? 'is-visible' : ''
      }`}
    >
      <Container>
        <SectionHeading label={WHY_CONTENT.label} heading={WHY_CONTENT.statements[0]} />

        <div className="mt-10 border-t border-theme-border sm:mt-14">
          {WHY_CONTENT.statements.slice(1).map((statement) => (
            <p key={statement} className={`${STATEMENT_CLASS} border-b border-theme-border py-8 sm:py-10`}>
              {statement}
            </p>
          ))}
          <p className="pt-8 sm:pt-10">
            <span
              className={`${STATEMENT_CLASS} inline-block border border-ink bg-lime px-3 py-1 text-ink`}
            >
              {WHY_CONTENT.highlighted}
            </span>
          </p>
        </div>
      </Container>
    </section>
  )
}
