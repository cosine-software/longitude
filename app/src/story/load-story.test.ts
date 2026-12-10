// @vitest-environment node
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { loadStoryFromFiles, loadStoryFromUrl, parseStory } from './load-story'

const example = {
  version: 1,
  title: 'A trail',
  layers: [{ id: 'places', name: 'Trailheads', src: 'assets/places.geojson' }],
  chapters: ['departure', 'arrival'].map(id => ({
    id,
    title: id,
    body: ['A trail through the hills.'],
    camera: { center: [-4, 56], zoom: 8 },
    layers: ['places']
  }))
}
const manifestText = JSON.stringify(example)
const assets = [
  {
    path: 'assets/places.geojson',
    contents: JSON.stringify({
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          properties: {},
          geometry: { type: 'Point', coordinates: [-4, 56] }
        }
      ]
    })
  }
]

test.each([
  { fit: [] },
  { fit: [[0, 0]] },
  { fit: 'not coordinates' },
  {
    fit: [
      [0, 0],
      [190, 10]
    ]
  },
  {
    fit: [
      [0, 0],
      [10, 90]
    ]
  }
])('rejects invalid fitted camera coordinates: $fit', ({ fit }) => {
  expect(() =>
    parseStory({
      ...example,
      chapters: [
        { ...example.chapters[0], camera: { center: [0, 0], zoom: 8, fit } }
      ]
    })
  ).toThrow(/Camera fit/)
})

const file = (path: string, contents: string) => {
  const result = new File([contents], path.split('/').at(-1)!)
  Object.defineProperty(result, 'webkitRelativePath', {
    value: `expedition/${path}`
  })
  return result
}

beforeEach(() => {
  vi.stubGlobal('window', { location: { href: 'https://example.test/' } })
})

afterEach(() => vi.unstubAllGlobals())

test('opens a hosted story with relative assets and no credentials', async () => {
  const fetchMock = vi.fn(async (url: URL) => {
    const contents = url.pathname.endsWith('story.json')
      ? manifestText
      : assets.find(asset => url.pathname.endsWith(asset.path))?.contents
    return new Response(contents, { status: contents ? 200 : 404 })
  })
  vi.stubGlobal('fetch', fetchMock)

  const loaded = await loadStoryFromUrl('stories/trail/story.json')
  expect(loaded.story.chapters).toHaveLength(2)
  expect(loaded.layers.places).toMatchObject({
    type: 'FeatureCollection',
    features: expect.arrayContaining([
      expect.objectContaining({
        geometry: { type: 'Point', coordinates: [-4, 56] }
      })
    ])
  })
  expect(fetchMock).toHaveBeenCalledTimes(2)
  expect(fetchMock).toHaveBeenLastCalledWith(
    new URL('https://example.test/stories/trail/assets/places.geojson'),
    { credentials: 'omit' }
  )
})

test('reads an agent-authored folder entirely locally', async () => {
  const fetchMock = vi.fn()
  vi.stubGlobal('fetch', fetchMock)
  const loaded = await loadStoryFromFiles([
    file('story.json', manifestText),
    ...assets.map(asset => file(asset.path, asset.contents))
  ])
  expect(loaded.story.title).toBe('A trail')
  expect(Object.keys(loaded.layers)).toEqual(['places'])
  expect(fetchMock).not.toHaveBeenCalled()
})

test('explains missing files and rejects invalid GeoJSON', async () => {
  await expect(
    loadStoryFromFiles([file('story.json', manifestText)])
  ).rejects.toThrow('Missing "assets/places.geojson"')
  await expect(
    loadStoryFromFiles([
      file('story.json', manifestText),
      file('assets/places.geojson', '{"type":"Point","coordinates":"wrong"}')
    ])
  ).rejects.toThrow('not valid GeoJSON')
  await expect(loadStoryFromFiles([])).rejects.toThrow(
    'story.md or story.json at its top level'
  )
})

const markdownManifest = `---
title: A trail
layers: []
---
## The first step

\`\`\`map
center: [-4, 56]
zoom: 8
\`\`\`

A **rocky** trail.
`

test.each([404, 200])(
  'loads Markdown at a project subpath when an old JSON link returns %s',
  async status => {
    vi.stubGlobal('window', {
      location: { href: 'https://example.test/atlas/' }
    })
    const fetchMock = vi.fn(
      async (url: URL) =>
        new Response(url.pathname.endsWith('.md') ? markdownManifest : '', {
          status: url.pathname.endsWith('.md') ? 200 : status,
          headers: {
            'content-type': url.pathname.endsWith('.md')
              ? 'text/markdown'
              : 'text/html'
          }
        })
    )
    vi.stubGlobal('fetch', fetchMock)
    const loaded = await loadStoryFromUrl('stories/trail/story.json')
    expect(loaded.story.chapters[0].body).toBe('A **rocky** trail.')
    expect(fetchMock).toHaveBeenLastCalledWith(
      new URL('https://example.test/atlas/stories/trail/story.md'),
      { credentials: 'omit' }
    )
  }
)

test('Markdown images are loaded once, stay inside the package and are disposed', async () => {
  const withImages =
    markdownManifest +
    `

![A shore](./assets/photo.svg)
![Again][photo]

[photo]: assets/photo.svg
`
  const revoke = vi.spyOn(URL, 'revokeObjectURL')
  const loaded = await loadStoryFromFiles([
    file('story.md', withImages),
    file('assets/photo.svg', '<svg xmlns="http://www.w3.org/2000/svg"/>')
  ])
  expect(Object.keys(loaded.images)).toEqual(['assets/photo.svg'])
  const url = loaded.images['assets/photo.svg']
  loaded.dispose()
  expect(revoke).toHaveBeenCalledWith(url)
  await expect(
    loadStoryFromFiles([
      file('story.md', withImages.replace('./assets/photo.svg', '../photo.svg'))
    ])
  ).rejects.toThrow('relative file')
})

test('validates chapter references, coordinates and unique IDs', () => {
  const badReference = structuredClone(example)
  badReference.chapters[0].layers = ['unknown']
  expect(() => parseStory(badReference)).toThrow('existing layer IDs')
  const badCamera = structuredClone(example)
  badCamera.chapters[0].camera.center = [52, 120]
  expect(() => parseStory(badCamera)).toThrow('[longitude, latitude]')
  const duplicate = structuredClone(example)
  duplicate.chapters[1].id = duplicate.chapters[0].id
  expect(() => parseStory(duplicate)).toThrow('unique IDs')
})

test('supports declarative basemaps, camera bearings, shaded areas and measured statistics', () => {
  const parsed = parseStory({
    ...example,
    layers: [{ ...example.layers[0], fillOpacity: 0.3, strokeWidth: 0 }],
    chapters: [
      {
        ...example.chapters[0],
        camera: { center: [0, 0], zoom: 4, rotation: -25 },
        basemap: 'imagery',
        mapNote: 'Illustrative area, not observed extent',
        stat: {
          value: '+1.28 C',
          label: 'Global mean',
          detail: 'Relative to 1951-1980'
        }
      }
    ]
  })
  expect(parsed.chapters[0]).toMatchObject({
    basemap: 'imagery',
    camera: { rotation: -25 },
    stat: { value: '+1.28 C' }
  })
  expect(parsed.layers[0].fillOpacity).toBe(0.3)
  expect(parsed.layers[0].strokeWidth).toBe(0)
  expect(parseStory(example).chapters[0].camera.rotation).toBe(0)
  expect(() =>
    parseStory({
      ...example,
      chapters: [
        {
          ...example.chapters[0],
          camera: { center: [0, 0], zoom: 4, rotation: 361 }
        }
      ]
    })
  ).toThrow('rotation')
  expect(() =>
    parseStory({
      ...example,
      layers: [{ ...example.layers[0], fillOpacity: 2 }]
    })
  ).toThrow('fillOpacity')
  expect(() =>
    parseStory({
      ...example,
      layers: [{ ...example.layers[0], strokeWidth: -1 }]
    })
  ).toThrow('strokeWidth')
})

test('requires self-contained assets rather than external or parent paths', () => {
  for (const src of [
    '../route.geojson',
    'https://example.test/route.geojson',
    '/route.geojson'
  ]) {
    const invalid = structuredClone(example)
    invalid.layers[0].src = src
    expect(() => parseStory(invalid)).toThrow('relative file')
  }
})

test('releases local image URLs when a story closes', async () => {
  const withImage = {
    ...example,
    chapters: [
      {
        ...example.chapters[0],
        image: {
          src: 'assets/photo.svg',
          alt: 'An example illustration'
        }
      }
    ]
  }
  const revoke = vi.spyOn(URL, 'revokeObjectURL')
  const loaded = await loadStoryFromFiles([
    file('story.json', JSON.stringify(withImage)),
    ...assets.map(asset => file(asset.path, asset.contents)),
    file('assets/photo.svg', '<svg xmlns="http://www.w3.org/2000/svg"/>')
  ])
  const url = loaded.images['assets/photo.svg']
  expect(url).toMatch(/^blob:/)
  loaded.dispose()
  expect(revoke).toHaveBeenCalledWith(url)
})
