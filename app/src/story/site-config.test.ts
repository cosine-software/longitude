// @vitest-environment node
import { readFile } from 'node:fs/promises'
import { afterEach, expect, test, vi } from 'vitest'
import { loadSiteConfig, parseSiteConfig } from './site-config'

const config = JSON.parse(
  await readFile(new URL('../../public/site.json', import.meta.url), 'utf8')
)
afterEach(() => vi.unstubAllGlobals())

test('loads and validates the deployed site data rather than bundling copy into React', async () => {
  const fetchMock = vi
    .fn()
    .mockResolvedValue(new Response(JSON.stringify(config)))
  vi.stubGlobal('fetch', fetchMock)
  expect(await loadSiteConfig()).toEqual(parseSiteConfig(config))
  expect(fetchMock).toHaveBeenCalledWith('site.json', {
    credentials: 'omit',
    signal: undefined
  })
})

test('explains malformed branding, colors and heading emphasis', () => {
  expect(() => parseSiteConfig({ ...config, name: '' })).toThrow('site.name')
  expect(() =>
    parseSiteConfig({ ...config, theme: { ...config.theme, accent: 'red' } })
  ).toThrow('hex colors')
  expect(() =>
    parseSiteConfig({
      ...config,
      library: {
        ...config.library,
        heading: 'A family atlas',
        emphasis: 'history'
      }
    })
  ).toThrow('emphasis')
})

test('requires usable tile providers, attribution links and a bounded playback interval', () => {
  expect(() => parseSiteConfig({ ...config, basemaps: [] })).toThrow(
    'tile provider'
  )
  expect(() =>
    parseSiteConfig({
      ...config,
      basemaps: [config.basemaps[0], config.basemaps[0]]
    })
  ).toThrow('unique')
  expect(() =>
    parseSiteConfig({
      ...config,
      basemaps: [
        { ...config.basemaps[0], attributionUrl: 'javascript:alert(1)' }
      ]
    })
  ).toThrow('HTTPS')
  expect(() =>
    parseSiteConfig({
      ...config,
      reader: { ...config.reader, playbackSeconds: 0 }
    })
  ).toThrow('playbackSeconds')
})

test('accepts additional provider credits but rejects unsafe or malformed links', () => {
  const withCredits = (attributionLinks: unknown) => ({
    ...config,
    basemaps: [{ ...config.basemaps[0], attributionLinks }]
  })
  const links = [{ label: 'Data credit', url: 'https://example.test/data' }]
  expect(
    parseSiteConfig(withCredits(links)).basemaps[0].attributionLinks
  ).toEqual(links)
  expect(() => parseSiteConfig(withCredits('not an array'))).toThrow('array')
  expect(() =>
    parseSiteConfig(withCredits([{ label: '', url: links[0].url }]))
  ).toThrow('label')
  expect(() =>
    parseSiteConfig(
      withCredits([{ label: 'Data credit', url: 'javascript:alert(1)' }])
    )
  ).toThrow('HTTPS')
})
