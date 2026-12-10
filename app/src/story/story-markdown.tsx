import Markdown, { defaultUrlTransform } from 'react-markdown'
import { hideMapBlocks } from './markdown'

export default function StoryMarkdown({
  children,
  images,
  baseUrl
}: {
  children: string
  images: Record<string, string>
  baseUrl?: string
}) {
  return (
    <Markdown
      skipHtml
      remarkPlugins={[hideMapBlocks]}
      urlTransform={(url, key) => {
        if (key === 'src') return images[url.replace(/^\.\//, '')]
        const href = defaultUrlTransform(url)
        if (!href || !baseUrl || href.startsWith('#')) return href
        try {
          return new URL(href, baseUrl).href
        } catch {
          return undefined
        }
      }}
      components={{
        a: ({ href, children }) => (
          <a
            href={href}
            target={href?.startsWith('#') ? undefined : '_blank'}
            rel="noopener noreferrer"
          >
            {children}
          </a>
        ),
        img: ({ src, alt, title }) => (
          <img src={src} alt={alt || ''} title={title} loading="lazy" />
        )
      }}
    >
      {children}
    </Markdown>
  )
}
