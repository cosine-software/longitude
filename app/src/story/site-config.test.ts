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

test('publisher branding is optional and requires safe links and packaged logos', () => {
  expect(
    parseSiteConfig({ ...config, publisher: undefined })
  ).not.toHaveProperty('publisher')
  const publisher = {
    name: 'Example Studio',
    url: 'https://example.test/',
    logo: 'branding/studio-mark.svg'
  }
  expect(parseSiteConfig({ ...config, publisher }).publisher).toEqual(publisher)
  for (const url of [
    'javascript:alert(1)',
    'http://example.test/',
    'not a URL'
  ]) {
    expect(() =>
      parseSiteConfig({ ...config, publisher: { ...publisher, url } })
    ).toThrow('HTTPS')
  }
  for (const logo of [
    '../mark.svg',
    '/mark.svg',
    'https://example.test/mark.svg',
    'mark.svg?tracking=1'
  ]) {
    expect(() =>
      parseSiteConfig({ ...config, publisher: { ...publisher, logo } })
    ).toThrow('local')
  }
})

test('the optional story invitation requires complete copy and a safe contact link', () => {
  const withInvitation = (invitation: unknown) => ({
    ...config,
    library: { ...config.library, invitation }
  })
  expect(parseSiteConfig(withInvitation(undefined)).library).not.toHaveProperty(
    'invitation'
  )
  const invitation = {
    eyebrow: 'Make it yours',
    title: 'Tell your story.',
    description: 'Bring your places to life.',
    linkLabel: 'Contact the studio',
    url: 'https://example.test/'
  }
  expect(
    parseSiteConfig(withInvitation(invitation)).library.invitation
  ).toEqual(invitation)
  expect(() =>
    parseSiteConfig(withInvitation({ ...invitation, title: '' }))
  ).toThrow('invitation.title')
  for (const url of [
    'javascript:alert(1)',
    'http://example.test/',
    '/contact'
  ]) {
    expect(() =>
      parseSiteConfig(withInvitation({ ...invitation, url }))
    ).toThrow('HTTPS')
  }
})

test('accepts OpenMapTiles TileJSON URLs without XYZ placeholders but rejects unknown formats', () => {
  const withFormat = (format: string) => ({
    ...config,
    basemaps: [
      { ...config.basemaps[0], format, url: 'https://example.test/tiles.json' }
    ]
  })
  expect(parseSiteConfig(withFormat('openmaptiles')).basemaps[0].url).toBe(
    'https://example.test/tiles.json'
  )
  expect(() => parseSiteConfig(withFormat('xyz'))).toThrow('placeholders')
  expect(() => parseSiteConfig(withFormat('unknown'))).toThrow('format')
})
