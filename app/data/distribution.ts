export const distribution = {
  version: 'v1.0.0-rc.2',
  channel: 'rc',
  prerelease: true,

  repository: 'https://github.com/benabot/clisati',

  documentation: 'https://github.com/benabot/clisati/wiki',

  release: {
    url: 'https://github.com/benabot/clisati/releases/tag/v1.0.0-rc.2',
    baseUrl:
      'https://github.com/benabot/clisati/releases/download/v1.0.0-rc.2',
  },

  license: 'MIT',

  commands: {
    homebrew: 'brew install --cask benabot/clisati-rc/clisati-rc',
    go: 'go install github.com/benabot/clisati/cmd/clisati@v1.0.0-rc.2',
    source: 'go build -mod=readonly -o clisati ./cmd/clisati',
  },

  assets: {
    checksums: 'checksums.txt',

    archives: {
      macosArm64: 'clisati_v1.0.0-rc.2_darwin_arm64.tar.gz',
      macosAmd64: 'clisati_v1.0.0-rc.2_darwin_amd64.tar.gz',
      linuxArm64: 'clisati_v1.0.0-rc.2_linux_arm64.tar.gz',
      linuxAmd64: 'clisati_v1.0.0-rc.2_linux_amd64.tar.gz',
    },

    debian: {
      arm64: 'clisati_1.0.0-rc.2_arm64.deb',
      amd64: 'clisati_1.0.0-rc.2_amd64.deb',
    },
  },
} as const

export type Distribution = typeof distribution

export function releaseAssetUrl(filename: string): string {
  return `${distribution.release.baseUrl}/${filename}`
}
