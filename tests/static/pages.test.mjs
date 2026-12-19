import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const output = resolve('.output/public')

const pages = [
  { path: 'index.html', lang: 'en' },
  { path: 'fr/index.html', lang: 'fr' },
  { path: 'privacy/index.html', lang: 'en' },
  { path: 'fr/confidentialite/index.html', lang: 'fr' },
]

for (const page of pages) {
  const filename = resolve(output, page.path)

  test(`${page.path}: static HTML exists`, () => {
    assert.ok(existsSync(filename))
  })

  test(`${page.path}: document language is correct`, () => {
    const html = readFileSync(filename, 'utf8')

    assert.match(
      html,
      new RegExp(`<html\\b[^>]*\\blang="${page.lang}"`),
    )
  })

  test(`${page.path}: main landmark is available`, () => {
    const html = readFileSync(filename, 'utf8')

    assert.match(html, /<main\b[^>]*\bid="main-content"/)
  })

  test(`${page.path}: skip link is available`, () => {
    const html = readFileSync(filename, 'utf8')

    assert.match(html, /href="#main-content"/)
  })

  test(`${page.path}: only approved scripts are present`, () => {
    const html = readFileSync(filename, 'utf8')

    const scripts = [
      ...html.matchAll(/<script\b[^>]*>/gi),
    ].map(match => match[0])

    assert.equal(scripts.length, 2)

    assert.match(
      scripts[0],
      /\bsrc="\/scripts\/theme-init\.js"/,
    )

    assert.match(
      scripts[1],
      /\bsrc="\/scripts\/theme\.js"/,
    )

    assert.match(scripts[1], /\bdefer\b/)
  })

  test(`${page.path}: no speculative navigation`, () => {
    const html = readFileSync(filename, 'utf8')

    assert.doesNotMatch(html, /type="speculationrules"/i)
    assert.doesNotMatch(
      html,
      /rel="(?:prefetch|modulepreload|prerender)"/i,
    )
  })
}

test('official favicon is preserved during generation', () => {
  assert.deepEqual(
    readFileSync(resolve(output, 'favicon.ico')),
    readFileSync('public/favicon.ico'),
  )
})

test('native theme scripts are available', () => {
  assert.ok(
    existsSync(resolve(output, 'scripts/theme-init.js')),
  )

  assert.ok(
    existsSync(resolve(output, 'scripts/theme.js')),
  )
})
