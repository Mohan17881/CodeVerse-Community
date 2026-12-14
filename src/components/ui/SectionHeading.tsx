interface SectionHeadingProps {
  label: string
  heading: string
  tone?: 'light' | 'dark'
  className?: string
}

export function SectionHeading({
  label,
  heading,
  tone = 'light',
  className = '',
}: SectionHeadingProps) {
  const isDark = tone === 'dark'

  return (
    <div className={className}>
      <div className="mb-4 flex items-center gap-3">
        <span
          aria-hidden="true"
          className={`inline-block h-2.5 w-2.5 shrink-0 border ${
            isDark ? 'border-lime bg-lime' : 'border-theme-border-strong bg-lime'
          }`}
        />
        <p
          className={`text-xs font-semibold uppercase tracking-[0.14em] sm:text-[13px] ${
            isDark ? 'text-lime' : 'text-theme-secondary'
          }`}
        >
          {label}
        </p>
      </div>
      <h2
        className={`max-w-3xl font-display text-3xl font-bold leading-[1.06] tracking-[-0.03em] sm:text-4xl lg:text-5xl ${
          isDark ? 'text-canvas dark:text-theme-text' : 'text-theme-text'
        }`}
      >
        {heading}
      </h2>
    </div>
  )
}
