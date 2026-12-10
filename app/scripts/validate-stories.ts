import { readFile, realpath, stat } from 'node:fs/promises'
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { check } from '@placemarkio/check-geojson'
import GeoJSON from 'ol/format/GeoJSON'
import { parseCatalog } from '../src/story/catalog'
import { parseStoryDocument } from '../src/story/load-story'
import { markdownImagePaths } from '../src/story/markdown'
import { parseSiteConfig } from '../src/story/site-config'

const publicRoot = new URL('../public/', import.meta.url)

export async function validateStoryFile(
  filename: string,
  basemapIds: ReadonlySet<string>,
  previewImage?: string
) {
  const manifest = await realpath(filename)
  const folder = dirname(manifest)
  const story = parseStoryDocument(await readFile(manifest, 'utf8'), manifest)
  const asset = async (path: string) => {
    const target = await realpath(resolve(folder, path))
    const within = relative(folder, target)
    if (within === '..' || within.startsWith(`..${sep}`) || isAbsolute(within))
      throw new Error(`Asset "${path}" resolves outside the story folder.`)
    if (!(await stat(target)).isFile())
      throw new Error(`Asset "${path}" must be a file.`)
    return target
  }
  for (const layer of story.layers) {
    const path = await asset(layer.src)
    try {
      const features = new GeoJSON().readFeatures(
        check(await readFile(path, 'utf8')),
        { dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857' }
      )
      for (const feature of features) {
        if (!feature.getGeometry()?.getExtent().every(Number.isFinite))
          throw new Error('A feature has no renderable geometry.')
      }
    } catch (error) {
      throw new Error(
        `Invalid GeoJSON "${layer.src}": ${error instanceof Error ? error.message : String(error)}`,
        { cause: error }
      )
    }
  }
  const images = new Set<string>()
  if (previewImage) images.add(await asset(previewImage))
  for (const chapter of story.chapters) {
    if (chapter.basemap && !basemapIds.has(chapter.basemap))
      throw new Error(
        `Unknown basemap "${chapter.basemap}" in chapter "${chapter.id}". Choose an ID from public/site.json.`
      )
    const paths =
      typeof chapter.body === 'string' ? markdownImagePaths(chapter.body) : []
    if (chapter.image) paths.push(chapter.image.src)
    for (const path of paths) images.add(await asset(path))
  }
  return {
    title: story.title,
    chapters: story.chapters.length,
    layers: story.layers.length,
    images: images.size
  }
}

async function main(args: string[]) {
  if (args.includes('--help')) {
    console.log(
      'Usage: npm run validate:stories [-- public/stories/name/story.md ...]\nWithout filenames, validates the catalog and every listed story against public/site.json.'
    )
    return
  }
  if (args.some(arg => arg.startsWith('-')))
    throw new Error('Unknown option. Use --help for usage.')
  const site = parseSiteConfig(
    JSON.parse(await readFile(new URL('site.json', publicRoot), 'utf8'))
  )
  const basemaps = new Set(site.basemaps.map(base => base.id))
  const files = args.length
    ? [...new Set(args.map(filename => resolve(filename)))].map(filename => ({
        filename,
        previewImage: undefined
      }))
    : parseCatalog(
        JSON.parse(
          await readFile(new URL('stories/catalog.json', publicRoot), 'utf8')
        )
      ).map(entry => ({
        filename: fileURLToPath(new URL(`stories/${entry.src}`, publicRoot)),
        previewImage: entry.previewImage?.src.slice(entry.src.indexOf('/') + 1)
      }))
  let failures = 0
  for (const { filename, previewImage } of files) {
    const label = relative(process.cwd(), filename)
    try {
      const result = await validateStoryFile(filename, basemaps, previewImage)
      console.log(
        `PASS ${label}: ${result.chapters} chapters, ${result.layers} layers, ${result.images} images`
      )
    } catch (error) {
      failures++
      console.error(
        `FAIL ${label}: ${error instanceof Error ? error.message : String(error)}`
      )
    }
  }
  console.log(`Validated ${files.length} stories; ${failures} failed.`)
  if (failures) process.exitCode = 1
}

if (
  process.argv[1] &&
  fileURLToPath(import.meta.url) === resolve(process.argv[1])
)
  void main(process.argv.slice(2)).catch(error => {
    console.error(error instanceof Error ? error.message : String(error))
    process.exitCode = 1
  })
