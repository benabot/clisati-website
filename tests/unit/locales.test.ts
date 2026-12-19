import { test } from 'node:test'
import assert from 'node:assert/strict'

import {
  dictionaries,
  routes,
  siteUrl,
} from '../../app/data/locales/index.ts'

function getLeafKeys(
  object: Record<string, unknown>,
  prefix = '',
): string[] {
  return Object.entries(object).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key

    if (value !== null && typeof value === 'object') {
      return getLeafKeys(
        value as Record<string, unknown>,
        path,
      )
    }

    return [path]
  }).sort()
}

function assertNonEmptyStrings(
  object: Record<string, unknown>,
  prefix = '',
): void {
  for (const [key, value] of Object.entries(object)) {
    const path = prefix ? `${prefix}.${key}` : key

    if (value !== null && typeof value === 'object') {
      assertNonEmptyStrings(
        value as Record<string, unknown>,
        path,
      )
    } else {
      assert.equal(typeof value, 'string', path)

      assert.ok(
        (value as string).trim().length > 0,
        `Empty translation: ${path}`,
      )
    }
  }
}

test('English and French dictionaries are available', () => {
  assert.deepEqual(
    Object.keys(dictionaries).sort(),
    ['en', 'fr'],
  )
})

test('English and French dictionaries have identical keys', () => {
  assert.deepEqual(
    getLeafKeys(dictionaries.en),
    getLeafKeys(dictionaries.fr),
  )
})

test('English translations are non-empty strings', () => {
  assertNonEmptyStrings(dictionaries.en)
})

test('French translations are non-empty strings', () => {
  assertNonEmptyStrings(dictionaries.fr)
})

test('every page has a route for both languages', () => {
  for (const page of Object.values(routes)) {
    assert.deepEqual(
      Object.keys(page).sort(),
      ['en', 'fr'],
    )
  }
})

test('English routes match the public URL structure', () => {
  assert.equal(routes.home.en, '/')
  assert.equal(routes.privacy.en, '/privacy/')
})

test('French routes match the public URL structure', () => {
  assert.equal(routes.home.fr, '/fr/')
  assert.equal(
    routes.privacy.fr,
    '/fr/confidentialite/',
  )
})

test('localized routes are unique', () => {
  const paths = Object.values(routes)
    .flatMap(page => Object.values(page))

  assert.equal(new Set(paths).size, paths.length)
})

test('all routes start and end with a slash', () => {
  for (const page of Object.values(routes)) {
    for (const path of Object.values(page)) {
      assert.ok(path.startsWith('/'))
      assert.ok(path.endsWith('/'))
    }
  }
})

test('canonical site URL uses HTTPS without a trailing slash', () => {
  const url = new URL(siteUrl)

  assert.equal(url.protocol, 'https:')
  assert.equal(siteUrl, url.origin)
})
