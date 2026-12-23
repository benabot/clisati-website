import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  readFileSync,
  readdirSync,
  statSync,
  existsSync,
} from 'node:fs'
import { resolve, join } from 'node:path'
import { gzipSync } from 'node:zlib'

import { budgets } from '../budgets.mjs'

const output = resolve('.output/public')

const pages = [
  'index.html',
  'fr/index.html',
  'privacy/index.html',
  'fr/confidentialite/index.html',
]

function listFiles(directory) {
  return readdirSync(directory, {
    withFileTypes: true,
  }).flatMap(entry => {
    const path = join(directory, entry.name)

    return entry.isDirectory()
      ? listFiles(path)
      : [path]
  })
}

function gzipSize(filename) {
  return gzipSync(readFileSync(filename)).length
}

function assertBudget(size, limit, label) {
  assert.ok(
    size <= limit,
    `${label}: ${size} bytes exceeds ${limit} bytes`,
  )
}

for (const page of pages) {
  test(`${page}: compressed HTML fits its budget`, () => {
    assertBudget(
      gzipSize(resolve(output, page)),
      budgets.html,
      page,
    )
  })

  test(`${page}: referenced CSS fits its budget`, () => {
    const html = readFileSync(
      resolve(output, page),
      'utf8',
    )

    const links = html.match(/<link\b[^>]*>/gi) ?? []

    const stylesheets = links
      .filter(tag => /\brel="stylesheet"/.test(tag))
      .map(tag => tag.match(/\bhref="([^"]+)"/)?.[1])

    assert.ok(stylesheets.length > 0)

    let size = 0

    for (const href of new Set(stylesheets)) {
      assert.ok(href?.startsWith('/'))
      assert.ok(!href.startsWith('//'))

      const filename = resolve(output, `.${href}`)

      assert.ok(existsSync(filename))

      size += gzipSize(filename)
    }

    assertBudget(size, budgets.css, 'CSS')
  })

  test(`${page}: no remote scripts or stylesheets`, () => {
    const html = readFileSync(
      resolve(output, page),
      'utf8',
    )

    const scripts = html.match(/<script\b[^>]*>/gi) ?? []

    const stylesheets = (
      html.match(/<link\b[^>]*>/gi) ?? []
    ).filter(tag => /\brel="stylesheet"/.test(tag))

    for (const tag of [...scripts, ...stylesheets]) {
      assert.doesNotMatch(
        tag,
        /\b(?:src|href)="(?:https?:)?\/\//i,
      )
    }
  })
}

test('native JavaScript fits its budget', () => {
  const scripts = [
    'scripts/theme-init.js',
    'scripts/theme.js',
    'scripts/demos.js',
    'scripts/analytics.js',
  ]

  const size = scripts.reduce(
    (total, script) =>
      total + gzipSize(resolve(output, script)),
    0,
  )

  assertBudget(size, budgets.javascript, 'JavaScript')
})

test('no downloadable fonts are shipped', () => {
  const fonts = listFiles(output).filter(file =>
    /\.(?:woff2?|ttf|otf|eot)$/i.test(file),
  )

  assert.deepEqual(fonts, [])
})

test('three official demonstration GIFs are available', () => {
  const gifs = listFiles(
    resolve(output, 'images/demos'),
  ).filter(file => /\.gif$/i.test(file))

  assert.equal(gifs.length, 3)
})

test('each demonstration GIF fits its individual budget', () => {
  const gifs = listFiles(
    resolve(output, 'images/demos'),
  ).filter(file => /\.gif$/i.test(file))

  for (const gif of gifs) {
    assertBudget(
      statSync(gif).size,
      budgets.individualGif,
      gif,
    )
  }
})

test('generated visual assets match the source files', () => {
  const source = resolve('public/images')

  for (const filename of listFiles(source)) {
    const relative = filename.slice(source.length + 1)

    const generated = resolve(
      output,
      'images',
      relative,
    )

    assert.deepEqual(
      readFileSync(generated),
      readFileSync(filename),
      relative,
    )
  }
})
