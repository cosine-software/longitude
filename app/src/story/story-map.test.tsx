import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { fromLonLat } from 'ol/proj'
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
    attributionUrl: 'https://example.test/atlas'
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

test('animated chapter cameras reach their destinations when basemaps change', () => {
  const props = { loaded, basemaps, eyebrow: 'A voyage', onInteract: vi.fn() }
  const { rerender } = render(<StoryMap {...props} chapter={chapters[0]} />)
  const view = maps[0].getView()

  for (const next of chapters.slice(1)) {
    rerender(<StoryMap {...props} chapter={next} />)
    act(() => vi.advanceTimersByTime(2000))

    const center = fromLonLat(next.camera.center)
    expect(view.getCenter()?.[0]).toBeCloseTo(center[0])
    expect(view.getCenter()?.[1]).toBeCloseTo(center[1])
    expect(view.getZoom()).toBeCloseTo(next.camera.zoom)
    expect(view.getRotation()).toBeCloseTo(
      ((next.camera.rotation ?? 0) * Math.PI) / 180
    )
    expect(view.getAnimating()).toBe(false)
  }
})

test('manual basemap zoom limits do not cancel restoring the authored chapter view', () => {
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
  const view = maps[0].getView()
  fireEvent.change(screen.getByRole('combobox', { name: 'Map style' }), {
    target: { value: 'imagery' }
  })
  expect(view.getMaxZoom()).toBe(8)
  expect(view.getZoom()).toBeCloseTo(8)

  fireEvent.click(
    screen.getByRole('button', { name: 'Return to chapter view' })
  )
  act(() => vi.advanceTimersByTime(2000))
  expect(view.getMaxZoom()).toBe(19)
  expect(view.getZoom()).toBeCloseTo(initial.camera.zoom)
})
