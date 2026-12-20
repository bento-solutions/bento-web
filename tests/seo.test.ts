import { describe, expect, it } from 'vitest'

import { extractFaq, extractHeadings, headingId, readingMinutes } from '@/lib/lexical'
import { slugify } from '@/lib/slugify'
import { typesetFrench } from '@/lib/typography'
import { hreflangLinks, localizedPath } from '@/seo/hreflang'

import { analyticsScript } from '@/components/blog/Analytics'

describe('analytics', () => {
  const run = (hostname: string) => {
    const store = new Map<string, string>()
    const added: { src?: string }[] = []
    const location = { hostname, host: hostname, pathname: '/blog/x', search: '?utm_source=li' }
    const document = {
      referrer: 'https://www.google.com/',
      createElement: () => ({}),
      head: { appendChild: (node: { src?: string }) => added.push(node) },
    }
    const sessionStorage = {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => store.set(key, value),
    }
    const window: Record<string, unknown> = {}
    const body = `with(window){${analyticsScript('G-TEST1', 'bento212.com')}}`
    new Function('window', 'location', 'document', 'sessionStorage', body)(
      new Proxy(window, { has: (target, key) => key in target || key === 'dataLayer' || key === 'gtag' }),
      location,
      document,
      sessionStorage,
    )
    return { added, attribution: store.get('bento_attr') }
  }

  it('loads the tag and records where the visit started, on the public site', () => {
    const { added, attribution } = run('bento212.com')
    expect(added[0].src).toBe('https://www.googletagmanager.com/gtag/js?id=G-TEST1')
    expect(JSON.parse(attribution as string)).toEqual({
      landing: '/blog/x?utm_source=li',
      referrer: 'https://www.google.com/',
      utm_source: 'li',
    })
  })

  it('does nothing on the CMS host', () => {
    expect(run('cms.bento212.com')).toEqual({ added: [], attribution: undefined })
  })
})

describe('hreflang', () => {
  it('stays silent for a page that exists in one language', () => {
    expect(hreflangLinks({ fr: '/blog/x' }, 'https://bento212.com')).toBeUndefined()
  })

  it('links only the real translations, with French as the default', () => {
    expect(hreflangLinks({ fr: '/blog/x', en: '/en/blog/y' }, 'https://bento212.com')).toEqual({
      fr: 'https://bento212.com/blog/x',
      en: 'https://bento212.com/en/blog/y',
      'x-default': 'https://bento212.com/blog/x',
    })
  })

  it('percent-encodes Arabic paths', () => {
    const links = hreflangLinks({ fr: '/blog/x', ar: '/ar/blog/دفتر' }, 'https://bento212.com')
    expect(links?.ar).toBe('https://bento212.com/ar/blog/%D8%AF%D9%81%D8%AA%D8%B1')
  })

  it('gives French no prefix', () => {
    expect(localizedPath('fr', '/blog')).toBe('/blog')
    expect(localizedPath('ar', '/blog')).toBe('/ar/blog')
  })
})

describe('slugify', () => {
  it('drops French accents and punctuation', () => {
    expect(slugify('Tableur ou CRM : à quel moment faut-il changer ?')).toBe('tableur-ou-crm-a-quel-moment-faut-il-changer')
    expect(slugify('Cœur d’été')).toBe('coeur-d-ete')
  })

  it('keeps Arabic letters whole, including hamza forms', () => {
    expect(slugify('جدول بيانات أم CRM')).toBe('جدول-بيانات-أم-crm')
  })
})

describe('French typography', () => {
  it('keeps punctuation attached to the word before it', () => {
    expect(typesetFrench('CRM : à quel moment ?')).toBe('CRM : à quel moment ?')
    expect(typesetFrench('« Bonjour »')).toBe('« Bonjour »')
  })

  it('leaves times and URLs alone', () => {
    expect(typesetFrench('à 09:00 sur https://bento212.com')).toBe('à 09:00 sur https://bento212.com')
  })
})

describe('post body helpers', () => {
  const heading = (text: string) => ({ type: 'heading', tag: 'h2', children: [{ text }] })
  const doc = {
    root: {
      children: [
        heading('Première partie'),
        { type: 'paragraph', children: [{ text: 'mot '.repeat(660) }] },
        { type: 'heading', tag: 'h3', children: [{ text: 'Détail' }] },
        heading('Seconde partie'),
        {
          type: 'block',
          fields: { blockType: 'faq', items: [{ question: 'Pourquoi ?', answer: 'Parce que.' }] },
        },
      ],
    },
  }

  it('numbers only the H2s, with anchors the renderer can reproduce', () => {
    expect(extractHeadings(doc)).toEqual([
      { id: headingId('Première partie', 0), text: 'Première partie', number: '01' },
      { id: headingId('Seconde partie', 1), text: 'Seconde partie', number: '02' },
    ])
  })

  it('estimates reading time, never below one minute', () => {
    expect(readingMinutes(doc)).toBe(3)
    expect(readingMinutes({ root: { children: [] } })).toBe(1)
  })

  it('collects FAQ entries for structured data', () => {
    expect(extractFaq(doc)).toEqual([{ question: 'Pourquoi ?', answer: 'Parce que.' }])
  })
})
