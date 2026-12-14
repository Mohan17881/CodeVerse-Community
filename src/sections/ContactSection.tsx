import { Mail } from 'lucide-react'
import { ABOUT_CONTENT, CONTACT_CONTENT } from '../data/site'
import { SITE_META } from '../lib/constants'
import { useReveal } from '../lib/useReveal'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

export function ContactSection() {
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="contact"
      className={`scroll-reveal scroll-mt-20 border-t border-theme-border bg-theme-section py-16 transition-colors duration-200 sm:py-24 ${
        visible ? 'is-visible' : ''
      }`}
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeading label={CONTACT_CONTENT.label} heading={CONTACT_CONTENT.heading} />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-theme-secondary sm:text-xl">
              {CONTACT_CONTENT.description}
            </p>
          </div>

          <div className="neon-card border border-ink bg-theme-card p-5 dark:border-theme-border min-[375px]:p-6 sm:p-8 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-theme-secondary">
              Direct Contact
            </p>
            <p className="mt-2 font-display text-xl font-bold tracking-tight text-theme-text">
              {ABOUT_CONTENT.initiator.name}
            </p>
            <p className="mt-1 text-sm text-theme-secondary">{ABOUT_CONTENT.initiator.role}</p>

            <div className="mt-5">
              <Button href={`mailto:${SITE_META.email}`} variant="dark" className="w-full sm:w-auto">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="break-all">{SITE_META.email}</span>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
