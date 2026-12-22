import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { test } from 'node:test'

import { demos } from '../../app/data/demos.ts'
import { en } from '../../app/data/locales/en.ts'
import { fr } from '../../app/data/locales/fr.ts'

const maxAnimationBytes = 3 * 1024 * 1024

function publicFile(path: string): URL {
  return new URL(`../../public${path}`, import.meta.url)
}

test('the catalogue contains exactly three demonstrations', () => {
  assert.equal(demos.length, 3)
})

test('demonstration identifiers are unique', () => {
  assert.equal(
    new Set(demos.map((demo) => demo.id)).size,
    demos.length,
  )
})

test('the catalogue matches both locale dictionaries', () => {
  const ids = demos.map((demo) => demo.id).sort()

  assert.deepEqual(ids, Object.keys(en.demos.items).sort())
  assert.deepEqual(ids, Object.keys(fr.demos.items).sort())
})

test('poster paths are local WebP files', () => {
  for (const demo of demos) {
    assert.match(
      demo.poster,
      /^\/images\/screenshots\/[\w-]+\.webp$/,
    )
  }
})

test('animation paths are local GIF files', () => {
  for (const demo of demos) {
    assert.match(
      demo.animation,
      /^\/images\/demos\/[\w-]+\.gif$/,
    )
  }
})

test('all poster files exist', () => {
  for (const demo of demos) {
    assert.ok(statSync(publicFile(demo.poster)).isFile())
  }
})

test('all animation files exist', () => {
  for (const demo of demos) {
    assert.ok(statSync(publicFile(demo.animation)).isFile())
  }
})

test('all animations respect the individual resource budget', () => {
  for (const demo of demos) {
    const { size } = statSync(publicFile(demo.animation))

    assert.equal(size, demo.bytes)
    assert.ok(size > 0)
    assert.ok(
      size <= maxAnimationBytes,
      `${demo.id}: ${size} bytes exceeds the animation budget`,
    )
  }
})

test('GIF canvas dimensions match the catalogue', () => {
  for (const demo of demos) {
    const gif = readFileSync(publicFile(demo.animation))
    assert.equal(gif.readUInt16LE(6), demo.width)
    assert.equal(gif.readUInt16LE(8), demo.height)
  }
})
