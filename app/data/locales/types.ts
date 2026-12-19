export type Locale = 'en' | 'fr'

export type PageKey = 'home' | 'privacy'

export interface PageMetadata {
  title: string
  description: string
}

export interface Dictionary {
  accessibility: {
    skipToContent: string
    languageSelector: string
    primaryNavigation: string
    footerNavigation: string
  }

  theme: {
    label: string
    system: string
    light: string
    dark: string
  }

  navigation: {
    home: string
    privacy: string
    install: string
    documentation: string
    github: string
  }

  footer: {
    author: string
    license: string
    releaseCandidate: string
    stableRelease: string
  }

  home: PageMetadata & {
    heading: string
    tagline: string
  }

  privacy: PageMetadata & {
    heading: string
  }
}
