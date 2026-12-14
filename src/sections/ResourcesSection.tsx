import { useState } from 'react'
import {
  RESOURCE_CATEGORIES,
  RESOURCES,
  RESOURCES_HEADER,
  type ResourceCategory,
} from '../data/resources'
import { useReveal } from '../lib/useReveal'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

type ResourceFilter = 'All' | ResourceCategory

export function ResourcesSection() {
  const { ref, visible } = useReveal<HTMLElement>()
  const [selectedCategory, setSelectedCategory] = useState<ResourceFilter>('All')

  const filteredResources =
    selectedCategory === 'All'
      ? RESOURCES
      : RESOURCES.filter((item) => item.category === selectedCategory)

  const filterOptions: ResourceFilter[] = ['All', ...RESOURCE_CATEGORIES]

  return (
    <section
      ref={ref}
      id="resources"
      className={`scroll-reveal scroll-mt-20 border-b border-theme-border bg-theme-main py-16 transition-colors duration-200 sm:py-24 ${
        visible ? 'is-visible' : ''
      }`}
    >
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading label={RESOURCES_HEADER.label} heading={RESOURCES_HEADER.heading} />
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-theme-secondary">
            {filteredResources.length} curated external{' '}
            {filteredResources.length === 1 ? 'resource' : 'resources'}
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter resources by topic"
          className="mt-8 flex flex-wrap gap-2"
        >
          {filterOptions.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[44px] border px-3.5 text-xs font-semibold uppercase tracking-[0.08em] transition-all duration-150 ${
                  active
                    ? 'neon-btn-primary border-ink bg-lime text-ink'
                    : 'border-theme-border bg-theme-card text-theme-secondary hover:border-ink hover:text-theme-text dark:hover:border-lime'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        <ul className="mt-8 border-t border-theme-border-strong">
          {filteredResources.map((resource) => (
            <li key={resource.id} className="border-b border-theme-border">
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 gap-3 py-5 transition-colors duration-150 hover:bg-ink/[0.03] dark:hover:bg-theme-card md:grid-cols-12 md:items-center md:gap-6 md:px-3"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-theme-secondary md:col-span-3">
                  {resource.category}
                </span>

                <div className="md:col-span-6">
                  <h3 className="font-display text-lg font-bold tracking-tight text-theme-text group-hover:underline sm:text-xl">
                    {resource.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-theme-secondary">
                    {resource.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 md:col-span-3 md:justify-end">
                  <span className="text-xs font-medium text-theme-secondary">
                    {resource.source} · External
                  </span>
                  <span
                    aria-hidden="true"
                    className="neon-icon-hover inline-flex h-8 w-8 items-center justify-center border border-theme-border-strong bg-theme-elevated font-display text-sm font-bold text-theme-text transition-colors duration-150 group-hover:bg-lime group-hover:text-ink"
                  >
                    ↗
                  </span>
                  <span className="sr-only"> (opens external resource in new tab)</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
