export interface NavLinkItem {
  label: string
  href: string
  sectionId: string
  isPrimary?: boolean
}

export interface SocialLinkItem {
  label: string
  href: string
  platform: 'github' | 'linkedin' | 'instagram' | 'email'
}

export const BRAND_ASSETS = {
  logoLight: '/assets/brand/codeverse-logo-light.png',
  logoDark: '/assets/brand/codeverse-logo-dark.png',
  symbol: '/assets/brand/codeverse-symbol.png',
  favicon: '/assets/brand/codeverse-favicon.png',
  kitsLogo: '/assets/brand/kits-logo.png',
} as const

export const SITE_META = {
  name: 'CodeVerse',
  tagline: 'Build. Learn. Ship. Together.',
  year: 2026,
  email: 'mohankrishna178@gmail.com',
} as const

export const NAV_ITEMS: NavLinkItem[] = [
  { label: 'Home', href: '#home', sectionId: 'home' },
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Pillars', href: '#pillars', sectionId: 'pillars' },
  { label: 'Events', href: '#events', sectionId: 'events' },
  { label: 'Calendar', href: '#calendar', sectionId: 'calendar' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
  { label: 'Join', href: '#join', sectionId: 'join', isPrimary: true },
]

// TODO: Supply the actual membership application URL (Google Form, Typeform, etc.).
export const JOIN_CONFIG = {
  applicationUrl: '',
  ctaLabel: 'Become a part of CodeVerse',
} as const

// Official public profile and contact links supplied for CodeVerse.
export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/Mohan17881',
    platform: 'github',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/mohana-krishna-doddi-620108379/',
    platform: 'linkedin',
  },
  {
    label: 'Email',
    href: 'mailto:mohankrishna178@gmail.com',
    platform: 'email',
  },
]
