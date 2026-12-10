import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'
import StoryMarkdown from './story-markdown'

afterEach(cleanup)

test('renders Markdown formatting and links while map instructions stay out of the DOM', () => {
  const { container } = render(
    <StoryMarkdown images={{}}>{`
A **careful** observer with *questions*.

### Looking closer

- Rocks
- Coastlines

[Museum](https://example.test/museum)

\`\`\`map
center: [-23.51, 14.92]
zoom: 7
\`\`\`

\`\`\`text
A normal code example
\`\`\`
`}</StoryMarkdown>
  )
  expect(container.querySelector('strong')?.textContent).toBe('careful')
  expect(container.querySelector('em')?.textContent).toBe('questions')
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
  expect(screen.getByRole('heading', { name: 'Looking closer' })).toBeTruthy()
  expect(
    screen.getByRole('link', { name: 'Museum' }).getAttribute('href')
  ).toBe('https://example.test/museum')
  expect(container.textContent).not.toContain('center:')
  expect(container.textContent).not.toContain('zoom: 7')
  expect(container.querySelectorAll('pre')).toHaveLength(1)
  expect(container.querySelector('pre')?.textContent).toContain(
    'A normal code example'
  )
})

test('local Markdown images use resolved assets; HTML and script URLs cannot execute', () => {
  const { container } = render(
    <StoryMarkdown images={{ 'assets/shore.jpg': 'blob:local-shore' }}>{`
![A rocky shore](./assets/shore.jpg)

[Unsafe](javascript:alert%281%29)

<script>window.unwanted = true</script>
<img src="https://example.test/tracker" onerror="alert(1)">
`}</StoryMarkdown>
  )
  expect(
    screen.getByRole('img', { name: 'A rocky shore' }).getAttribute('src')
  ).toBe('blob:local-shore')
  expect(container.querySelectorAll('img')).toHaveLength(1)
  expect(container.querySelector('script')).toBeNull()
  expect(container.querySelector('a[href^="javascript:"]')).toBeNull()
})

test('relative links resolve beside the story while chapter hashes remain in the reader', () => {
  render(
    <StoryMarkdown
      images={{}}
      baseUrl="https://example.test/atlas/stories/trail/story.md"
    >{`[Field notes](notes.md)

[Return](#chapter=departure)

[Malformed](http://[)
`}</StoryMarkdown>
  )
  expect(
    screen.getByRole('link', { name: 'Field notes' }).getAttribute('href')
  ).toBe('https://example.test/atlas/stories/trail/notes.md')
  const chapter = screen.getByRole('link', { name: 'Return' })
  expect(chapter.getAttribute('href')).toBe('#chapter=departure')
  expect(chapter.getAttribute('target')).toBeNull()
})
