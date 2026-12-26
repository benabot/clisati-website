export const distribution = {
  version: 'v1.0.0',
  channel: 'stable',
  prerelease: false,

  repository: 'https://github.com/benabot/clisati',

  documentation: 'https://github.com/benabot/clisati/wiki',

  release: {
    url: 'https://github.com/benabot/clisati/releases/tag/v1.0.0',
    baseUrl:
      'https://github.com/benabot/clisati/releases/download/v1.0.0',
  },

  license: 'MIT',

  commands: {
    homebrew: 'brew install --cask benabot/tap/clisati',
    go: 'go install github.com/benabot/clisati/cmd/clisati@v1.0.0',
    source: [
      'git clone --branch v1.0.0 --depth 1 https://github.com/benabot/clisati.git',
      'cd clisati',
      'go build -mod=readonly -o clisati ./cmd/clisati',
      './clisati --version',
    ].join('\n'),
  },

  assets: {
    pkg: 'clisati_v1.0.0_darwin_universal.pkg',
    checksums: 'checksums.txt',

    archives: {
      macosArm64: 'clisati_v1.0.0_darwin_arm64.tar.gz',
      macosAmd64: 'clisati_v1.0.0_darwin_amd64.tar.gz',
      linuxArm64: 'clisati_v1.0.0_linux_arm64.tar.gz',
      linuxAmd64: 'clisati_v1.0.0_linux_amd64.tar.gz',
    },

    debian: {
      arm64: 'clisati_1.0.0_arm64.deb',
      amd64: 'clisati_1.0.0_amd64.deb',
    },
  },
} as const

export type Distribution = typeof distribution

export function releaseAssetUrl(filename: string): string {
  return `${distribution.release.baseUrl}/${filename}`
}

const snapshot = '6827b4d77683179ccd4b58468b4a0c58fcfc5a6f'
const files = `${distribution.repository}/blob/${snapshot}`

export const references = {
  wiki: {
    en: `${distribution.documentation}/Home`,
    fr: `${distribution.documentation}/Accueil`,
  },
  contributing: {
    en: `${files}/README.md#contributing`,
    fr: `${files}/README.fr.md#contribution`,
  },
  compatibility: `${distribution.repository}/blob/b9761668eb9ed8a39dbb8aa91b2156819fefb84f/docs/COMPATIBILITY.md#p66d`,
  curriculum: `${files}/docs/CURRICULUM.md#bilan-par-chapitre`,
  roadmap: `${files}/TODO.md`,
  security: `${files}/SECURITY.md`,
  license: `${files}/LICENSE`,
} as const
