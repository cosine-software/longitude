// @vitest-environment node
import Feature from 'ol/Feature'
import { afterEach, expect, test, vi } from 'vitest'
import { createBasemap } from './basemap'
import { parseSiteConfig } from './site-config'
import { readFile } from 'node:fs/promises'

const config = parseSiteConfig(
  JSON.parse(
    await readFile(new URL('../../public/site.json', import.meta.url), 'utf8')
  )
)
const provider = {
  ...config.basemaps[0],
  format: 'openmaptiles' as const,
  url: 'https://example.test/tiles.json'
}
const metadata = {
  tiles: ['https://example.test/{z}/{x}/{y}.pbf'],
  maxzoom: 14
}
afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

test('loads a keyless TileJSON source and suppresses labels, buildings and minor clutter', async () => {
  const fetchMock = vi
    .fn()
    .mockResolvedValue(new Response(JSON.stringify(metadata)))
  vi.stubGlobal('fetch', fetchMock)
  const abort = new AbortController()
  const layer = createBasemap(provider, 'Data attribution', abort.signal)
  expect(fetchMock).not.toHaveBeenCalled()
  layer.setVisible(true)
  await vi.waitFor(() => expect(layer.getSource()).not.toBeNull())
  expect(fetchMock).toHaveBeenCalledWith(provider.url, {
    signal: abort.signal,
    credentials: 'omit'
  })
  expect(layer.getSource()?.getTileGrid()?.getMaxZoom()).toBe(14)
  const style =
    'getStyleFunction' in layer ? layer.getStyleFunction()! : undefined
  expect(style).toBeDefined()
  expect(
    style!(new Feature({ layer: 'transportation', class: 'minor' }), 1)
  ).toBeTruthy()
  expect(style!(new Feature({ layer: 'water' }), 1)).toBeTruthy()
  expect(style!(new Feature({ layer: 'poi', name: 'Cafe' }), 1)).toBeUndefined()
  expect(style!(new Feature({ layer: 'building' }), 1)).toBeUndefined()
  expect(
    style!(new Feature({ layer: 'transportation', class: 'path' }), 1)
  ).toBeUndefined()
})

test('rejects unsafe TileJSON tile URLs instead of requesting them', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          ...metadata,
          tiles: ['http://example.test/{z}/{x}/{y}.pbf']
        })
      )
    )
  )
  const error = vi.spyOn(console, 'error').mockImplementation(() => {})
  const layer = createBasemap(
    provider,
    'Data attribution',
    new AbortController().signal
  )
  layer.setVisible(true)
  await vi.waitFor(() => expect(error).toHaveBeenCalled())
  expect(layer.getSource()).toBeNull()
})

test('does not attach late tile sources after the map is disposed', async () => {
  let finish!: (response: Response) => void
  vi.stubGlobal(
    'fetch',
    vi.fn(
      () =>
        new Promise<Response>(resolve => {
          finish = resolve
        })
    )
  )
  const abort = new AbortController()
  const layer = createBasemap(provider, 'Data attribution', abort.signal)
  layer.setVisible(true)
  abort.abort()
  finish(new Response(JSON.stringify(metadata)))
  await new Promise(resolve => setTimeout(resolve, 0))
  expect(layer.getSource()).toBeNull()
})
