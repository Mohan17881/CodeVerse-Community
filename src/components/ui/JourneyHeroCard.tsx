import { useEffect, useRef, type PointerEvent } from 'react'
import { JOURNEY_STEPS } from '../../data/journey'

export function JourneyHeroCard() {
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
                THE CODEVERSE PATH
              </span>
              <span
                aria-hidden="true"
                className="inline-flex h-3 w-3 border border-lime/80 bg-lime/20"
              />
            </div>

            <ol className="my-6 space-y-2.5 min-[375px]:my-8">
              {JOURNEY_STEPS.map((stepItem, index) => {
                const isFinalStep = index === JOURNEY_STEPS.length - 1
                return (
                  <li
                    key={stepItem.step}
                    style={{ marginLeft: `${index * 1.1}rem` }}
                    className={`flex items-center gap-3 border p-3 ${
                      isFinalStep
                        ? 'border-lime bg-lime/15'
                        : 'border-white/10 bg-white/[0.03]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-lime bg-lime font-display text-xs font-bold text-ink"
                    >
                      {stepItem.step}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display text-sm font-bold tracking-tight text-canvas sm:text-base">
                        {stepItem.name}
                      </span>
                      <span className="block text-xs italic leading-snug text-muted-light sm:text-[13px]">
                        “{stepItem.kidLine}”
                      </span>
                    </span>
                  </li>
                )
              })}
            </ol>

            <figcaption className="border-t border-white/15 pt-4">
              <p className="font-display text-xs font-bold uppercase tracking-[0.12em] text-canvas sm:text-sm">
                FOUR STEPS. ONE COMMUNITY.
              </p>
              <p className="mt-2 font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-lime sm:text-xs">
                START AT ANY STEP
              </p>
            </figcaption>
          </div>
        </figure>
      </div>
    </div>
  )
}
