import type { Code, Heading, Root, RootContent } from 'mdast'
import { toString } from 'mdast-util-to-string'
import remarkFrontmatter from 'remark-frontmatter'
import remarkParse from 'remark-parse'
import { unified } from 'unified'
import { SKIP, visit } from 'unist-util-visit'
import { parseDocument } from 'yaml'

const markdown = unified().use(remarkParse)
const documentParser = markdown().use(remarkFrontmatter)
const isMap = (node: Code) => node.lang?.toLowerCase() === 'map'

function metadata(source: string, label: string): Record<string, unknown> {
  const document = parseDocument(source, { schema: 'core' })
  const issue = document.errors[0] || document.warnings[0]
  if (issue) throw new Error(`Invalid ${label}: ${issue.message}`)
  const value: unknown = document.toJS({ maxAliasCount: 50 })
  if (!value || typeof value !== 'object' || Array.isArray(value))
    throw new Error(`${label} must be a YAML mapping.`)
  return value as Record<string, unknown>
}

export function markdownStory(source: string): Record<string, unknown> {
  const tree = documentParser.parse(source)
  const frontmatter = tree.children[0]
  if (frontmatter?.type !== 'yaml')
    throw new Error('story.md needs YAML front matter between --- lines.')
  const header = metadata(frontmatter.value, 'story front matter')
  const definitions = tree.children
    .filter(node => node.type === 'definition')
    .map(node =>
      source.slice(node.position!.start.offset, node.position!.end.offset)
    )
    .join('\n')
  const chapters: Record<string, unknown>[] = []
  let heading: Heading | undefined
  let nodes: RootContent[] = []

  const finish = (end: number) => {
    if (!heading) return
    const title = toString(heading)
    const maps: Code[] = []
    for (const node of nodes)
      visit(node, 'code', code => {
        if (isMap(code)) maps.push(code)
      })
    if (maps.length !== 1)
      throw new Error(`Chapter "${title}" needs exactly one fenced map block.`)
    const map = maps[0]
    if (!nodes.includes(map))
      throw new Error(
        `Chapter "${title}" needs its map block outside lists and quotes.`
      )
    const { center, zoom, rotation, fit, ...attributes } = metadata(
      map.value,
      `map block in "${title}"`
    )
    let offset = heading.position!.end.offset!
    let body = ''
    for (const node of nodes) {
      if (node !== map && node.type !== 'definition') continue
      body += source.slice(offset, node.position!.start.offset)
      offset = node.position!.end.offset!
    }
    body = (body + source.slice(offset, end)).trim()
    if (!body) throw new Error(`Chapter "${title}" needs narrative text.`)
    chapters.push({
      id: title
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, '-')
        .replace(/^-|-$/g, ''),
      layers: [],
      ...attributes,
      title,
      camera: { center, zoom, rotation, ...(fit === undefined ? {} : { fit }) },
      body: definitions ? `${body}\n\n${definitions}` : body
    })
  }

  for (const node of tree.children.slice(1)) {
    if (node.type === 'heading' && node.depth === 2) {
      finish(node.position!.start.offset!)
      heading = node
      nodes = []
    } else if (heading) nodes.push(node)
    else if (node.type !== 'definition')
      throw new Error(
        'Start the narrative with a level-two chapter heading (##).'
      )
  }
  finish(source.length)
  if (!chapters.length)
    throw new Error(
      'A story needs at least one level-two chapter heading (##).'
    )
  return { version: 1, layers: [], ...header, chapters }
}

export function markdownImagePaths(source: string): string[] {
  const tree = markdown.parse(source)
  const definitions = new Map<string, string>()
  visit(tree, 'definition', node => {
    if (!definitions.has(node.identifier))
      definitions.set(node.identifier, node.url)
  })
  const paths = new Set<string>()
  visit(tree, node => {
    if (node.type === 'image') paths.add(node.url)
    if (node.type === 'imageReference') {
      const path = definitions.get(node.identifier)
      if (path) paths.add(path)
    }
  })
  return [...paths]
}

export function hideMapBlocks() {
  return (tree: Root) => {
    visit(tree, 'code', (node, index, parent) => {
      if (isMap(node) && parent && index !== undefined) {
        parent.children.splice(index, 1)
        return [SKIP, index]
      }
    })
  }
}
