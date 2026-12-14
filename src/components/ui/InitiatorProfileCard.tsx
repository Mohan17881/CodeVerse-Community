import { useEffect, useRef, type PointerEvent } from 'react'
import { Code2, Globe, Mail } from 'lucide-react'
import { ABOUT_CONTENT } from '../../data/site'
import { BRAND_ASSETS } from '../../lib/constants'

function ProfileLinkIcon({ label }: { label: string }) {
  const lower = label.toLowerCase()
  if (lower.includes('github')) {
    return <Code2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
  }
  if (lower.includes('linkedin')) {
    return <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
  }
  return <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
}

export function InitiatorProfileCard() {
  const cardRef = useRef<HTMLElement | null>(null)
  const rafRef = useRef<number | null>(null)
  const interactiveRef = useRef(false)

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncCapabilities = () => {
      interactiveRef.current = finePointerQuery.matches && !reducedMotionQuery.matches
      if (!interactiveRef.current && cardRef.current) {
        cardRef.current.style.setProperty('--irx', '0deg')
        cardRef.current.style.setProperty('--iry', '0deg')
        cardRef.current.dataset.hovering = 'false'
      }
    }

    syncCapabilities()
    finePointerQuery.addEventListener('change', syncCapabilities)
    reducedMotionQuery.addEventListener('change', syncCapabilities)

    return () => {
      finePointerQuery.removeEventListener('change', syncCapabilities)
      reducedMotionQuery.removeEventListener('change', syncCapabilities)
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!interactiveRef.current || !cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
    }

    rafRef.current = requestAnimationFrame(() => {
      const node = cardRef.current
      if (!node) return
      node.dataset.hovering = 'true'
      node.style.setProperty('--irx', `${(-py * 5.5).toFixed(2)}deg`)
      node.style.setProperty('--iry', `${(px * 7).toFixed(2)}deg`)
    })
  }

  const handlePointerLeave = () => {
    if (!cardRef.current) return
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    cardRef.current.dataset.hovering = 'false'
    cardRef.current.style.setProperty('--irx', '0deg')
    cardRef.current.style.setProperty('--iry', '0deg')
  }

  return (
    <div className="initiator-card-stage mt-14 sm:mt-16">
      <article
        ref={cardRef}
        data-hovering="false"
        aria-label="Community Initiator Profile"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="initiator-card neon-card group/card relative border border-theme-border bg-theme-card p-5 transition-all duration-200 hover:border-ink dark:hover:border-lime/70 min-[375px]:p-6 sm:p-8 lg:p-10"
      >
        {/* Swiss editorial corner registration ticks */}
        <span aria-hidden="true" className="initiator-corner initiator-corner-tl" />
        <span aria-hidden="true" className="initiator-corner initiator-corner-tr" />
        <span aria-hidden="true" className="initiator-corner initiator-corner-bl" />
        <span aria-hidden="true" className="initiator-corner initiator-corner-br" />

        <div className="relative z-10 flex flex-col items-start gap-6 md:flex-row md:items-center md:gap-10">
          <div className="relative shrink-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-x-1.5 translate-y-1.5 border border-ink bg-lime transition-transform duration-300 ease-out group-hover/card:translate-x-2.5 group-hover/card:translate-y-2.5 dark:border-lime motion-reduce:group-hover/card:translate-x-1.5 motion-reduce:group-hover/card:translate-y-1.5"
            />
            {ABOUT_CONTENT.initiator.photoUrl ? (
              <div className="relative h-36 w-36 overflow-hidden border border-ink bg-theme-elevated dark:border-theme-border sm:h-[180px] sm:w-[180px]">
                <img
                  src={ABOUT_CONTENT.initiator.photoUrl}
                  alt={ABOUT_CONTENT.initiator.name}
                  width={748}
                  height={748}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover/card:scale-[1.06] motion-reduce:group-hover/card:scale-100"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-lime transition-transform duration-300 ease-out group-hover/card:scale-x-100 motion-reduce:transition-none"
                />
              </div>
            ) : (
              <div
                aria-label="Founder photograph placeholder"
                className="relative flex h-36 w-36 flex-col items-center justify-center border border-dashed border-ink/40 bg-theme-elevated p-3 text-center dark:border-theme-border sm:h-[180px] sm:w-[180px]"
              >
                <img
                  src={BRAND_ASSETS.symbol}
                  alt=""
                  aria-hidden="true"
                  width={512}
                  height={512}
                  loading="lazy"
                  className="h-9 w-9 object-contain opacity-65"
                />
                <span className="mt-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-theme-secondary">
                  [Photo pending]
                </span>
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 shrink-0 border border-theme-border-strong bg-lime transition-transform duration-200 group-hover/card:scale-125"
              />
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-theme-secondary">
                {ABOUT_CONTENT.initiator.role}
              </p>
            </div>

            <h3 className="mt-3 font-display text-xl font-bold leading-snug tracking-tight text-theme-text min-[375px]:text-2xl sm:text-3xl">
              &ldquo;{ABOUT_CONTENT.initiator.quote}&rdquo;
            </h3>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              <p className="inline-block border border-ink bg-lime px-3 py-1 font-display text-sm font-bold tracking-tight text-ink sm:text-base">
                {ABOUT_CONTENT.initiator.motto}
              </p>
              <p className="font-display text-base font-bold tracking-tight text-theme-text sm:text-lg">
                {ABOUT_CONTENT.initiator.name}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-theme-border pt-5">
              {ABOUT_CONTENT.initiator.links.map((link) => {
                const isExternal = link.href.startsWith('http')
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="neon-icon-hover group/link inline-flex min-h-[44px] max-w-full items-center gap-2 border border-ink/25 bg-theme-elevated px-3.5 py-2 text-xs font-semibold tracking-tight text-theme-text transition-all duration-150 hover:-translate-y-0.5 hover:border-ink hover:bg-lime hover:text-ink dark:border-theme-border dark:hover:border-lime dark:hover:bg-lime dark:hover:text-ink motion-reduce:hover:translate-y-0"
                  >
                    <ProfileLinkIcon label={link.label} />
                    <span className="truncate">{link.label}</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:group-hover/link:translate-x-0 motion-reduce:group-hover/link:translate-y-0"
                    >
                      ↗
                    </span>
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}
