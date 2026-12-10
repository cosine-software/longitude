import { check } from '@placemarkio/check-geojson'
import type { GeoJSON } from 'geojson'
import type { Coordinate, LoadedStory, Story } from './model'
import { markdownImagePaths, markdownStory } from './markdown'

const object = (value: unknown, label: string): Record<string, unknown> => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`${label} must be an object.`)
  }
  return value as Record<string, unknown>
}

const text = (value: unknown, label: string): string => {
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`${label} must be a non-empty string.`)
  }
  return value
}

const optionalText = (value: unknown, label: string) =>
  value === undefined ? '' : text(value, label)

const coordinate = (value: unknown, label: string): Coordinate => {
  if (
    !Array.isArray(value) ||
    value.length !== 2 ||
    !value.every(x => typeof x === 'number' && Number.isFinite(x)) ||
    Math.abs(value[0]) > 180 ||
    Math.abs(value[1]) > 85
  ) {
    throw new Error(
      `${label} must be [longitude, latitude], within +/-180 and +/-85 degrees.`
    )
  }
  return value as Coordinate
}

const assetPath = (value: unknown): string => {
  const path = text(value, 'Asset path').replace(/^\.\//, '')
  if (
    /[:\\?#%]/.test(path) ||
    path.startsWith('/') ||
    path.split('/').includes('..')
  ) {
    throw new Error(
      `"${path}" must be a relative file inside the story folder.`
    )
  }
  return path
}

const uniqueIds = (items: { id: string }[], label: string) => {
  if (new Set(items.map(x => x.id)).size !== items.length) {
    throw new Error(`${label} must have unique IDs.`)
  }
}

export function parseStory(value: unknown): Story {
  const input = object(value, 'Story')
  if (input.version !== 1) throw new Error('A story must specify version: 1.')
  if (!Array.isArray(input.layers))
    throw new Error('Story layers must be an array.')
  if (!Array.isArray(input.chapters) || !input.chapters.length) {
    throw new Error('A story needs at least one chapter.')
  }

  const layers = input.layers.map(value => {
    const layer = object(value, 'Layer')
    const color = layer.color ?? '#e7b66c'
    if (typeof color !== 'string' || !/^#[a-f0-9]{6}$/i.test(color)) {
      throw new Error(
        'Layer colors must be six-digit hex colors, such as #e7b66c.'
      )
    }
    const fillOpacity = layer.fillOpacity ?? 0.18
    const strokeWidth = layer.strokeWidth ?? 2.5
    if (
      typeof strokeWidth !== 'number' ||
      !Number.isFinite(strokeWidth) ||
      strokeWidth < 0 ||
      strokeWidth > 10
    )
      throw new Error('Layer strokeWidth must be between 0 and 10.')
    if (
      typeof fillOpacity !== 'number' ||
      !Number.isFinite(fillOpacity) ||
      fillOpacity < 0 ||
      fillOpacity > 1
    ) {
      throw new Error('Layer fillOpacity must be between 0 and 1.')
    }
    return {
      id: text(layer.id, 'Layer ID'),
      name: text(layer.name, 'Layer name'),
      src: assetPath(layer.src),
      color,
      fillOpacity,
      strokeWidth,
      dashed: layer.dashed === true
    }
  })
  uniqueIds(layers, 'Layers')

  const chapters = input.chapters.map(value => {
    const chapter = object(value, 'Chapter')
    const camera = object(chapter.camera, 'Chapter camera')
    const zoom = camera.zoom
    if (
      typeof zoom !== 'number' ||
      !Number.isFinite(zoom) ||
      zoom < 1 ||
      zoom > 20
    ) {
      throw new Error('Camera zoom must be a number between 1 and 20.')
    }
    const rotation = camera.rotation ?? 0
    let fit: Coordinate[] | undefined
    if (camera.fit !== undefined) {
      if (!Array.isArray(camera.fit) || camera.fit.length < 2)
        throw new Error('Camera fit needs at least two coordinates.')
      fit = camera.fit.map(value => coordinate(value, 'Camera fit coordinate'))
    }
    if (
      typeof rotation !== 'number' ||
      !Number.isFinite(rotation) ||
      Math.abs(rotation) > 360
    ) {
      throw new Error(
        'Camera rotation must be a number between -360 and 360 degrees.'
      )
    }
    let body: string | string[]
    if (typeof chapter.body === 'string')
      body = text(chapter.body, 'Chapter narrative')
    else if (Array.isArray(chapter.body) && chapter.body.length)
      body = chapter.body.map(value => text(value, 'Chapter paragraph'))
    else throw new Error('Each chapter needs narrative text.')
    if (typeof body === 'string') markdownImagePaths(body).forEach(assetPath)
    if (
      !Array.isArray(chapter.layers) ||
      !chapter.layers.every(
        id => typeof id === 'string' && layers.some(x => x.id === id)
      )
    ) {
      throw new Error(
        'Each chapter must list existing layer IDs in its layers array.'
      )
    }
    const location =
      chapter.location === undefined
        ? undefined
        : object(chapter.location, 'Chapter location')
    const image =
      chapter.image === undefined
        ? undefined
        : object(chapter.image, 'Chapter image')
    const stat =
      chapter.stat === undefined
        ? undefined
        : object(chapter.stat, 'Chapter statistic')
    return {
      id: text(chapter.id, 'Chapter ID'),
      title: text(chapter.title, 'Chapter title'),
      eyebrow: optionalText(chapter.eyebrow, 'Chapter eyebrow'),
      date: optionalText(chapter.date, 'Chapter date'),
      body,
      camera: {
        center: coordinate(camera.center, 'Camera center'),
        zoom,
        rotation,
        ...(fit ? { fit } : {})
      },
      layers: chapter.layers as string[],
      basemap:
        chapter.basemap === undefined
          ? undefined
          : text(chapter.basemap, 'Chapter basemap'),
      mapNote: optionalText(chapter.mapNote, 'Map note'),
      stat: stat
        ? {
            value: text(stat.value, 'Statistic value'),
            label: text(stat.label, 'Statistic label'),
            detail: optionalText(stat.detail, 'Statistic detail')
          }
        : undefined,
      location: location
        ? {
            name: text(location.name, 'Location name'),
            coordinates: coordinate(
              location.coordinates,
              'Location coordinates'
            )
          }
        : undefined,
      image: image
        ? {
            src: assetPath(image.src),
            alt: text(image.alt, 'Image alt text'),
            caption: optionalText(image.caption, 'Image caption')
          }
        : undefined
    }
  })
  uniqueIds(chapters, 'Chapters')

  if (input.sources !== undefined && !Array.isArray(input.sources)) {
    throw new Error('Story sources must be an array.')
  }
  const sources = ((input.sources || []) as unknown[]).map(value => {
    const source = object(value, 'Source')
    const url = text(source.url, 'Source URL')
    if (!/^https:\/\//i.test(url))
      throw new Error('Source links must use HTTPS.')
    new URL(url)
    return { title: text(source.title, 'Source title'), url }
  })

  return {
    version: 1,
    title: text(input.title, 'Story title'),
    subtitle: optionalText(input.subtitle, 'Story subtitle'),
    credit: optionalText(input.credit, 'Story credit'),
    sources,
    layers,
    chapters
  }
}

export function parseStoryDocument(source: string, filename: string): Story {
  return parseStory(
    filename.endsWith('.md') ? markdownStory(source) : JSON.parse(source)
  )
}

async function loadAssets(
  story: Story,
  read: (path: string) => Promise<Blob>,
  source: string,
  baseUrl?: string
): Promise<LoadedStory> {
  const layers: Record<string, GeoJSON> = Object.create(null)
  const images: Record<string, string> = Object.create(null)
  const dispose = () =>
    Object.values(images).forEach(url => URL.revokeObjectURL(url))
  try {
    for (const layer of story.layers) {
      const data = await (await read(layer.src)).text()
      try {
        layers[layer.id] = check(data)
      } catch {
        throw new Error(`"${layer.src}" is not valid GeoJSON.`)
      }
    }
    for (const chapter of story.chapters) {
      const paths =
        typeof chapter.body === 'string'
          ? markdownImagePaths(chapter.body).map(assetPath)
          : []
      if (chapter.image) paths.push(chapter.image.src)
      for (const path of paths) {
        if (!images[path]) images[path] = URL.createObjectURL(await read(path))
      }
    }
    return { story, layers, images, source, baseUrl, dispose }
  } catch (error) {
    dispose()
    throw error
  }
}

export async function loadStoryFromUrl(url: string): Promise<LoadedStory> {
  let base = new URL(url, window.location.href)
  const read = async (url: URL) => {
    const response = await fetch(url, { credentials: 'omit' })
    if (!response.ok)
      throw new Error(`Could not load "${url.pathname}" (${response.status}).`)
    return response
  }
  let response = await fetch(base, { credentials: 'omit' })
  if (
    base.pathname.endsWith('/story.json') &&
    (response.status === 404 ||
      (response.ok &&
        response.headers.get('content-type')?.includes('text/html')))
  ) {
    base = new URL(base)
    base.pathname = base.pathname.replace(/\.json$/, '.md')
    response = await read(base)
  }
  if (!response.ok)
    throw new Error(`Could not load "${base.pathname}" (${response.status}).`)
  const story = parseStoryDocument(await response.text(), base.pathname)
  return loadAssets(
    story,
    async path => (await read(new URL(path, base))).blob(),
    base.pathname.split('/').slice(-2, -1)[0] || 'Story files',
    base.href
  )
}

export async function loadStoryFromFiles(files: File[]): Promise<LoadedStory> {
  const isManifest = (file: File, name: string) =>
    file.name === name &&
    (!file.webkitRelativePath ||
      file.webkitRelativePath.split('/').length === 2)
  const manifest =
    files.find(file => isManifest(file, 'story.md')) ||
    files.find(file => isManifest(file, 'story.json'))
  if (!manifest)
    throw new Error(
      'A story folder needs story.md or story.json at its top level.'
    )
  const root = manifest.webkitRelativePath.slice(0, -manifest.name.length)
  const byPath = new Map(
    files.map(file => [file.webkitRelativePath || file.name, file])
  )
  const story = parseStoryDocument(await manifest.text(), manifest.name)
  return loadAssets(
    story,
    async path => {
      const file = byPath.get(root + path)
      if (!file)
        throw new Error(
          `Missing "${path}". Include it inside the story folder.`
        )
      return file
    },
    root.replace(/\/$/, '') || 'Local story'
  )
}
