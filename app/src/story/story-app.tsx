import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from 'react'
import { loadStoryFromUrl } from './load-story'
import type { LoadedStory } from './model'
import { Arrow, Compass } from './icons'
import StoryLibrary from './story-library'
import StoryMarkdown from './story-markdown'
import { loadSiteConfig } from './site-config'
import type { SiteConfig } from './site-config'
import './story.css'

const StoryMap = lazy(() => import('./story-map'))
const number = (value: number) => String(value).padStart(2, '0')

export default function StoryApp() {
  const [site, setSite] = useState<SiteConfig | null>(null)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    setError('')
    void loadSiteConfig(controller.signal)
      .then(config => {
        if (!controller.signal.aborted) setSite(config)
      })
      .catch(error => {
        if (!controller.signal.aborted)
          setError(
            error instanceof Error ? error.message : 'Could not load site.json.'
          )
      })
    return () => controller.abort()
  }, [attempt])
  if (site) return <ConfiguredStoryApp site={site} />
  return (
    <div className="story-app">
      <main className="welcome-panel">
        {error ? (
          <>
            <h1>Site configuration unavailable.</h1>
            <p role="alert">{error}</p>
            <button
              className="text-button"
              onClick={() => setAttempt(value => value + 1)}
            >
              Try again <Arrow />
            </button>
          </>
        ) : (
          <p role="status">Opening the atlas...</p>
        )}
      </main>
    </div>
  )
}

function ConfiguredStoryApp({ site }: { site: SiteConfig }) {
  const [loaded, setLoaded] = useState<LoadedStory | null>(null)
  const [active, setActive] = useState(0)
  const [showLibrary, setShowLibrary] = useState(
    !new URLSearchParams(window.location.search).has('story')
  )
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [playing, setPlaying] = useState(false)
  const [pace, setPace] = useState(site.reader.playbackSeconds)
  const pause = useCallback(() => setPlaying(false), [])
  const panel = useRef<HTMLElement>(null)
  const sections = useRef<(HTMLElement | null)[]>([])
  const current = useRef<LoadedStory | null>(null)
  const request = useRef(0)

  useEffect(() => {
    const root = document.documentElement
    const previous = Object.keys(site.theme).map(key => [
      key,
      root.style.getPropertyValue(`--${key}`)
    ])
    for (const [key, value] of Object.entries(site.theme))
      root.style.setProperty(`--${key}`, value)
    document.title = site.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', site.description)
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', site.theme.paper)
    return () => {
      for (const [key, value] of previous) {
        if (value) root.style.setProperty(`--${key}`, value)
        else root.style.removeProperty(`--${key}`)
      }
    }
  }, [site])

  const load = useCallback(
    async (read: () => Promise<LoadedStory>, url?: string, navigate = true) => {
      const id = ++request.current
      setPlaying(false)
      setLoading(true)
      setError('')
      try {
        const next = await read()
        if (id !== request.current) return next.dispose()
        if (navigate) {
          const address = new URL(window.location.href)
          if (url) address.searchParams.set('story', url)
          else address.searchParams.delete('story')
          address.hash = ''
          window.history.pushState(null, '', address)
        }
        current.current?.dispose()
        current.current = next
        const requested = new URLSearchParams(
          window.location.hash.slice(1)
        ).get('chapter')
        setActive(
          Math.max(
            0,
            next.story.chapters.findIndex(chapter => chapter.id === requested)
          )
        )
        setLoaded(next)
        setShowLibrary(false)
      } catch (error) {
        if (id === request.current) {
          setError(
            error instanceof Error
              ? error.message
              : 'This story could not be opened.'
          )
        }
      } finally {
        if (id === request.current) setLoading(false)
      }
    },
    []
  )

  const openLibrary = useCallback(
    (navigate = true) => {
      request.current++
      setPlaying(false)
      current.current?.dispose()
      current.current = null
      setLoaded(null)
      setLoading(false)
      setError('')
      setShowLibrary(true)
      document.title = site.title
      if (navigate) {
        const address = new URL(window.location.href)
        address.searchParams.delete('story')
        address.hash = ''
        window.history.pushState(null, '', address)
      }
    },
    [site.title]
  )

  useEffect(() => {
    const sync = () => {
      const url = new URLSearchParams(window.location.search).get('story')
      if (url) {
        setShowLibrary(false)
        void load(() => loadStoryFromUrl(url), url, false)
      } else openLibrary(false)
    }
    sync()
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      request.current++
      current.current?.dispose()
    }
  }, [load, openLibrary])

  useLayoutEffect(() => {
    sections.current[active]?.scrollIntoView({
      behavior: 'instant',
      block: 'start'
    })
    // Only reset the scroll position when a different story is opened.
  }, [loaded])

  useEffect(() => {
    if (!loaded || !panel.current) return
    const element = panel.current
    let frame = 0
    const update = () => {
      const line =
        element.getBoundingClientRect().top +
        Math.min(element.clientHeight * 0.3, 180)
      let next = 0
      sections.current.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= line) next = index
      })
      setActive(next)
    }
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        update()
      })
    }
    element.addEventListener('scroll', onScroll, { passive: true })
    const observer = new ResizeObserver(onScroll)
    observer.observe(element)
    update()
    return () => {
      element.removeEventListener('scroll', onScroll)
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [loaded])

  const goTo = useCallback(
    (index: number, manual = true) => {
      if (!loaded) return
      if (manual) setPlaying(false)
      const next = Math.max(
        0,
        Math.min(loaded.story.chapters.length - 1, index)
      )
      sections.current[next]?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
        block: 'start'
      })
    },
    [loaded]
  )

  useEffect(() => {
    if (!playing || !loaded) return
    if (active === loaded.story.chapters.length - 1) {
      setPlaying(false)
      return
    }
    const timer = window.setTimeout(() => goTo(active + 1, false), pace * 1000)
    return () => window.clearTimeout(timer)
  }, [playing, loaded, active, pace, goTo])

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) pause()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [pause])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (
        showLibrary ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.defaultPrevented ||
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLSelectElement ||
        event.target instanceof HTMLTextAreaElement ||
        (event.target instanceof HTMLElement && event.target.isContentEditable)
      )
        return
      if (['ArrowDown', 'ArrowRight', 'PageDown'].includes(event.key)) {
        event.preventDefault()
        goTo(active + 1)
      } else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(event.key)) {
        event.preventDefault()
        goTo(active - 1)
      }
    }
    const onHash = () => {
      const id = new URLSearchParams(window.location.hash.slice(1)).get(
        'chapter'
      )
      const index =
        loaded?.story.chapters.findIndex(chapter => chapter.id === id) ?? -1
      if (index >= 0) goTo(index)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('hashchange', onHash)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('hashchange', onHash)
    }
  }, [active, goTo, loaded, showLibrary])

  useEffect(() => {
    if (!loaded) return
    const chapter = loaded.story.chapters[active]
    document.title = `${loaded.story.title} - ${site.name}`
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}${window.location.search}#chapter=${encodeURIComponent(chapter.id)}`
    )
  }, [active, loaded, site.name])

  const chapter = loaded?.story.chapters[active]

  return (
    <div className="story-app">
      <header className="app-header">
        <div className="header-identity">
          <a
            className="brand"
            href="./"
            aria-label={`${site.name} story library`}
            onClick={event => {
              if (
                !event.metaKey &&
                !event.ctrlKey &&
                !event.shiftKey &&
                !event.altKey
              ) {
                event.preventDefault()
                openLibrary()
              }
            }}
          >
            <span>
              {site.name}
              <span className="brand-dot">{site.brandSuffix}</span>
            </span>
          </a>
          {site.publisher && (
            <a className="publisher-link" href={site.publisher.url}>
              <span className="publisher-prefix">by</span>
              <img src={site.publisher.logo} alt="" width={18} height={18} />
              <span>{site.publisher.name}</span>
            </a>
          )}
        </div>
        <span className="header-caption">{site.tagline}</span>
        <div className="header-actions">
          {!showLibrary && (
            <button className="library-button" onClick={() => openLibrary()}>
              <Arrow direction="left" /> All stories
            </button>
          )}
        </div>
      </header>

      {error && (
        <div className="error-banner" role="alert">
          <div>
            <strong>We couldn't open that story.</strong> {error}
          </div>
          <button onClick={() => setError('')} aria-label="Dismiss error">
            &times;
          </button>
        </div>
      )}

      {showLibrary ? (
        <StoryLibrary
          copy={site.library}
          onSelect={url => void load(() => loadStoryFromUrl(url), url)}
        />
      ) : loaded && chapter ? (
        <main className="story-stage">
          <div className="narrative-column">
            <div className="story-byline">
              <span className="tiny-diamond" /> {site.reader.byline}{' '}
              <span>{loaded.story.subtitle}</span>
            </div>
            <article
              ref={panel}
              className="narrative-scroll"
              aria-label="Narrative chapters"
              tabIndex={0}
              onWheel={pause}
              onTouchStart={pause}
              onPointerDown={pause}
            >
              {loaded.story.chapters.map((chapter, index) => (
                <section
                  key={`${loaded.source}-${chapter.id}`}
                  className={`chapter ${active === index ? 'is-active' : ''}`}
                  data-index={index}
                  aria-labelledby={`chapter-${index}`}
                  ref={element => {
                    sections.current[index] = element
                  }}
                >
                  <div className="chapter-kicker">
                    <span>
                      {number(index + 1)} /{' '}
                      {number(loaded.story.chapters.length)}
                    </span>
                    <i />
                    {chapter.eyebrow || 'Chapter'}
                  </div>
                  {chapter.date && (
                    <p className="chapter-date">{chapter.date}</p>
                  )}
                  <h1 id={`chapter-${index}`}>{chapter.title}</h1>
                  <div className="chapter-rule" />
                  {chapter.stat && (
                    <aside className="chapter-stat">
                      <strong>{chapter.stat.value}</strong>
                      <span>{chapter.stat.label}</span>
                      {chapter.stat.detail && (
                        <small>{chapter.stat.detail}</small>
                      )}
                    </aside>
                  )}
                  <div className="chapter-body">
                    {typeof chapter.body === 'string' ? (
                      <StoryMarkdown
                        images={loaded.images}
                        baseUrl={loaded.baseUrl}
                      >
                        {chapter.body}
                      </StoryMarkdown>
                    ) : (
                      chapter.body.map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                      ))
                    )}
                  </div>
                  {chapter.image && (
                    <figure>
                      <img
                        src={loaded.images[chapter.image.src]}
                        alt={chapter.image.alt}
                        loading="lazy"
                      />
                      {chapter.image.caption && (
                        <figcaption>{chapter.image.caption}</figcaption>
                      )}
                    </figure>
                  )}
                  {index === 0 && loaded.story.chapters.length > 1 && (
                    <button className="scroll-cue" onClick={() => goTo(1)}>
                      <span>
                        <Arrow direction="down" />
                      </span>{' '}
                      Scroll to discover
                    </button>
                  )}
                  {index === loaded.story.chapters.length - 1 && (
                    <div className="story-ending">
                      <Compass />
                      <span>
                        {site.reader.endingTitle}
                        <br />
                        <small>{site.reader.endingSubtitle}</small>
                      </span>
                      <button
                        onClick={() => goTo(0)}
                        aria-label="Read the story again"
                      >
                        <Arrow direction="left" />
                      </button>
                    </div>
                  )}
                  {index === loaded.story.chapters.length - 1 &&
                    loaded.story.credit && (
                      <p className="story-credit">{loaded.story.credit}</p>
                    )}
                  {index === loaded.story.chapters.length - 1 &&
                    !!loaded.story.sources?.length && (
                      <details className="story-sources">
                        <summary>Sources &amp; further reading</summary>
                        <ul>
                          {loaded.story.sources.map(source => (
                            <li key={source.url}>
                              <a
                                href={source.url}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {source.title}{' '}
                                <span aria-hidden="true">&#8599;</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </details>
                    )}
                  {index === loaded.story.chapters.length - 1 && (
                    <button
                      className="text-button"
                      onClick={() => openLibrary()}
                    >
                      Find your next journey <Arrow />
                    </button>
                  )}
                </section>
              ))}
            </article>
            <footer className="chapter-footer">
              <span className="chapter-count">
                <strong>{number(active + 1)}</strong>
                <span>/ {number(loaded.story.chapters.length)}</span>
              </span>
              <nav className="chapter-progress" aria-label="Chapters">
                {loaded.story.chapters.map((chapter, index) => (
                  <button
                    key={chapter.id}
                    className={index <= active ? 'is-read' : ''}
                    aria-current={index === active ? 'step' : undefined}
                    aria-label={`Go to chapter ${index + 1}: ${chapter.title}`}
                    title={chapter.title}
                    onClick={() => goTo(index)}
                  />
                ))}
              </nav>
              <div className="chapter-arrows">
                <button
                  aria-label="Previous chapter"
                  disabled={active === 0}
                  onClick={() => goTo(active - 1)}
                >
                  <Arrow direction="left" />
                </button>
                <button
                  aria-label="Next chapter"
                  disabled={active === loaded.story.chapters.length - 1}
                  onClick={() => goTo(active + 1)}
                >
                  <Arrow />
                </button>
              </div>
              <div className="playback-controls">
                <button
                  className="play-button"
                  aria-label={playing ? 'Pause playback' : 'Play story'}
                  aria-pressed={playing}
                  disabled={
                    active === loaded.story.chapters.length - 1 || loading
                  }
                  onClick={() => setPlaying(value => !value)}
                >
                  <span aria-hidden="true">
                    {playing ? '\u275a\u275a' : '\u25b6'}
                  </span>{' '}
                  {playing ? 'Pause' : 'Play'}
                </button>
                <span className="playback-caption">
                  {playing ? 'Auto-advancing' : 'At your own pace'}
                </span>
                <label>
                  Step time{' '}
                  <select
                    aria-label="Playback step time"
                    value={pace}
                    onChange={event => setPace(Number(event.target.value))}
                  >
                    {[...new Set([10, 20, 30, 60, site.reader.playbackSeconds])]
                      .sort((a, b) => a - b)
                      .map(seconds => (
                        <option key={seconds} value={seconds}>
                          {seconds}s
                        </option>
                      ))}
                  </select>
                </label>
              </div>
            </footer>
          </div>
          <Suspense
            fallback={
              <section
                className="map-panel map-loading"
                aria-label="Loading story map"
              >
                Preparing the map...
              </section>
            }
          >
            <StoryMap
              key={loaded.source}
              loaded={loaded}
              chapter={chapter}
              eyebrow={site.reader.mapEyebrow}
              basemaps={site.basemaps}
              onInteract={pause}
            />
          </Suspense>
        </main>
      ) : (
        <main className="welcome-panel">
          <div className={`welcome-compass ${loading ? 'is-loading' : ''}`}>
            <Compass />
          </div>
          <p className="eyebrow">
            {loading
              ? 'A journey is taking shape'
              : 'Your next story starts here'}
          </p>
          <h1>
            {loading
              ? 'Unfolding the world.'
              : 'Places. Perspective. Possibility.'}
          </h1>
          <p>
            {loading
              ? 'Opening the story and its maps...'
              : 'Choose a story from the library to begin.'}
          </p>
          {!loading && (
            <button className="text-button" onClick={() => openLibrary()}>
              Explore the collection <Arrow />
            </button>
          )}
        </main>
      )}
      {(loaded || showLibrary) && loading && (
        <div className="loading-pill" role="status">
          Opening your story...
        </div>
      )}
    </div>
  )
}
