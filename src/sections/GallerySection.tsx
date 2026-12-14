import { GALLERY_HEADER, GALLERY_PHOTOS, type GallerySpan } from '../data/gallery'
import { BRAND_ASSETS } from '../lib/constants'
import { useReveal } from '../lib/useReveal'
import { Container } from '../components/ui/Container'
import { SectionHeading } from '../components/ui/SectionHeading'

const SPAN_CLASSES: Record<GallerySpan, string> = {
  wide: 'md:col-span-7 aspect-[16/10]',
  tall: 'md:col-span-5 aspect-[4/5]',
  standard: 'md:col-span-6 aspect-[4/3]',
}

export function GallerySection() {
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="gallery"
      className={`scroll-reveal scroll-mt-20 border-b border-theme-border bg-theme-section py-16 transition-colors duration-200 sm:py-24 ${
        visible ? 'is-visible' : ''
      }`}
    >
      <Container>
        <SectionHeading label={GALLERY_HEADER.label} heading={GALLERY_HEADER.heading} />

        {GALLERY_PHOTOS.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 md:grid-cols-12 md:gap-6">
            {GALLERY_PHOTOS.map((photo) => (
              <figure
                key={photo.id}
                className={`neon-card group overflow-hidden border border-ink bg-theme-card dark:border-theme-border ${SPAN_CLASSES[photo.span]}`}
              >
                <div className="relative h-full w-full overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={1200}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <figcaption className="border-t border-ink bg-theme-card/95 px-4 py-3 text-sm font-medium text-theme-text dark:border-theme-border">
                    {photo.caption}
                  </figcaption>
                </div>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 lg:grid-cols-12">
            <div className="neon-card flex flex-col justify-between border border-theme-border bg-theme-card p-7 sm:p-9 lg:col-span-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-theme-secondary">
                  Community Archive
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-theme-text sm:text-3xl">
                  First moments are still ahead.
                </h3>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-theme-secondary">
                  We publish only authentic photographs from real CodeVerse workshops, technical
                  sessions, and student collaborations. Once our first sessions take place, moments
                  from the room will live here.
                </p>
              </div>

              <p className="mt-6 border-t border-theme-border pt-4 text-xs font-semibold uppercase tracking-[0.12em] text-theme-secondary">
                Workshops · Technical Sessions · Hackathons · Student Builds
              </p>
            </div>

            <div className="neon-card flex flex-col items-center justify-center border border-dashed border-ink/40 bg-theme-card p-8 text-center dark:border-theme-border lg:col-span-5">
              <img
                src={BRAND_ASSETS.symbol}
                alt="CodeVerse community mark"
                width={512}
                height={512}
                loading="lazy"
                className="h-16 w-16 object-contain"
              />
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-theme-secondary">
                [Community photos pending]
              </p>
            </div>
          </div>
        )}
      </Container>
    </section>
  )
}
