import { useEffect, useRef, type PointerEvent } from 'react'
import { BRAND_ASSETS } from '../../lib/constants'

export function HolographicHeroCard() {
  const cardRef = useRef<HTMLDivElement | null>(null)
  const rafRef = useRef<number | null>(null)
  const interactiveRef = useRef(false)

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncCapabilities = () => {
      interactiveRef.current = finePointerQuery.matches && !reducedMotionQuery.matches
      if (!interactiveRef.current && cardRef.current) {
        cardRef.current.style.setProperty('--rx', '0deg')
        cardRef.current.style.setProperty('--ry', '0deg')
        cardRef.current.style.setProperty('--hx', '50%')
        cardRef.current.style.setProperty('--hy', '50%')
        cardRef.current.style.setProperty('--foil-pos', '50% 50%')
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

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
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
      node.style.setProperty('--rx', `${(-py * 8).toFixed(2)}deg`)
      node.style.setProperty('--ry', `${(px * 10).toFixed(2)}deg`)
      node.style.setProperty('--hx', `${((px + 0.5) * 100).toFixed(1)}%`)
      node.style.setProperty('--hy', `${((py + 0.5) * 100).toFixed(1)}%`)
      node.style.setProperty('--foil-pos', `${(50 + px * 40).toFixed(1)}% ${(50 + py * 40).toFixed(1)}%`)
    })
  }

  const handlePointerLeave = () => {
    if (!cardRef.current) return
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    cardRef.current.dataset.hovering = 'false'
    cardRef.current.style.setProperty('--rx', '0deg')
    cardRef.current.style.setProperty('--ry', '0deg')
    cardRef.current.style.setProperty('--hx', '50%')
    cardRef.current.style.setProperty('--hy', '50%')
    cardRef.current.style.setProperty('--foil-pos', '50% 50%')
  }

  return (
    <div className="holo-card-stage">
      <div
        ref={cardRef}
        data-hovering="false"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="holo-card-frame"
      >
        <figure className="holo-card-surface relative overflow-hidden rounded-[13px] bg-ink-deep text-canvas">
          <div aria-hidden="true" className="holo-card-foil" />
          <div aria-hidden="true" className="holo-card-sheen" />
          <div aria-hidden="true" className="holo-card-bevel" />

          <div className="relative z-10 flex flex-col justify-between p-5 min-[375px]:p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-light">
                CODEVERSE COLLECTIVE
              </span>
              <span
                aria-hidden="true"
                className="inline-flex h-3 w-3 border border-lime/80 bg-lime/20"
              />
            </div>

            <div className="my-5 flex items-center justify-center min-[375px]:my-7 sm:my-9">
              <img
                src={BRAND_ASSETS.logoDark}
                alt="CodeVerse: Build. Learn. Ship. Together."
                width={1000}
                height={360}
                fetchPriority="high"
                className="h-auto w-full object-contain mix-blend-lighten"
              />
            </div>

            <figcaption className="border-t border-white/15 pt-4">
              <p className="font-display text-xs font-bold uppercase tracking-[0.12em] text-canvas sm:text-sm">
                STUDENT-DRIVEN TECH COMMUNITY
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-lime sm:text-xs">
                  BUILD. LEARN. SHIP. TOGETHER.
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-light">
                  V1 · 2026
                </span>
              </div>
            </figcaption>
          </div>
        </figure>
      </div>
    </div>
  )
}
