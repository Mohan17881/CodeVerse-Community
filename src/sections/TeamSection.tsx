import { TEAM_CONTENT } from '../data/site'
import { useReveal } from '../lib/useReveal'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { InitiatorProfileCard } from '../components/ui/InitiatorProfileCard'
import { SectionHeading } from '../components/ui/SectionHeading'

export function TeamSection() {
  const { ref, visible } = useReveal<HTMLElement>()
  const facultyCoordinator = TEAM_CONTENT.facultyCoordinator

  return (
    <section
      ref={ref}
      id="team"
      className={`scroll-reveal scroll-mt-20 border-b border-theme-border bg-theme-section py-16 transition-colors duration-200 sm:py-24 ${
        visible ? 'is-visible' : ''
      }`}
    >
      <Container>
        <SectionHeading label={TEAM_CONTENT.label} heading={TEAM_CONTENT.heading} />
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-theme-secondary sm:text-xl">
          {TEAM_CONTENT.description}
        </p>

        <InitiatorProfileCard />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2">
          {facultyCoordinator.name ? (
            <article className="neon-card flex flex-col border border-ink bg-theme-card p-6 dark:border-theme-border">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-theme-secondary">
                Faculty coordinator
              </p>
              <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-theme-text">
                {facultyCoordinator.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-theme-secondary">
                {facultyCoordinator.designation}
              </p>
            </article>
          ) : (
            <article className="flex flex-col border border-dashed border-ink/40 bg-theme-card p-6 dark:border-theme-border">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-theme-secondary">
                Faculty coordinator
              </p>
              <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-theme-text">
                To be announced
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-theme-secondary">
                Faculty mentor and college backing will be listed here.
              </p>
            </article>
          )}

          <article className="neon-card flex flex-col border border-ink bg-theme-card p-6 dark:border-theme-border">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-theme-secondary">
              Core team
            </p>
            <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-theme-text">
              Founding team: open
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-theme-secondary">
              We are looking for students who want to help run sessions, workshops and hackathons.
            </p>
            <div className="mt-6">
              <Button href="#join" variant="dark">
                <span>Apply to join</span>
                <span aria-hidden="true">↗</span>
              </Button>
            </div>
          </article>
        </div>
      </Container>
    </section>
  )
}
