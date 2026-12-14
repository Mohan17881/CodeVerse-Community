import { ABOUT_CONTENT } from '../data/site'
import { useReveal } from '../lib/useReveal'
import { Container } from '../components/ui/Container'
import { InitiatorProfileCard } from '../components/ui/InitiatorProfileCard'
import { SectionHeading } from '../components/ui/SectionHeading'

export function AboutSection() {
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="about"
      aria-labelledby="about-heading"
      className={`scroll-reveal scroll-mt-20 border-b border-theme-border bg-theme-section py-16 transition-colors duration-200 sm:py-24 ${
        visible ? 'is-visible' : ''
      }`}
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading label={ABOUT_CONTENT.label} heading={ABOUT_CONTENT.heading} />
            <p
              id="about-heading"
              className="mt-6 max-w-xl text-lg leading-relaxed text-theme-secondary sm:text-xl"
            >
              {ABOUT_CONTENT.description}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="border-t border-theme-border-strong">
              {ABOUT_CONTENT.principles.map((principle, index) => (
                <div
                  key={principle.title}
                  className="grid grid-cols-1 gap-2 border-b border-theme-border py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <div className="flex items-baseline gap-3 sm:col-span-5">
                    <span className="font-display text-xs font-semibold tracking-[0.14em] text-theme-secondary">
                      0{index + 1}
                    </span>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-theme-text">
                      {principle.title}
                    </h3>
                  </div>
                  <p className="text-base leading-relaxed text-theme-secondary sm:col-span-7">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <InitiatorProfileCard />
      </Container>
    </section>
  )
}
