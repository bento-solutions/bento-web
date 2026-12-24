import { describe, expect, it } from 'vitest'

import { slugify } from '@/lib/slugify'

import { sampleAuthors, samplePosts } from '../seed/content'

type Node = { type: string; text?: string; children?: Node[]; fields?: Record<string, unknown> }

const collect = (node: unknown, found: Node[] = []): Node[] => {
  if (Array.isArray(node)) node.forEach((item) => collect(item, found))
  else if (node && typeof node === 'object') {
    if ('type' in node) found.push(node as Node)
    Object.values(node).forEach((value) => collect(value, found))
  }
  return found
}

const slugOf = (post: (typeof samplePosts)[number]) => ('slug' in post && post.slug ? post.slug : slugify(post.title))
const live = new Set(samplePosts.filter((post) => !('hold' in post) && post.key !== 'cabinet').map((post) => `/blog/${slugOf(post)}`))

describe.each(samplePosts.map((post) => [post.key, post] as const))('editorial voice: %s', (key, post) => {
  const nodes = collect(post.body)
  const blocks = nodes.filter((node) => node.type === 'block').map((node) => node.fields?.blockType)
  const prose = JSON.stringify([post.title, post.excerpt, post.metaDescription, post.body])

  it('is signed by one of the two founders', () => {
    expect(sampleAuthors.map((author) => author.key)).toContain(post.author)
  })

  it('links to at least two other live articles', () => {
    const urls = nodes.filter((node) => node.type === 'link').map((node) => String(node.fields?.url))
    const articles = urls.filter((url) => url.startsWith('/'))
    expect(new Set(articles).size).toBeGreaterThanOrEqual(2)
    // Anything else is a source or a page of bento212.com, with its full address.
    for (const url of urls) if (!articles.includes(url)) expect(url).toMatch(/^https:\/\//)
    for (const url of articles) {
      expect(live).toContain(url)
      expect(url).not.toBe(`/blog/${slugOf(post)}`)
    }
  })

  it('ends with a single call to action', () => {
    expect(blocks.filter((type) => type === 'cta')).toHaveLength(1)
    expect(blocks.at(-1)).toBe('cta')
  })

  it('stays calm: no dashes, straight apostrophes or exclamation marks', () => {
    expect(prose).not.toMatch(/[—–]|\w'\w/)
    // The one allowed exception is the bad example quoted in the WhatsApp article.
    expect(prose.replace('« Bonjour ! Découvrez toutes nos offres incroyables !!! »', '')).not.toContain('!')
  })
})
