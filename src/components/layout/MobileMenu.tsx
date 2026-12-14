import { useEffect } from 'react'
import { Code2, Globe, Mail, Share2 } from 'lucide-react'
import { SOCIAL_LINKS, type NavLinkItem, type SocialLinkItem } from '../../lib/constants'

interface MobileMenuProps {
  isOpen: boolean
  items: NavLinkItem[]
  activeSection: string
  onClose: () => void
}

function MobileSocialIcon({ platform }: { platform: SocialLinkItem['platform'] }) {
  switch (platform) {
    case 'github':
      return <Code2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    case 'linkedin':
      return <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    case 'instagram':
      return <Share2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    case 'email':
      return <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
  }
}

export function MobileMenu({ isOpen, items, activeSection, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const secondaryItems = items.filter((item) => !item.isPrimary)
  const primaryItem = items.find((item) => item.isPrimary)

  return (
    <nav
      id="mobile-navigation"
      aria-label="Mobile navigation"
      className="border-t border-theme-border bg-theme-main/95 px-5 py-4 backdrop-blur-[6px] transition-colors duration-200 lg:hidden"
    >
      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
        {secondaryItems.map((item) => {
          const isActive = activeSection === item.sectionId
          return (
            <a
              key={item.href}
              href={item.href}
              onClick={onClose}
              aria-current={isActive ? 'location' : undefined}
              className={`neon-nav-link inline-flex min-h-[44px] items-center justify-between border-b border-theme-border px-1 text-sm font-medium transition-colors duration-150 min-[375px]:text-base ${
                isActive
                  ? 'font-semibold text-theme-text'
                  : 'text-theme-secondary hover:text-theme-text'
              }`}
            >
              <span>{item.label}</span>
              {isActive && (
                <span aria-hidden="true" className="h-2 w-2 shrink-0 border border-ink bg-lime" />
              )}
            </a>
          )
        })}
      </div>

      {primaryItem && (
        <a
          href={primaryItem.href}
          onClick={onClose}
          className="neon-btn-primary mt-3 inline-flex min-h-[44px] w-full items-center justify-center border border-ink bg-ink px-4 font-display text-sm font-bold text-canvas transition-all duration-200 hover:bg-lime hover:text-ink dark:border-lime dark:bg-lime dark:text-ink dark:hover:bg-lime-hover"
        >
          {primaryItem.label}
        </a>
      )}

      {SOCIAL_LINKS.length > 0 && (
        <div className="mt-3 grid grid-cols-3 gap-2 border-t border-theme-border pt-3">
          {SOCIAL_LINKS.map((link) => {
            const isExternal = link.href.startsWith('http')
            return (
              <a
                key={link.label}
                href={link.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                onClick={onClose}
                className="neon-icon-hover inline-flex min-h-[44px] min-w-0 items-center justify-center gap-1.5 border border-theme-border bg-theme-card px-2 text-xs font-medium text-theme-text transition-colors duration-150 hover:border-ink hover:bg-lime hover:text-ink dark:hover:border-lime dark:hover:text-lime"
              >
                <MobileSocialIcon platform={link.platform} />
                <span className="truncate">{link.label}</span>
              </a>
            )
          })}
        </div>
      )}
    </nav>
  )
}
