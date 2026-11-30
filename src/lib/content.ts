import type { MarkdownDocument } from '@tanstack/markdown'
import { parseMarkdown } from '@tanstack/markdown/parser'
import summarySource from '/src/contents/summary.md?raw'

// Raw file contents, bundled at build time by Vite.
const blogSources = import.meta.glob<string>('/src/contents/blogs/*.mdx', {
  query: '?raw',
  import: 'default',
  eager: true,
})

export type Frontmatter = {
  title?: string
  description?: string
  date?: string
  [key: string]: string | undefined
}

export type BlogMeta = {
  slug: string
  title: string
  description?: string
  date?: string
}

export type BlogPost = BlogMeta & {
  document: MarkdownDocument
}

// @tanstack/markdown returns frontmatter as an unparsed string, so read simple
// `key: value` lines here. Nested YAML is not supported.
function parseFrontmatter(raw: string | undefined): Frontmatter {
  const data: Frontmatter = {}
  if (!raw) return data
  for (const line of raw.split('\n')) {
    const match = line.match(/^([\w-]+)\s*:\s*(.*)$/)
    if (!match) continue
    data[match[1]] = match[2].trim().replace(/^(['"])(.*)\1$/, '$2')
  }
  return data
}

function parse(source: string) {
  const document = parseMarkdown(source, { frontmatter: true, headingIds: true })
  return { document, frontmatter: parseFrontmatter(document.frontmatter) }
}

function slugFromPath(path: string) {
  return path.slice(path.lastIndexOf('/') + 1).replace(/\.mdx$/, '')
}

const posts: BlogPost[] = Object.entries(blogSources)
  .map(([path, source]) => {
    const slug = slugFromPath(path)
    const { document, frontmatter } = parse(source)
    return {
      slug,
      title: frontmatter.title ?? slug,
      description: frontmatter.description,
      date: frontmatter.date,
      document,
    }
  })
  // Newest first; posts without a date go last.
  .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))

/** The intro paragraph on the home page (src/contents/summary.md). */
export function getSummary(): MarkdownDocument {
  return parse(summarySource).document
}

export function getBlogList(): BlogMeta[] {
  return posts.map(({ document: _document, ...meta }) => meta)
}

export function getBlogPost(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug)
}
