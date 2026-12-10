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
  preview: Coordinate[]
  previewDashed?: boolean
  previewLabel?: string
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
    if (
      !Array.isArray(item.preview) ||
      item.preview.length < 2 ||
      !item.preview.every(
        point =>
          Array.isArray(point) &&
          point.length === 2 &&
          point.every(x => typeof x === 'number' && Number.isFinite(x)) &&
          Math.abs(point[0]) <= 180 &&
          Math.abs(point[1]) <= 85
      )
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
