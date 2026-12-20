import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const output = resolve('.output/public')
const siteUrl = 'https://clisati.beabot.fr'

const pages = [
  {
    file: 'index.html',
    canonical: '/',
    en: '/',
    fr: '/fr/',
  },
  {
    file: 'fr/index.html',
    canonical: '/fr/',
    en: '/',
    fr: '/fr/',
  },
  {
    file: 'privacy/index.html',
    canonical: '/privacy/',
    en: '/privacy/',
    fr: '/fr/confidentialite/',
  },
  {
    file: 'fr/confidentialite/index.html',
    canonical: '/fr/confidentialite/',
    en: '/privacy/',
    fr: '/fr/confidentialite/',
  },
]

function readPage(file) {
  return readFileSync(resolve(output, file), 'utf8')
}

function findTag(html, tag, attributes) {
  const tags = html.match(
    new RegExp(`<${tag}\\b[^>]*>`, 'gi'),
  ) ?? []

  return tags.find(element =>
    Object.entries(attributes).every(([name, value]) =>
      element.includes(`${name}="${value}"`),
    ),
  )
}

for (const page of pages) {
  test(`${page.file}: non-empty page title`, () => {
    const html = readPage(page.file)

    assert.match(html, /<title>[^<\s][^<]*<\/title>/i)
  })

  test(`${page.file}: non-empty meta description`, () => {
    const html = readPage(page.file)
    const tag = findTag(html, 'meta', {
      name: 'description',
    })

    assert.ok(tag)
    assert.match(tag, /content="[^"]+"/)
  })

  test(`${page.file}: canonical URL is correct`, () => {
    const html = readPage(page.file)

    assert.ok(findTag(html, 'link', {
      rel: 'canonical',
      href: `${siteUrl}${page.canonical}`,
    }))
  })

  for (const [locale, path] of [
    ['en', page.en],
    ['fr', page.fr],
    ['x-default', page.en],
  ]) {
    test(`${page.file}: hreflang ${locale} is correct`, () => {
      const html = readPage(page.file)

      assert.ok(findTag(html, 'link', {
        rel: 'alternate',
        hreflang: locale,
        href: `${siteUrl}${path}`,
      }))
    })
  }

  test(`${page.file}: Open Graph URL matches canonical`, () => {
    const html = readPage(page.file)

    assert.ok(findTag(html, 'meta', {
      property: 'og:url',
      content: `${siteUrl}${page.canonical}`,
    }))
  })

  test(`${page.file}: Open Graph metadata is available`, () => {
    const html = readPage(page.file)

    for (const property of [
      'og:title',
      'og:description',
      'og:site_name',
      'og:type',
      'og:locale',
    ]) {
      const tag = findTag(html, 'meta', { property })

      assert.ok(tag, `Missing ${property}`)
      assert.match(tag, /content="[^"]+"/)
    }
  })
}

test('all pages have distinct titles', () => {
  const titles = pages.map(page =>
    readPage(page.file)
      .match(/<title>([^<]+)<\/title>/i)?.[1],
  )

  assert.ok(titles.every(Boolean))
  assert.equal(new Set(titles).size, pages.length)
})

test('all pages have distinct meta descriptions', () => {
  const descriptions = pages.map(page => {
    const tag = findTag(readPage(page.file), 'meta', {
      name: 'description',
    })

    return tag?.match(/content="([^"]+)"/)?.[1]
  })

  assert.ok(descriptions.every(Boolean))
  assert.equal(new Set(descriptions).size, pages.length)
})

test('all pages share the official social image and public author label', () => {
  const image = '/images/social/clisati-social-dark.png'
  const png = readFileSync(resolve(output, '.' + image))
  assert.equal(png.readUInt32BE(16), 1280)
  assert.equal(png.readUInt32BE(20), 640)
  for (const { file } of pages) {
    const html = readPage(file)
    assert.ok(findTag(html, 'meta', { property: 'og:image', content: siteUrl + image }))
    assert.ok(findTag(html, 'meta', { name: 'twitter:image', content: siteUrl + image }))
    assert.ok(findTag(html, 'meta', { name: 'twitter:card', content: 'summary_large_image' }))
    const links = [...html.matchAll(/<a [^>]*href="https:\/\/beabot\.fr\/"[^>]*>(.*?)<\/a>/g)]
    assert.ok(links.length > 0)
    for (const link of links) assert.equal(link[1].trim(), 'Beabot')
  }
})

test('robots points to a sitemap limited to the two canonical homepages', () => {
  assert.ok(readPage('robots.txt').includes(`Sitemap: ${siteUrl}/sitemap.xml`))
  const urls = [...readPage('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)]
  assert.deepEqual(urls.map(match => match[1]).sort(), [siteUrl + '/', siteUrl + '/fr/'])
})

test('static fallback keeps both home links without hydration', () => {
  const html = readPage('404.html')
  assert.ok(findTag(html, 'meta', { name: 'robots', content: 'noindex' }))
  for (const locale of ['en', 'fr']) {
    assert.ok(findTag(html, 'a', { href: pages[0][locale], hreflang: locale }))
  }
  assert.doesNotMatch(html, /<script[^>]*_nuxt/)
})
