import { HERO_CONTENT } from '../data/site'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { HolographicHeroCard } from '../components/ui/HolographicHeroCard'

export function HomeHero() {
  return (
    <section
      id="home"
      aria-label="Home"
      className="scroll-mt-20 border-b border-theme-border bg-theme-main pt-10 transition-colors duration-200 sm:pt-14 lg:pt-20"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 pb-12 sm:pb-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="hero-reveal mb-6 flex items-center gap-3 sm:mb-7">
              <span
                aria-hidden="true"
                className="inline-block h-2.5 w-2.5 shrink-0 border border-theme-border-strong bg-lime"
              />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-theme-secondary sm:text-[13px]">
                {HERO_CONTENT.eyebrow}
              </p>
            </div>

            <h1 className="max-w-[14ch] font-display text-[clamp(2.1rem,5.4vw,4.75rem)] font-bold leading-[1.03] tracking-[-0.035em] text-theme-text">
              <span className="hero-reveal hero-delay-1 block">{HERO_CONTENT.headlineTop}</span>
              <span className="hero-reveal hero-delay-1 block">{HERO_CONTENT.headlineMiddle}</span>
              <span className="hero-reveal hero-delay-2 mt-2 inline-block border border-ink bg-lime px-2.5 py-0.5 text-ink sm:mt-3 sm:px-4 sm:py-1">
                {HERO_CONTENT.headlineAccent}
              </span>
            </h1>

            <p className="hero-reveal hero-delay-3 mt-7 max-w-xl text-lg leading-relaxed text-theme-secondary sm:mt-8 sm:text-xl">
              {HERO_CONTENT.description}
            </p>

            <div className="hero-reveal hero-delay-3 mt-8 flex flex-wrap items-center gap-5 sm:gap-7">
              <Button href="#join" variant="lime" className="group">
                <span>{HERO_CONTENT.primaryCta}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </Button>

              <Button href="#events" variant="ghost-link" className="group">
                <span>{HERO_CONTENT.secondaryCta}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-150 group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </Button>
            </div>
          </div>

          <div className="hero-reveal hero-delay-2 lg:col-span-5">
            <HolographicHeroCard />
          </div>
        </div>

        <div className="border-t border-theme-border">
          <div className="grid grid-cols-1 gap-3 py-7 sm:grid-cols-3 sm:gap-6 sm:py-9">
            {HERO_CONTENT.identityWords.map((word, index) => {
              const alignmentClass =
                index === 1 ? 'sm:text-center' : index === 2 ? 'sm:text-right' : 'sm:text-left'
              return (
                <p
                  key={word}
                  className={`font-display text-4xl font-bold leading-none tracking-[-0.04em] text-theme-text sm:text-5xl md:text-6xl lg:text-7xl ${alignmentClass}`}
                >
                  {word}
                </p>
              )
            })}
          </div>

          <div className="flex flex-col gap-2 border-t border-theme-border py-4 text-xs font-medium uppercase tracking-[0.12em] text-theme-secondary sm:flex-row sm:items-center sm:justify-between sm:text-sm">
            <p>{HERO_CONTENT.identityCaption}</p>
            <p className="normal-case tracking-normal">
              Build. Learn. Ship. Together.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
