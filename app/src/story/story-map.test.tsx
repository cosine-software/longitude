import { act, cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { fromLonLat } from 'ol/proj'
import { containsCoordinate } from 'ol/extent'
import type VectorLayer from 'ol/layer/Vector'
import type { Style } from 'ol/style'
import type { Chapter, LoadedStory } from './model'
import type { SiteConfig } from './site-config'
import StoryMap from './story-map'

const { maps } = vi.hoisted(() => ({ maps: [] as import('ol').Map[] }))

vi.mock('ol', async importOriginal => {
  const ol = await importOriginal<typeof import('ol')>()
  return {
    ...ol,
    Map: class extends ol.Map {
      constructor(options: ConstructorParameters<typeof ol.Map>[0]) {
        super({ ...options, target: undefined })
        this.setSize([1024, 768])
        maps.push(this)
      }
    }
  }
})

const basemaps: SiteConfig['basemaps'] = [
  {
    id: 'atlas',
    name: 'Atlas',
    appearance: 'dark',
    maxZoom: 19,
    url: 'https://example.test/atlas/{z}/{x}/{y}.png',
    attribution: 'Atlas credit',
    attributionUrl: 'https://example.test/atlas',
    attributionLinks: [
      { label: 'Map data credit', url: 'https://example.test/data' },
      { label: 'Donate', url: 'https://example.test/donate' }
    ]
  },
  {
    id: 'imagery',
    name: 'Imagery',
    appearance: 'natural',
    maxZoom: 8,
    url: 'https://example.test/imagery/{z}/{x}/{y}.png',
    attribution: 'Imagery credit',
    attributionUrl: 'https://example.test/imagery'
  }
]

const chapter = (
  id: string,
  center: Chapter['camera']['center'],
  zoom: number,
  basemap = 'atlas',
  rotation = 0
): Chapter => ({
  id,
  title: id,
  eyebrow: '',
  date: '',
  body: ['A chapter.'],
  camera: { center, zoom, rotation },
  basemap,
  layers: []
})

const chapters = [
  chapter('departure', [-4, 50], 6),
  chapter('island', [-23, 15], 7, 'imagery', 18),
  chapter('arrival', [-38, -13], 12)
]

const loaded: LoadedStory = {
  story: {
    version: 1,
    title: 'A voyage',
    subtitle: '',
    credit: '',
    layers: [],
    chapters
  },
  layers: {},
  images: {},
  source: 'example',
  dispose: () => {}
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal('matchMedia', () => ({ matches: false }))
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    }
  )
})

afterEach(() => {
  cleanup()
  maps.length = 0
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

test('filled footprint layers can omit outlines and glows that exaggerate their extent', () => {
  const footprint: LoadedStory = {
    ...loaded,
    story: {
      ...loaded.story,
      layers: [
        {
          id: 'burns',
          name: 'Fire extent',
          src: 'burns.geojson',
          color: '#e59370',
          dashed: false,
          fillOpacity: 0.65,
          strokeWidth: 0
        }
      ]
    },
    layers: {
      burns: {
        type: 'FeatureCollection',
        features: [
          {
            type: 'Feature',
            properties: {},
            geometry: {
              type: 'Polygon',
              coordinates: [
                [
                  [0, 0],
                  [1, 0],
                  [1, 1],
                  [0, 0]
                ]
              ]
            }
          }
        ]
      }
    }
  }
  render(
    <StoryMap
      loaded={footprint}
      basemaps={basemaps}
      chapter={{ ...chapters[0], layers: ['burns'] }}
      eyebrow="Fire extent"
      onInteract={vi.fn()}
    />
  )
  const vector = maps[0].getLayers().getArray().at(-1) as VectorLayer
  const feature = vector.getSource()!.getFeatures()[0]
  const styles = vector.getStyleFunction()!(feature, 1) as Style[]
  expect(styles).toHaveLength(1)
  expect(styles[0].getStroke()).toBeNull()
  expect(styles[0].getFill()).not.toBeNull()
})

test('animated chapter cameras reach their destinations when basemaps change', () => {
  const props = { loaded, basemaps, eyebrow: 'A voyage', onInteract: vi.fn() }
  const { rerender } = render(<StoryMap {...props} chapter={chapters[0]} />)
  const view = maps[0].getView()

  for (const next of chapters.slice(1)) {
    rerender(<StoryMap {...props} chapter={next} />)
    act(() => vi.advanceTimersByTime(2500))

    const center = fromLonLat(next.camera.center)
    expect(view.getCenter()?.[0]).toBeCloseTo(center[0])
    expect(view.getCenter()?.[1]).toBeCloseTo(center[1])
    expect(view.getZoom()).toBeCloseTo(next.camera.zoom)
    expect(view.getRotation()).toBeCloseTo(
      ((next.camera.rotation ?? 0) * Math.PI) / 180
    )
    expect(view.getAnimating()).toBe(false)
    expect(view.getMaxZoom()).toBe(
      basemaps.find(base => base.id === next.basemap)?.maxZoom
    )
    expect(
      maps[0]
        .getLayers()
        .getArray()
        .slice(0, basemaps.length)
        .map(layer => layer.getVisible())
    ).toEqual(basemaps.map(base => base.id === next.basemap))
  }
})

test('long moves establish both locations before arriving, and reduced motion skips the flight', () => {
  const start = chapter('start', [0, 0], 8)
  const end = chapter('end', [90, 35], 8)
  const props = { loaded, basemaps, eyebrow: 'A voyage', onInteract: vi.fn() }
  const { rerender } = render(<StoryMap {...props} chapter={start} />)
  const view = maps[0].getView()
  rerender(<StoryMap {...props} chapter={end} />)
  act(() => vi.advanceTimersByTime(1000))
  const overview = view.calculateExtent([1024, 768])
  expect(containsCoordinate(overview, fromLonLat(start.camera.center))).toBe(
    true
  )
  expect(containsCoordinate(overview, fromLonLat(end.camera.center))).toBe(true)
  expect(view.getZoom()).toBeLessThan(4)
  expect(view.getAnimating()).toBe(true)
  act(() => vi.advanceTimersByTime(1500))
  expect(view.getCenter()?.[0]).toBeCloseTo(fromLonLat(end.camera.center)[0])
  expect(view.getZoom()).toBeCloseTo(8)
  expect(view.getAnimating()).toBe(false)
  vi.stubGlobal('matchMedia', () => ({ matches: true }))
  rerender(<StoryMap {...props} chapter={start} />)
  expect(view.getCenter()?.[0]).toBeCloseTo(0)
  expect(view.getZoom()).toBeCloseTo(8)
  expect(view.getAnimating()).toBe(false)
})

test('complete segments remain visible after resizing to a narrow map', () => {
  const segment = chapter('segment', [-38, -13], 12)
  segment.camera.fit = [
    [-24, 15],
    [-38, -13]
  ]
  render(
    <StoryMap
      loaded={loaded}
      basemaps={basemaps}
      eyebrow="A voyage"
      chapter={segment}
      onInteract={vi.fn()}
    />
  )
  const view = maps[0].getView()
  const desktopZoom = view.getZoom()!
  act(() => maps[0].setSize([390, 320]))
  const extent = view.calculateExtent([390, 320])
  for (const point of segment.camera.fit)
    expect(containsCoordinate(extent, fromLonLat(point))).toBe(true)
  expect(view.getZoom()).toBeLessThan(desktopZoom)
  expect(view.getAnimating()).toBe(false)
})

test('fitted date-line segments use the nearby world copy', () => {
  const segment = chapter('date-line', [180, 0], 10)
  segment.camera.fit = [
    [179, -10],
    [-179, 10]
  ]
  render(
    <StoryMap
      loaded={loaded}
      basemaps={basemaps}
      eyebrow="A voyage"
      chapter={segment}
      onInteract={vi.fn()}
    />
  )
  const view = maps[0].getView()
  expect(view.getCenter()?.[0]).toBeCloseTo(fromLonLat([180, 0])[0])
  expect(view.getZoom()).toBeGreaterThan(4)
})

test('maps have no interactive camera or basemap controls but preserve every provider credit', () => {
  const initial = chapters[2]
  render(
    <StoryMap
      loaded={loaded}
      basemaps={basemaps}
      eyebrow="A voyage"
      chapter={initial}
      onInteract={vi.fn()}
    />
  )
  expect(screen.queryAllByRole('button')).toHaveLength(0)
  expect(screen.queryAllByRole('combobox')).toHaveLength(0)
  const layer = maps[0].getLayers().item(0) as import('ol/layer/Tile').default
  const getAttributions = layer.getSource()?.getAttributions()
  const credits = getAttributions?.(maps[0].getView().getViewStateAndExtent())
  const markup = document.createElement('div')
  markup.innerHTML = Array.isArray(credits) ? credits.join('') : credits || ''
  expect(
    [...markup.querySelectorAll('a')].map(link => [link.textContent, link.href])
  ).toEqual([
    ['Atlas credit', 'https://example.test/atlas'],
    ['Map data credit', 'https://example.test/data'],
    ['Donate', 'https://example.test/donate']
  ])
})
