export type GallerySpan = 'wide' | 'tall' | 'standard'

export interface GalleryPhoto {
  id: string
  src: string
  alt: string
  caption: string
  span: GallerySpan
}

export const GALLERY_HEADER = {
  label: '04 / COMMUNITY',
  heading: 'People. Ideas. Experiences.',
} as const

// TODO: Add supplied community photographs here (workshops, sessions, hackathons).
export const GALLERY_PHOTOS: GalleryPhoto[] = []
