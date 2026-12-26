import { test } from 'node:test'
import assert from 'node:assert/strict'

import {
  distribution,
  releaseAssetUrl,
} from '../../app/data/distribution.ts'

test('distribution version follows semantic versioning', () => {
  assert.match(
    distribution.version,
    /^v\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/,
  )
})

test('prerelease status matches the version', () => {
  assert.equal(
    distribution.prerelease,
    distribution.version.includes('-'),
  )
})

test('release URL matches the repository and version', () => {
  assert.equal(
    distribution.release.url,
    `${distribution.repository}/releases/tag/${distribution.version}`,
  )
})

test('download base URL matches the release version', () => {
  assert.equal(
    distribution.release.baseUrl,
    `${distribution.repository}/releases/download/${distribution.version}`,
  )
})

test('four binary archives are available', () => {
  assert.equal(
    Object.keys(distribution.assets.archives).length,
    4,
  )
})

test('binary archive names match the release version', () => {
  for (const filename of Object.values(distribution.assets.archives)) {
    assert.ok(filename.startsWith(`clisati_${distribution.version}_`))
    assert.ok(filename.endsWith('.tar.gz'))
  }
})

test('two Debian packages are available', () => {
  assert.equal(
    Object.keys(distribution.assets.debian).length,
    2,
  )
})

test('Debian package names match the release version', () => {
  const version = distribution.version.slice(1)

  for (const filename of Object.values(distribution.assets.debian)) {
    assert.ok(filename.startsWith(`clisati_${version}_`))
    assert.ok(filename.endsWith('.deb'))
  }
})

test('release asset URLs are correctly constructed', () => {
  const filename = distribution.assets.archives.macosArm64

  assert.equal(
    releaseAssetUrl(filename),
    `${distribution.release.baseUrl}/${filename}`,
  )
})

test('checksums file is available in the distribution metadata', () => {
  assert.equal(distribution.assets.checksums, 'checksums.txt')
})

test('Go installation targets the published version', () => {
  assert.ok(
    distribution.commands.go.endsWith(`@${distribution.version}`),
  )
})

test('stable v1.0.0 uses the public tap and tagged sources', () => {
  assert.equal(distribution.version, 'v1.0.0')
  assert.equal(distribution.channel, 'stable')
  assert.equal(distribution.prerelease, false)
  assert.equal(distribution.commands.homebrew, 'brew install --cask benabot/tap/clisati')
  assert.equal(distribution.commands.go, 'go install github.com/benabot/clisati/cmd/clisati@v1.0.0')
  assert.ok(distribution.commands.source.includes('git clone --branch v1.0.0 '))
  assert.equal(distribution.assets.pkg, 'clisati_v1.0.0_darwin_universal.pkg')
})
