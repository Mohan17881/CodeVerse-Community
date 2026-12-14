import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { BRAND_ASSETS, NAV_ITEMS } from '../../lib/constants'
import { useTheme } from '../../lib/useTheme'
import { Container } from '../ui/Container'
import { MobileMenu } from './MobileMenu'

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const { isDark, toggleTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const sectionIds = NAV_ITEMS.map((item) => item.sectionId)
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visibleEntries[0]) {
          setActiveSection(visibleEntries[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-[6px] transition-colors duration-200 ${
        scrolled
          ? 'border-b border-theme-border-strong/20 bg-theme-main/85 shadow-[0_2px_14px_-6px_rgba(17,17,17,0.1)] dark:border-theme-border dark:shadow-[0_4px_18px_-8px_rgba(0,0,0,0.6)]'
          : 'border-b border-theme-border bg-theme-main/90'
      }`}
    >
      <Container className="flex items-center justify-between gap-2 py-2 sm:gap-4 sm:py-2.5">
        <a
          href="#top"
          aria-label="CodeVerse x KITS home"
          className="inline-flex min-h-[44px] min-w-0 shrink-0 items-center gap-1.5 min-[375px]:gap-2.5 sm:gap-3"
        >
          <img
            src={BRAND_ASSETS.logoLight}
            alt="CodeVerse: Build. Learn. Ship. Together."
            width={1000}
            height={360}
            className="h-8 w-auto shrink-0 object-contain dark:hidden min-[375px]:h-10 sm:h-14 lg:h-[72px]"
          />
          <img
            src={BRAND_ASSETS.logoDark}
            alt="CodeVerse: Build. Learn. Ship. Together."
            width={1000}
            height={360}
            className="hidden h-8 w-auto shrink-0 object-contain mix-blend-screen dark:block min-[375px]:h-10 sm:h-14 lg:h-[72px]"
          />
          <span
            aria-hidden="true"
            className="shrink-0 select-none font-display text-sm font-semibold leading-none text-theme-secondary sm:text-base"
          >
            ×
          </span>
          <img
            src={BRAND_ASSETS.kitsLogo}
            alt="KITS Divili: Kakinada Institute of Technology & Science"
            width={192}
            height={164}
            className="h-8 w-auto shrink-0 object-contain mix-blend-multiply dark:rounded-sm dark:bg-canvas dark:px-1 dark:py-0.5 dark:mix-blend-normal min-[375px]:h-10 sm:h-12 lg:h-14"
          />
        </a>

        <div className="flex shrink-0 items-center gap-1.5 min-[375px]:gap-2 lg:gap-3">
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.sectionId
              if (item.isPrimary) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className="neon-btn-primary ml-3 inline-flex min-h-[44px] items-center border border-ink bg-ink px-5 font-display text-sm font-bold text-canvas transition-all duration-200 hover:bg-lime hover:text-ink dark:border-lime dark:bg-lime dark:text-ink dark:hover:bg-lime-hover"
                  >
                    {item.label}
                  </a>
                )
              }

              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`neon-nav-link relative inline-flex min-h-[44px] items-center px-3 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'font-semibold text-theme-text'
                      : 'text-theme-secondary hover:text-theme-text'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-2 h-0.5 bg-lime"
                    />
                  )}
                </a>
              )
            })}
          </nav>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={isDark}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="neon-icon-hover inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-theme-border-strong bg-theme-card text-theme-text transition-all duration-200 hover:bg-ink hover:text-canvas dark:hover:border-lime dark:hover:bg-theme-elevated dark:hover:text-lime"
          >
            {isDark ? (
              <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className="neon-icon-hover inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-theme-border-strong bg-theme-card text-theme-text transition-all duration-200 hover:bg-ink hover:text-canvas dark:hover:border-lime dark:hover:bg-theme-elevated dark:hover:text-lime lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      <MobileMenu
        isOpen={mobileMenuOpen}
        items={NAV_ITEMS}
        activeSection={activeSection}
        onClose={() => setMobileMenuOpen(false)}
      />
    </header>
  )
}
