import type { Coordinate } from './model'

export interface StoryListing {
  id: string
  title: string
  subtitle: string
  description: string
  period: string
  region: string
  category: string
  src: string
  color: string
  preview?: Coordinate[]
  previewDashed?: boolean
  previewLabel?: string
  previewImage?: {
    src: string
    alt: string
    credits: { label: string; url: string }[]
  }
}

export function parseCatalog(value: unknown): StoryListing[] {
  if (!Array.isArray(value)) {
    throw new Error('The story catalog must be an array.')
  }
  const listings = value.map((entry: unknown) => {
    if (!entry || typeof entry !== 'object')
      throw new Error('Invalid story listing.')
    const item = entry as Record<string, unknown>
    const fields = [
      'id',
      'title',
      'subtitle',
      'description',
      'period',
      'region',
      'category',
      'src',
      'color'
    ] as const
    for (const field of fields) {
      if (typeof item[field] !== 'string' || !item[field].trim()) {
        throw new Error(`Story listings need a ${field}.`)
      }
    }
    if (
      !/^[\w-]+\/story\.(md|json)$/.test(item.src as string) ||
      !/^#[a-f0-9]{6}$/i.test(item.color as string)
    ) {
      throw new Error(
        'Story listings need a story-folder/story.md (or legacy story.json) path and a hex color.'
      )
    }
    if (item.previewImage !== undefined) {
      const image = item.previewImage as Record<string, unknown> | null
      const folder = (item.src as string).split('/')[0]
      if (
        !image ||
        typeof image !== 'object' ||
        typeof image.src !== 'string' ||
        !image.src.startsWith(`${folder}/`) ||
        /[:\\%?#]/.test(image.src) ||
        image.src
          .split('/')
          .some(part => !part || part === '.' || part === '..') ||
        !/\.(png|jpe?g|webp|avif|svg)$/i.test(image.src) ||
        typeof image.alt !== 'string' ||
        !image.alt.trim()
      )
        throw new Error(
          'previewImage needs a local image in its story folder and meaningful alt text.'
        )
      if (
        !Array.isArray(image.credits) ||
        !image.credits.length ||
        !image.credits.every(
          credit =>
            credit &&
            typeof credit.label === 'string' &&
            credit.label.trim() &&
            typeof credit.url === 'string' &&
            new URL(credit.url).protocol === 'https:'
        )
      )
        throw new Error('Preview image credits need labels and HTTPS URLs.')
    }
    if (
      (item.preview === undefined && item.previewImage === undefined) ||
      (item.preview !== undefined &&
        (!Array.isArray(item.preview) ||
          item.preview.length < 2 ||
          !item.preview.every(
            point =>
              Array.isArray(point) &&
              point.length === 2 &&
              point.every(x => typeof x === 'number' && Number.isFinite(x)) &&
              Math.abs(point[0]) <= 180 &&
              Math.abs(point[1]) <= 85
          )))
    ) {
      throw new Error('Story previews need valid longitude/latitude pairs.')
    }
    if (
      item.previewDashed !== undefined &&
      typeof item.previewDashed !== 'boolean'
    ) {
      throw new Error('previewDashed must be a boolean.')
    }
    if (
      item.previewLabel !== undefined &&
      (typeof item.previewLabel !== 'string' || !item.previewLabel.trim())
    ) {
      throw new Error('previewLabel must be a non-empty string.')
    }
    return item as unknown as StoryListing
  })
  if (new Set(listings.map(item => item.id)).size !== listings.length) {
    throw new Error('Story listings must have unique IDs.')
  }
  return listings
}

export async function loadCatalog(
  signal?: AbortSignal
): Promise<StoryListing[]> {
  const response = await fetch('stories/catalog.json', {
    signal,
    credentials: 'omit'
  })
  if (!response.ok)
    throw new Error(`Could not load the story library (${response.status}).`)
  return parseCatalog(await response.json())
}
