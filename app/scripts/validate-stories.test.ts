// @vitest-environment node
import { spawnSync } from 'node:child_process'
import {
  mkdir,
  mkdtemp,
  rm,
  symlink,
  unlink,
  writeFile
} from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, beforeEach, expect, test } from 'vitest'
import { validateStoryFile } from './validate-stories'

let workspace: string
let folder: string
let manifest: string
const basemaps = new Set(['atlas'])
const source = `---
title: A field notebook
layers:
  - id: point
    name: A place
    src: assets/place.geojson
---
## The first page

\`\`\`map
center: [0, 0]
zoom: 5
basemap: atlas
layers: [point]
\`\`\`

![A field sketch](assets/sketch.svg)
`
const sketch = '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>'

beforeEach(async () => {
  workspace = await mkdtemp(join(tmpdir(), 'longitude-validator-'))
  folder = join(workspace, 'story')
  manifest = join(folder, 'story.md')
  await mkdir(join(folder, 'assets'), { recursive: true })
  await writeFile(manifest, source)
  await writeFile(join(folder, 'assets/sketch.svg'), sketch)
  await writeFile(
    join(folder, 'assets/place.geojson'),
    JSON.stringify({ type: 'Point', coordinates: [0, 0] })
  )
})

afterEach(async () => {
  await rm(workspace, { recursive: true })
})

test('validates a Markdown package and its local geometry and images', async () => {
  await expect(validateStoryFile(manifest, basemaps)).resolves.toEqual({
    title: 'A field notebook',
    chapters: 1,
    layers: 1,
    images: 1
  })
})

test('reports missing assets and malformed GeoJSON', async () => {
  await unlink(join(folder, 'assets/sketch.svg'))
  await expect(validateStoryFile(manifest, basemaps)).rejects.toThrow(
    'sketch.svg'
  )
  await writeFile(
    join(folder, 'assets/place.geojson'),
    '{"type":"Point","coordinates":"wrong"}'
  )
  await expect(validateStoryFile(manifest, basemaps)).rejects.toThrow(
    'Invalid GeoJSON'
  )
})

test('validates a registered map preview even when it is not embedded in the story', async () => {
  await writeFile(join(folder, 'assets/preview.svg'), sketch)
  expect(
    (await validateStoryFile(manifest, basemaps, 'assets/preview.svg')).images
  ).toBe(2)
  await unlink(join(folder, 'assets/preview.svg'))
  await expect(
    validateStoryFile(manifest, basemaps, 'assets/preview.svg')
  ).rejects.toThrow('preview.svg')
})

test('rejects a basemap that the site does not provide', async () => {
  await writeFile(
    manifest,
    source.replace('basemap: atlas', 'basemap: unavailable')
  )
  await expect(validateStoryFile(manifest, basemaps)).rejects.toThrow(
    'Unknown basemap "unavailable"'
  )
})

test.skipIf(process.platform === 'win32')(
  'does not follow asset symlinks outside the story package',
  async () => {
    await unlink(join(folder, 'assets/sketch.svg'))
    const outside = join(workspace, 'outside.svg')
    await writeFile(outside, sketch)
    await symlink(outside, join(folder, 'assets/sketch.svg'))
    await expect(validateStoryFile(manifest, basemaps)).rejects.toThrow(
      'outside the story folder'
    )
    await unlink(join(folder, 'assets/sketch.svg'))
    await writeFile(join(folder, 'assets/sketch.svg'), sketch)
    await symlink(outside, join(folder, 'assets/preview.svg'))
    await expect(
      validateStoryFile(manifest, basemaps, 'assets/preview.svg')
    ).rejects.toThrow('outside the story folder')
  }
)

test('the CLI succeeds for valid input and exits nonzero for invalid Markdown', async () => {
  const cliSource = source.replace('basemap: atlas\n', '')
  await writeFile(manifest, cliSource)
  const args = [
    '--import',
    'tsx',
    fileURLToPath(new URL('./validate-stories.ts', import.meta.url)),
    manifest
  ]
  const options = {
    cwd: fileURLToPath(new URL('../', import.meta.url)),
    encoding: 'utf8' as const
  }
  const valid = spawnSync(process.execPath, args, options)
  expect(valid.status, valid.stderr).toBe(0)
  expect(valid.stdout).toContain('PASS')
  await writeFile(manifest, cliSource.replace('zoom: 5', 'zoom: 50'))
  const invalid = spawnSync(process.execPath, args, options)
  expect(invalid.status).toBe(1)
  expect(invalid.stderr).toContain('Camera zoom')
})
