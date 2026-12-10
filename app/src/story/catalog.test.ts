// @vitest-environment node
import { readFile } from 'node:fs/promises'
import { expect, test } from 'vitest'
import GeoJSON from 'ol/format/GeoJSON'
import { check } from '@placemarkio/check-geojson'
import { parseCatalog } from './catalog'
import { parseStory, parseStoryDocument } from './load-story'
import { parseSiteConfig } from './site-config'
import { markdownImagePaths } from './markdown'

const root = new URL('../../public/stories/', import.meta.url)
const raw = JSON.parse(await readFile(new URL('catalog.json', root), 'utf8'))
const site = parseSiteConfig(
  JSON.parse(await readFile(new URL('../site.json', root), 'utf8'))
)
const entry = {
  id: 'sample',
  title: 'A trail',
  subtitle: 'A walk',
  description: 'Follow a trail',
  period: 'Summer',
  region: 'Hills',
  category: 'Walking',
  src: 'sample/story.md',
  color: '#b9d1c2',
  preview: [
    [0, 52],
    [1, 53]
  ]
}

test('every configured catalog entry opens a self-contained and renderable story', async () => {
  const catalog = parseCatalog(raw)
  for (const entry of catalog) {
    const manifest = new URL(entry.src, root)
    const story = parseStoryDocument(
      await readFile(manifest, 'utf8'),
      entry.src
    )
    for (const layer of story.layers) {
      const data = check(await readFile(new URL(layer.src, manifest), 'utf8'))
      const features = new GeoJSON().readFeatures(data, {
        dataProjection: 'EPSG:4326',
        featureProjection: 'EPSG:3857'
      })
      for (const feature of features) {
        expect(feature.getGeometry()?.getExtent().every(Number.isFinite)).toBe(
          true
        )
      }
    }
    for (const chapter of story.chapters) {
      if (chapter.basemap)
        expect(site.basemaps.some(base => base.id === chapter.basemap)).toBe(
          true
        )
      if (chapter.image) await readFile(new URL(chapter.image.src, manifest))
      if (typeof chapter.body === 'string')
        for (const path of markdownImagePaths(chapter.body))
          await readFile(new URL(path, manifest))
    }
  }
})

test('rejects catalog entries that cannot be opened safely or drawn', () => {
  expect(() => parseCatalog([entry, entry])).toThrow('unique IDs')
  expect(() => parseCatalog([{ ...entry, src: '../story.json' }])).toThrow(
    'path'
  )
  const badPreview = [
    [0, 200],
    [1, 52]
  ]
  expect(() => parseCatalog([{ ...entry, preview: badPreview }])).toThrow(
    'longitude/latitude'
  )
  expect(() => parseCatalog([{ ...entry, previewDashed: 'yes' }])).toThrow(
    'boolean'
  )
})

test('a fork may replace the demo stories, use arbitrary IDs, or start with an empty collection', () => {
  expect(parseCatalog([])).toEqual([])
  const custom = { ...entry, id: 'our-summer-walk', previewDashed: true }
  expect(parseCatalog([custom])).toEqual([custom])
})

test('source links are optional for existing packages but cannot execute code', () => {
  const minimal = {
    version: 1,
    title: 'Test',
    layers: [],
    chapters: [
      {
        id: 'one',
        title: 'One',
        body: ['Text'],
        camera: { center: [0, 0], zoom: 2 },
        layers: []
      }
    ]
  }
  expect(parseStory(minimal).sources).toEqual([])
  expect(() =>
    parseStory({
      ...minimal,
      sources: [{ title: 'Not a source', url: 'javascript:alert(1)' }]
    })
  ).toThrow('HTTPS')
})
