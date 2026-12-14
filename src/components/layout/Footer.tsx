import { useEffect, useState } from 'react'
import { ArrowUpRight, Code2, Globe, Mail, Share2, X } from 'lucide-react'
import { FOOTER_CONTENT } from '../../data/site'
import { BRAND_ASSETS, NAV_ITEMS, SOCIAL_LINKS, type SocialLinkItem } from '../../lib/constants'
import { Container } from '../ui/Container'

function SocialIcon({ platform }: { platform: SocialLinkItem['platform'] }) {
  switch (platform) {
    case 'github':
      return <Code2 className="h-4 w-4" aria-hidden="true" />
    case 'linkedin':
      return <Globe className="h-4 w-4" aria-hidden="true" />
    case 'instagram':
      return <Share2 className="h-4 w-4" aria-hidden="true" />
    case 'email':
      return <Mail className="h-4 w-4" aria-hidden="true" />
  }
}

export function Footer() {
  const [adminNoticeOpen, setAdminNoticeOpen] = useState(false)

  useEffect(() => {
    if (!adminNoticeOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAdminNoticeOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [adminNoticeOpen])

  return (
    <footer className="border-t border-white/15 bg-ink-deep text-canvas transition-colors duration-200 dark:border-theme-border dark:bg-theme-main dark:text-theme-text">
      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <a
              href="#top"
              aria-label="CodeVerse x KITS back to top"
              className="inline-flex flex-wrap items-center gap-3"
            >
              <img
                src={BRAND_ASSETS.logoDark}
                alt="CodeVerse: Build. Learn. Ship. Together."
                width={1000}
                height={360}
                loading="lazy"
                className="h-10 w-auto object-contain mix-blend-lighten min-[375px]:h-11 sm:h-12"
              />
              <span
                aria-hidden="true"
                className="font-display text-base font-bold text-lime"
              >
                ×
              </span>
              <img
                src={BRAND_ASSETS.kitsLogo}
                alt="KITS Divili: Kakinada Institute of Technology & Science"
                width={192}
                height={164}
                loading="lazy"
                className="h-9 w-auto border border-white/20 bg-white p-1 object-contain dark:border-theme-border min-[375px]:h-11 sm:h-12"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-light dark:text-theme-secondary">
              A student-driven technology community for turning curiosity into practical skills and
              shared projects.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-lime">
              Navigation
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 md:grid-cols-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="neon-nav-link inline-flex min-h-[36px] items-center text-sm text-muted-light transition-colors duration-150 hover:text-canvas dark:text-theme-secondary dark:hover:text-lime"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div id="connect" className="scroll-mt-20 md:col-span-4">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-lime">
              Let&apos;s Connect
            </h2>
            {SOCIAL_LINKS.length > 0 ? (
              <ul className="mt-4 flex flex-wrap gap-2.5 sm:gap-3">
                {SOCIAL_LINKS.map((link) => {
                  const isExternal = link.href.startsWith('http')
                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className="neon-icon-hover inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap border border-white/25 px-3 text-sm font-medium text-canvas transition-all duration-150 hover:border-lime hover:text-lime dark:border-theme-border dark:bg-theme-card dark:text-theme-text dark:hover:border-lime dark:hover:text-lime min-[375px]:px-4"
                      >
                        <SocialIcon platform={link.platform} />
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <div className="mt-4 border border-white/20 p-4 dark:border-theme-border dark:bg-theme-card">
                <p className="text-sm text-muted-light dark:text-theme-secondary">
                  Official GitHub, LinkedIn, and Instagram profile links will be added once
                  provided.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-muted-light dark:border-theme-border dark:text-theme-secondary sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>{FOOTER_CONTENT.note}</p>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <p>{FOOTER_CONTENT.copyright}</p>
          </div>

          <div>
            <button
              type="button"
              onClick={() => setAdminNoticeOpen(true)}
              className="neon-nav-link inline-flex min-h-[36px] items-center text-xs text-muted-light underline decoration-white/25 underline-offset-4 transition-colors duration-150 hover:text-lime hover:decoration-lime dark:text-theme-secondary dark:decoration-theme-border dark:hover:text-lime dark:hover:decoration-lime"
            >
              Admin Login
            </button>
          </div>
        </div>
      </Container>

      {adminNoticeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-placeholder-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 dark:bg-theme-main/85 sm:p-5"
          onClick={() => setAdminNoticeOpen(false)}
        >
          <div
            className="w-full max-w-md border border-lime bg-ink-deep p-6 text-canvas dark:bg-theme-card dark:text-theme-text dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.8)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lime">
                  V1 Placeholder Route
                </p>
                <h3
                  id="admin-placeholder-title"
                  className="mt-1 font-display text-xl font-bold tracking-tight"
                >
                  Admin Login
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close admin notice"
                onClick={() => setAdminNoticeOpen(false)}
                className="neon-icon-hover inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-white/25 text-canvas transition-colors hover:border-lime hover:text-lime dark:border-theme-border dark:text-theme-text dark:hover:border-lime dark:hover:text-lime"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-light dark:text-theme-secondary">
              Authentication and the admin dashboard are intentionally omitted in V1. This entry
              point will connect to Supabase / Clerk auth in a future release.
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setAdminNoticeOpen(false)}
                className="neon-btn-primary inline-flex min-h-[44px] items-center border border-lime bg-lime px-5 font-display text-sm font-bold text-ink transition-all hover:bg-lime-hover"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  )
}
