// @vitest-environment node
import { expect, test } from 'vitest'
import { parseStoryDocument } from './load-story'
import { markdownImagePaths } from './markdown'

const source = `---
title: An island voyage
layers:
  - id: route
    name: The crossing
    src: assets/route.geojson
---

## Begin with **rocks**.

\`\`\`map
id: island
date: January 1832
center: [-23.51, 14.92]
zoom: 7
fit: [[-25, 13], [-22, 17]]
rotation: 18
basemap: imagery
layers: [route]
location:
  name: Santiago
  coordinates: [-23.51, 14.92]
stat:
  value: Five years
  label: A voyage
\`\`\`

Look **closely**, then *ask questions*. Read the [museum][source].

- Rocks
- Coastlines

\`\`\`text
## This is an example, not another chapter
\`\`\`

## The return

\`\`\`map
center: [-5, 50]
zoom: 6
layers: []
\`\`\`

A different view of home.

[source]: https://example.test/museum
`

test('Markdown headings define chapters, preserving prose but consuming map metadata', () => {
  const story = parseStoryDocument(source, 'story.md')
  expect(story.title).toBe('An island voyage')
  expect(story.chapters).toHaveLength(2)
  expect(story.chapters[0]).toMatchObject({
    id: 'island',
    title: 'Begin with rocks.',
    date: 'January 1832',
    camera: {
      center: [-23.51, 14.92],
      zoom: 7,
      rotation: 18,
      fit: [
        [-25, 13],
        [-22, 17]
      ]
    },
    basemap: 'imagery',
    layers: ['route'],
    location: { name: 'Santiago', coordinates: [-23.51, 14.92] },
    stat: { value: 'Five years', label: 'A voyage' }
  })
  expect(story.chapters[0].body).toContain('Look **closely**')
  expect(story.chapters[0].body).toContain('## This is an example')
  expect(story.chapters[0].body).toContain(
    '[source]: https://example.test/museum'
  )
  expect(story.chapters[0].body).not.toContain('```map')
  expect(story.chapters[0].body).not.toContain('center:')
  expect(story.chapters[1]).toMatchObject({
    id: 'the-return',
    camera: { center: [-5, 50], zoom: 6 },
    layers: []
  })
})

test('a map block may appear after narrative text without rendering its settings', () => {
  const moved = source.replace(
    '```map\nid: island',
    'A paragraph before the settings.\n\n```map\nid: island'
  )
  const story = parseStoryDocument(moved, 'story.md')
  expect(story.chapters[0].body).toContain('A paragraph before the settings.')
  expect(story.chapters[0].body).not.toContain('basemap: imagery')
})

test('malformed or ambiguous metadata is explained rather than printed as narrative', () => {
  expect(() =>
    parseStoryDocument('## Missing front matter', 'story.md')
  ).toThrow('front matter')
  expect(() =>
    parseStoryDocument(
      source.replace('title: An island voyage', 'title: One\ntitle: Two'),
      'story.md'
    )
  ).toThrow('Invalid story front matter')
  expect(() =>
    parseStoryDocument(source.replace('zoom: 7', 'zoom: [7'), 'story.md')
  ).toThrow('Invalid map block')
  expect(() =>
    parseStoryDocument(
      source.replace('```map\nid: island', '```yaml\nid: island'),
      'story.md'
    )
  ).toThrow('exactly one')
  expect(() =>
    parseStoryDocument(
      source.replace(
        'A different view of home.',
        '```map\ncenter: [0, 0]\nzoom: 2\n```'
      ),
      'story.md'
    )
  ).toThrow('exactly one')
  expect(() =>
    parseStoryDocument(
      source.replace(
        'title: An island voyage',
        'title: !!js/function anything'
      ),
      'story.md'
    )
  ).toThrow('Invalid story front matter')
})

test('Markdown map settings share the existing camera, layer and asset validation', () => {
  for (const [from, to, message] of [
    ['zoom: 7', 'zoom: 25', 'zoom'],
    ['center: [-23.51, 14.92]', 'center: [14, 120]', 'longitude'],
    ['layers: [route]', 'layers: [missing]', 'layer IDs'],
    ['src: assets/route.geojson', 'src: ../route.geojson', 'relative file'],
    ['## The return', '## Begin with **rocks**.', 'unique IDs']
  ]) {
    const changed = source.replace(from, to).replace('id: island\n', '')
    expect(() => parseStoryDocument(changed, 'story.md')).toThrow(message)
  }
})

test('finds inline and reference images but ignores code samples', () => {
  expect(
    markdownImagePaths(`
![A shore](./assets/shore.jpg)
![The same shore][photo]

\`\`\`text
![Not an image](not-a-file.jpg)
\`\`\`

[photo]: assets/shore.jpg
`)
  ).toEqual(['./assets/shore.jpg', 'assets/shore.jpg'])
})
