import {
  cleanup,
  act,
  fireEvent,
  render,
  screen,
  waitFor
} from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import type { Chapter, LoadedStory } from './model'
import { loadStoryFromUrl } from './load-story'
import StoryApp from './story-app'
import { loadCatalog } from './catalog'
import { loadSiteConfig } from './site-config'
import type { SiteConfig } from './site-config'

vi.mock('./load-story', () => ({
  loadStoryFromUrl: vi.fn()
}))
vi.mock('./catalog', () => ({ loadCatalog: vi.fn() }))
vi.mock('./site-config', () => ({ loadSiteConfig: vi.fn() }))
vi.mock('./story-map', () => ({
  default: ({
    chapter,
    onInteract
  }: {
    chapter: Chapter
    onInteract: () => void
  }) => (
    <div data-testid="map" onPointerDown={onInteract}>
      {chapter.title}
    </div>
  )
}))

const site: SiteConfig = {
  name: 'Trail atlas',
  brandSuffix: '',
  title: 'The walking atlas',
  tagline: 'A story on every trail.',
  description: 'Places on foot.',
  theme: {
    paper: '#f5f3ec',
    ink: '#23332d',
    muted: '#7b8175',
    line: '#dedfd3',
    accent: '#ad6d36'
  },
  library: {
    eyebrow: 'Journeys on foot',
    heading: 'History, one\njourney at a time.',
    emphasis: 'journey',
    description: 'Choose a trail.',
    footerTitle: 'A walking collection.',
    footerDescription: 'Maps and stories.',
    footerNote: 'Keep exploring.'
  },
  reader: {
    byline: 'A trail story',
    mapEyebrow: 'Along the way',
    endingTitle: 'The end of the trail.',
    endingSubtitle: 'Keep walking.',
    playbackSeconds: 20
  },
  basemaps: [
    {
      id: 'atlas',
      name: 'Atlas',
      appearance: 'dark',
      maxZoom: 19,
      url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: 'OpenStreetMap contributors',
      attributionUrl: 'https://www.openstreetmap.org/copyright'
    }
  ]
}

const loaded = (): LoadedStory => ({
  story: {
    version: 1,
    title: 'The trail',
    subtitle: 'A story in two places',
    credit: '',
    layers: [],
    chapters: ['departure', 'arrival'].map((id, index) => ({
      id,
      title: index ? 'The summit.' : 'The first step.',
      eyebrow: '',
      date: '',
      body: ['An original story paragraph.'],
      camera: { center: [index, 52], zoom: 8 },
      layers: []
    }))
  },
  layers: {},
  images: {},
  source: 'example',
  dispose: vi.fn()
})

beforeEach(() => {
  vi.mocked(loadSiteConfig).mockResolvedValue(structuredClone(site))
  window.history.replaceState(null, '', '/?story=/stories/test/story.json')
  vi.mocked(loadCatalog).mockResolvedValue([
    {
      id: 'test',
      title: 'The trail.',
      subtitle: 'A story in two places',
      description: 'A journey to the summit.',
      period: '1900',
      region: 'The mountains',
      category: 'Exploration',
      src: 'test/story.json',
      color: '#e7b66c',
      preview: [
        [0, 52],
        [1, 53]
      ]
    }
  ])
  vi.stubGlobal('matchMedia', () => ({ matches: true }))
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    }
  )
  HTMLElement.prototype.scrollIntoView = vi.fn(function (this: HTMLElement) {
    if (!this.parentElement) return
    this.parentElement.scrollTop = Number(this.dataset.index) * 1000
    this.parentElement.dispatchEvent(new Event('scroll'))
  })
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
    function (this: HTMLElement) {
      return new DOMRect(
        0,
        this.classList.contains('chapter')
          ? Number(this.dataset.index) * 1000 -
              (this.parentElement?.scrollTop || 0)
          : 0,
        400,
        1000
      )
    }
  )
  vi.mocked(loadStoryFromUrl).mockResolvedValue(loaded())
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

test('playback advances after twenty seconds, stops at the end and can be replayed manually', async () => {
  render(<StoryApp />)
  await screen.findByTestId('map')
  vi.useFakeTimers({
    toFake: [
      'setTimeout',
      'clearTimeout',
      'requestAnimationFrame',
      'cancelAnimationFrame'
    ]
  })
  fireEvent.click(screen.getByRole('button', { name: 'Play story' }))
  await act(async () => {
    vi.advanceTimersByTime(19999)
  })
  expect(screen.getByTestId('map').textContent).toBe('The first step.')
  await act(async () => {
    vi.advanceTimersByTime(100)
  })
  expect(screen.getByTestId('map').textContent).toBe('The summit.')
  expect(
    screen.getByRole('button', { name: 'Play story' }).hasAttribute('disabled')
  ).toBe(true)
  await act(async () => {
    vi.advanceTimersByTime(60000)
  })
  expect(screen.getByTestId('map').textContent).toBe('The summit.')
  fireEvent.click(screen.getByRole('button', { name: 'Read the story again' }))
  await act(async () => {
    vi.advanceTimersByTime(100)
  })
  expect(
    screen.getByRole('button', { name: 'Play story' }).hasAttribute('disabled')
  ).toBe(false)
})

test('map exploration pauses playback and a changed pace controls the next advance', async () => {
  render(<StoryApp />)
  await screen.findByTestId('map')
  vi.useFakeTimers({
    toFake: [
      'setTimeout',
      'clearTimeout',
      'requestAnimationFrame',
      'cancelAnimationFrame'
    ]
  })
  fireEvent.click(screen.getByRole('button', { name: 'Play story' }))
  fireEvent.pointerDown(screen.getByTestId('map'))
  await act(async () => {
    vi.advanceTimersByTime(30000)
  })
  expect(screen.getByTestId('map').textContent).toBe('The first step.')
  expect(
    screen
      .getByRole('button', { name: 'Play story' })
      .getAttribute('aria-pressed')
  ).toBe('false')
  fireEvent.change(
    screen.getByRole('combobox', { name: 'Playback step time' }),
    { target: { value: '10' } }
  )
  fireEvent.click(screen.getByRole('button', { name: 'Play story' }))
  await act(async () => {
    vi.advanceTimersByTime(10100)
  })
  expect(screen.getByTestId('map').textContent).toBe('The summit.')
})

test('manual scrolling and a hidden tab pause playback', async () => {
  render(<StoryApp />)
  await screen.findByTestId('map')
  fireEvent.click(screen.getByRole('button', { name: 'Play story' }))
  fireEvent.wheel(screen.getByRole('article', { name: 'Narrative chapters' }))
  expect(screen.queryByRole('button', { name: 'Pause playback' })).toBeNull()
  fireEvent.click(screen.getByRole('button', { name: 'Play story' }))
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(true)
  fireEvent(document, new Event('visibilitychange'))
  expect(screen.queryByRole('button', { name: 'Pause playback' })).toBeNull()
})

test('opens a story without authentication and synchronises chapter controls with the map', async () => {
  render(<StoryApp />)
  expect((await screen.findByTestId('map')).textContent).toBe('The first step.')
  fireEvent.click(screen.getByRole('button', { name: 'Next chapter' }))
  await waitFor(() =>
    expect(screen.getByTestId('map').textContent).toBe('The summit.')
  )
  expect(window.location.hash).toBe('#chapter=arrival')
  fireEvent.keyDown(window, { key: 'ArrowLeft' })
  await waitFor(() =>
    expect(screen.getByTestId('map').textContent).toBe('The first step.')
  )
})

test('does not invite scrolling to a nonexistent chapter in a one-chapter story', async () => {
  const single = loaded()
  single.story.chapters = single.story.chapters.slice(0, 1)
  vi.mocked(loadStoryFromUrl).mockResolvedValue(single)
  render(<StoryApp />)
  await screen.findByTestId('map')
  expect(screen.queryByText('Scroll to discover')).toBeNull()
  expect(
    screen
      .getByRole('button', { name: 'Next chapter' })
      .hasAttribute('disabled')
  ).toBe(true)
})

test('starts with the library and opens a chosen story with a shareable URL', async () => {
  window.history.replaceState(null, '', '/')
  render(<StoryApp />)
  expect(
    await screen.findByRole('heading', { name: /History, one/ })
  ).toBeTruthy()
  expect(loadStoryFromUrl).not.toHaveBeenCalled()
  expect(screen.queryByRole('button', { name: /Open a story/ })).toBeNull()
  fireEvent.click(await screen.findByRole('link', { name: /The trail/ }))
  await screen.findByTestId('map')
  expect(screen.queryByRole('button', { name: /Open a story/ })).toBeNull()
  expect(loadStoryFromUrl).toHaveBeenCalledWith('/stories/test/story.json')
  expect(new URLSearchParams(window.location.search).get('story')).toBe(
    '/stories/test/story.json'
  )
  fireEvent.click(screen.getByRole('button', { name: 'All stories' }))
  await screen.findByRole('heading', { name: /History, one/ })
  expect(window.location.search).toBe('')
  expect(screen.queryByTestId('map')).toBeNull()
})

test('browser history returns to the library and can restore a selected story', async () => {
  render(<StoryApp />)
  await screen.findByTestId('map')
  window.history.replaceState(null, '', '/')
  fireEvent.popState(window)
  await screen.findByRole('heading', { name: /History, one/ })
  window.history.replaceState(
    null,
    '',
    '/?story=/stories/test/story.json#chapter=arrival'
  )
  fireEvent.popState(window)
  await waitFor(() =>
    expect(screen.getByTestId('map').textContent).toBe('The summit.')
  )
})

test('shows source links at the end of a sourced story', async () => {
  const sourced = loaded()
  sourced.story.sources = [
    { title: 'Museum collection', url: 'https://example.test/history' }
  ]
  vi.mocked(loadStoryFromUrl).mockResolvedValue(sourced)
  render(<StoryApp />)
  await screen.findByTestId('map')
  fireEvent.click(screen.getByText('Sources & further reading'))
  expect(
    screen.getByRole('link', { name: /Museum collection/ }).getAttribute('href')
  ).toBe('https://example.test/history')
})

test('a failed catalog can be retried', async () => {
  window.history.replaceState(null, '', '/')
  vi.mocked(loadCatalog).mockRejectedValueOnce(
    new Error('Library unavailable.')
  )
  render(<StoryApp />)
  expect((await screen.findByRole('alert')).textContent).toContain(
    'Library unavailable.'
  )
  fireEvent.click(screen.getByRole('button', { name: /Try again/ }))
  expect(await screen.findByRole('link', { name: /The trail/ })).toBeTruthy()
})

test('returning to the library cancels an outstanding story selection', async () => {
  let resolve!: (value: LoadedStory) => void
  vi.mocked(loadStoryFromUrl).mockReturnValue(
    new Promise(done => {
      resolve = done
    })
  )
  render(<StoryApp />)
  fireEvent.click(await screen.findByRole('button', { name: 'All stories' }))
  await screen.findByRole('link', { name: /The trail/ })
  const cancelled = loaded()
  resolve(cancelled)
  await waitFor(() => expect(cancelled.dispose).toHaveBeenCalledOnce())
  expect(screen.queryByTestId('map')).toBeNull()
  expect(window.location.search).toBe('')
})

test('publisher branding links to the product suite and its logo works under a repository subpath', async () => {
  window.history.replaceState(null, '', '/atlas/')
  vi.mocked(loadSiteConfig).mockResolvedValue({
    ...site,
    publisher: {
      name: 'Example Studio',
      url: 'https://example.test/',
      logo: 'branding/studio-mark.svg'
    }
  })
  render(<StoryApp />)
  const publisher = await screen.findByRole('link', { name: /Example Studio/ })
  expect(publisher.getAttribute('href')).toBe('https://example.test/')
  expect(publisher.querySelector('img')?.src).toBe(
    `${window.location.origin}/atlas/branding/studio-mark.svg`
  )
  expect(document.querySelector('.library-seal')).toBeNull()
  fireEvent.click(await screen.findByRole('link', { name: /The trail/ }))
  await screen.findByTestId('map')
  expect(screen.getByRole('link', { name: /Example Studio/ })).toBe(publisher)
})

test.each([false, true])(
  'the invitation opens a contact link, not a story (empty collection: %s)',
  async empty => {
    window.history.replaceState(null, '', '/atlas/')
    vi.mocked(loadSiteConfig).mockResolvedValue({
      ...site,
      library: {
        ...site.library,
        invitation: {
          eyebrow: 'Your next chapter',
          title: 'Tell your story.',
          description: 'Bring your places to life on your own website.',
          linkLabel: 'Contact Example Studio',
          url: 'https://example.test/contact'
        }
      }
    })
    if (empty) vi.mocked(loadCatalog).mockResolvedValue([])
    render(<StoryApp />)
    const contact = await screen.findByRole('link', {
      name: /Contact Example Studio/
    })
    expect(contact.getAttribute('href')).toBe('https://example.test/contact')
    expect(contact.querySelector('img')?.src).toBe(
      `${window.location.origin}/atlas/story-invitation.svg`
    )
    expect(
      screen.getByText(`${empty ? '00' : '01'} journeys to explore`)
    ).toBeTruthy()
    contact.addEventListener('click', event => event.preventDefault())
    fireEvent.click(contact)
    expect(loadStoryFromUrl).not.toHaveBeenCalled()
    expect(window.location.pathname).toBe('/atlas/')
    expect(window.location.search).toBe('')
  }
)

test('a fork supplies its branding, landing copy, theme and reader copy through site data', async () => {
  window.history.replaceState(null, '', '/my-atlas/')
  const custom = structuredClone(site)
  custom.name = 'Family atlas'
  custom.title = 'Our places'
  custom.theme.accent = '#123456'
  custom.library.heading = 'A family atlas'
  custom.library.emphasis = ''
  vi.mocked(loadSiteConfig).mockResolvedValue(custom)
  render(<StoryApp />)
  expect(
    await screen.findByRole('heading', { name: 'A family atlas' })
  ).toBeTruthy()
  expect(
    screen.getByRole('link', { name: 'Family atlas story library' }).textContent
  ).toBe('Family atlas')
  expect(screen.getByText('Choose a trail.')).toBeTruthy()
  expect(document.querySelector('.publisher-link')).toBeNull()
  expect(document.querySelector('.story-invitation')).toBeNull()
  expect(document.title).toBe('Our places')
  expect(document.documentElement.style.getPropertyValue('--accent')).toBe(
    '#123456'
  )
  fireEvent.click(await screen.findByRole('link', { name: /The trail/ }))
  await screen.findByTestId('map')
  expect(loadStoryFromUrl).toHaveBeenCalledWith(
    '/my-atlas/stories/test/story.json'
  )
  expect(screen.getByText('A trail story')).toBeTruthy()
  expect(screen.getByText('The end of the trail.')).toBeTruthy()
  expect(document.title).toBe('The trail - Family atlas')
})

test('an empty collection is ready for new stories, not stuck loading', async () => {
  window.history.replaceState(null, '', '/')
  vi.mocked(loadCatalog).mockResolvedValue([])
  render(<StoryApp />)
  expect(await screen.findByText(/No stories yet/)).toBeTruthy()
  expect(screen.queryByText('Opening the atlas...')).toBeNull()
})

test('static map previews resolve under a repository subpath and their credits do not open the story', async () => {
  window.history.replaceState(null, '', '/atlas/')
  vi.mocked(loadCatalog).mockResolvedValue([
    {
      id: 'walk',
      title: 'The trail.',
      subtitle: 'A walk in the hills',
      description: 'Follow this trail.',
      period: '1900',
      region: 'Hills',
      category: 'Walking',
      src: 'walk/story.md',
      color: '#e7b66c',
      previewImage: {
        src: 'walk/assets/preview.jpg',
        alt: 'A map of the trail through the hills',
        credits: [{ label: 'Map data', url: 'https://example.test/credits' }]
      }
    }
  ])
  render(<StoryApp />)
  const image = await screen.findByRole('img', {
    name: 'A map of the trail through the hills'
  })
  expect(image.getAttribute('src')).toBe(
    '/atlas/stories/walk/assets/preview.jpg'
  )
  const credit = screen.getByRole('link', { name: 'Map data' })
  credit.addEventListener('click', event => event.preventDefault())
  fireEvent.click(credit)
  expect(loadStoryFromUrl).not.toHaveBeenCalled()
  fireEvent.click(screen.getByRole('link', { name: /The trail/ }))
  await screen.findByTestId('map')
  expect(loadStoryFromUrl).toHaveBeenCalledWith('/atlas/stories/walk/story.md')
})

test('a missing site configuration is explained and can be retried', async () => {
  vi.mocked(loadSiteConfig).mockRejectedValueOnce(
    new Error('Missing site.json.')
  )
  render(<StoryApp />)
  expect((await screen.findByRole('alert')).textContent).toBe(
    'Missing site.json.'
  )
  fireEvent.click(screen.getByRole('button', { name: /Try again/ }))
  expect(await screen.findByTestId('map')).toBeTruthy()
})
