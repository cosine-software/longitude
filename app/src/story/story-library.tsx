import { Fragment, useEffect, useState } from 'react'
import type { CSSProperties, MouseEvent } from 'react'
import { loadCatalog } from './catalog'
import type { StoryListing } from './catalog'
import { Arrow, Compass } from './icons'
import type { SiteConfig } from './site-config'

function RoutePreview({ story }: { story: StoryListing }) {
  if (!story.preview?.length) return null
  // Unwrap date-line crossings so a global journey reads as a continuous line.
  const points = story.preview.reduce<number[][]>(
    (result, [longitude, latitude]) => {
      const previous = result.at(-1)?.[0]
      if (previous !== undefined) {
        while (longitude - previous > 180) longitude -= 360
        while (longitude - previous < -180) longitude += 360
      }
      result.push([longitude, -latitude])
      return result
    },
    []
  )
  const minX = Math.min(...points.map(point => point[0]))
  const minY = Math.min(...points.map(point => point[1]))
  const width = Math.max(...points.map(point => point[0])) - minX || 1
  const height = Math.max(...points.map(point => point[1])) - minY || 1
  const scale = Math.min(440 / width, 130 / height)
  const projected = points.map(([x, y]) => [
    280 + (x - minX - width / 2) * scale,
    105 + (y - minY - height / 2) * scale
  ])
  return (
    <svg
      className="journey-preview"
      viewBox="0 0 560 210"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 45h560M0 105h560M0 165h560M100 0v210M220 0v210M340 0v210M460 0v210"
        className="preview-grid"
      />
      <ellipse cx="280" cy="105" rx="215" ry="94" className="preview-orbit" />
      <ellipse cx="280" cy="105" rx="130" ry="94" className="preview-orbit" />
      <polyline
        points={projected.map(point => point.join(',')).join(' ')}
        stroke="currentColor"
        strokeWidth="9"
        opacity=".1"
        strokeLinejoin="round"
      />
      <polyline
        points={projected.map(point => point.join(',')).join(' ')}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
        strokeDasharray={story.previewDashed ? '4 5' : undefined}
      />
      {projected.map(([cx, cy], index) => (
        <circle
          key={index}
          cx={cx}
          cy={cy}
          r={index === 0 || index === projected.length - 1 ? 4 : 2.5}
          fill="currentColor"
        />
      ))}
      <path d="M531 23v20m-4-14 4-6 4 6" stroke="currentColor" opacity=".6" />
    </svg>
  )
}

export default function StoryLibrary({
  onSelect,
  copy
}: {
  onSelect: (url: string) => void
  copy: SiteConfig['library']
}) {
  const [stories, setStories] = useState<StoryListing[] | null>(null)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    setError('')
    void loadCatalog(controller.signal)
      .then(setStories)
      .catch(error => {
        if (!controller.signal.aborted)
          setError(
            error instanceof Error
              ? error.message
              : 'The library could not be opened.'
          )
      })
    return () => controller.abort()
  }, [attempt])

  const select = (event: MouseEvent<HTMLAnchorElement>, url: string) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return
    event.preventDefault()
    onSelect(url)
  }
  const emphasisAt = copy.emphasis ? copy.heading.indexOf(copy.emphasis) : -1

  return (
    <main className="story-library" aria-labelledby="library-title">
      <div className="library-intro">
        <div>
          <p className="library-kicker">
            <span className="tiny-diamond" /> {copy.eyebrow}
          </p>
          <h1 id="library-title">
            {emphasisAt < 0 ? (
              copy.heading
            ) : (
              <>
                {copy.heading.slice(0, emphasisAt)}
                <em>{copy.emphasis}</em>
                {copy.heading.slice(emphasisAt + copy.emphasis.length)}
              </>
            )}
          </h1>
        </div>
        <p className="library-description">{copy.description}</p>
      </div>
      <div className="collection-heading">
        <h2>The collection</h2>
        <span>
          {stories
            ? `${String(stories.length).padStart(2, '0')} journeys to explore`
            : 'Gathering the stories...'}
        </span>
        <i />
      </div>
      {error ? (
        <div className="library-error" role="alert">
          <p>{error}</p>
          <button
            className="text-button"
            onClick={() => setAttempt(value => value + 1)}
          >
            Try again <Arrow />
          </button>
        </div>
      ) : !stories ? (
        <p className="library-status" role="status">
          Opening the atlas...
        </p>
      ) : !stories.length ? (
        <p className="library-status">
          No stories yet. Add one to the catalog.
        </p>
      ) : (
        <div className="story-grid">
          {stories.map((story, index) => {
            const url = new URL(`stories/${story.src}`, window.location.href)
              .pathname
            return (
              <article
                className="story-card"
                key={story.id}
                style={{ '--journey-color': story.color } as CSSProperties}
              >
                <a
                  className="story-card-main"
                  href={`?story=${encodeURIComponent(url)}`}
                  onClick={event => select(event, url)}
                >
                  <div
                    className={`card-art${story.previewImage ? ' card-art--map' : ''}`}
                  >
                    <span className="card-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="card-category">{story.category}</span>
                    {story.previewImage ? (
                      <img
                        className="journey-preview"
                        src={
                          new URL(
                            `stories/${story.previewImage.src}`,
                            window.location.href
                          ).pathname
                        }
                        alt={story.previewImage.alt}
                        loading="lazy"
                        decoding="async"
                        width={1120}
                        height={560}
                      />
                    ) : (
                      <RoutePreview story={story} />
                    )}
                    <span className="preview-note">
                      {story.previewLabel ||
                        (story.previewImage
                          ? 'MAP PREVIEW'
                          : 'SCHEMATIC ROUTE / NOT TO SCALE')}
                    </span>
                  </div>
                  <div className="card-content">
                    <p className="card-period">
                      {story.period}
                      <span />
                      {story.region}
                    </p>
                    <h3>{story.title}</h3>
                    <p className="card-subtitle">{story.subtitle}</p>
                    <p className="card-description">{story.description}</p>
                    <span className="card-link">
                      Follow the journey <Arrow />
                    </span>
                  </div>
                </a>
                {story.previewImage && (
                  <p className="preview-credits">
                    Map:{' '}
                    {story.previewImage.credits.map((credit, index) => (
                      <Fragment key={`${credit.url}-${index}`}>
                        {index > 0 && ' / '}
                        <a
                          href={credit.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {credit.label}
                        </a>
                      </Fragment>
                    ))}
                  </p>
                )}
              </article>
            )
          })}
        </div>
      )}
      {stories && !error && copy.invitation && (
        <article className="story-card story-invitation">
          <a className="story-card-main" href={copy.invitation.url}>
            <div className="card-art">
              <img
                className="journey-preview"
                src="story-invitation.svg"
                alt=""
                loading="lazy"
                decoding="async"
                width={560}
                height={280}
              />
            </div>
            <div className="card-content">
              <p className="card-period">{copy.invitation.eyebrow}</p>
              <h3>{copy.invitation.title}</h3>
              <p className="card-description">{copy.invitation.description}</p>
              <span className="card-link">
                {copy.invitation.linkLabel} <Arrow />
              </span>
            </div>
          </a>
        </article>
      )}
      <footer className="library-footer">
        <Compass />
        <p>
          {copy.footerTitle}
          <br />
          <span>{copy.footerDescription}</span>
        </p>
        <span>{copy.footerNote}</span>
      </footer>
    </main>
  )
}
