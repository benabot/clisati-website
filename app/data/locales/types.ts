export type Locale = 'en' | 'fr'

export type PageKey = 'home' | 'privacy'

export interface PageMetadata {
  title: string
  description: string
}
export interface DemoContent {
  play: string
  title: string
  description: string
  screenshotAlt: string
  transcript: string
}
export interface Dictionary {
  socialAlt: string
  demos: {
    heading: string
    introduction: string
    enlarge: string
    stop: string
    loadingError: string
    openAnimation: string
    transcriptLabel: string
    items: {
      exercise: DemoContent
      shortcut: DemoContent
      progress: DemoContent
    }
  }
  accessibility: {
    quizAlt: string
    chaptersAlt: string
    preferencesAlt: string
    screenshot: string
    close: string
    original: string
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
    star: string
  }

  footer: {
    author: string
    license: string
    releaseCandidate: string
    stableRelease: string
  }

  home: PageMetadata & {
    tagline: string
    hero: {
      platforms: string
      description: string
      installAction: string
      demoAction: string
      starHint: string
      stats: string
      benefits: string
      screenshotAlt: string
      caption: string
      credit: string
      full: string
    }
  }

  privacy: PageMetadata & {
    software: string
    local: string
    files: string
    website: string
    audience: string
    analyticsHeading: string
    analyticsActive: string
    analyticsInactive: string
    analyticsDisable: string
    analyticsEnable: string
    analyticsHint: string
    analyticsError: string
    theme: string
    storage: string
    remove: string
    network: string
    hosting: string
    external: string
    pending: string
    notice: string
    heading: string
  }
  method: {
    heading: string
    intro: string
    practice: {
      title: string
      text: string
    }
    explain: {
      title: string
      text: string
    }
    review: {
      title: string
      text: string
    }
    quiz: string
    shortcut: string
  }
  curriculum: {
    heading: string
    intro: string
    shell: {
      title: string
      count: string
      text: string
      link: string
    }
    keys: {
      title: string
      count: string
      text: string
      link: string
    }
    tools: {
      title: string
      count: string
      text: string
      link: string
    }
  }
  compatibility: {
    heading: string
    intro: string
    mac: string
    linux: string
    keys: string
    link: string
  }
  local: {
    heading: string
    offline: {
      title: string
      text: string
    }
    progress: {
      title: string
      text: string
    }
    theme: {
      title: string
      text: string
    }
  }
  install: {
    goTitle: string
    heading: string
    intro: string
    brew: string
    archives: string
    checksums: string
    packages: string
    apt: string
    build: string
    clone: string
    verify: string
    instructions: string
    go: string
    start: string
    launch: string
    release: string
  }
  faq: {
    heading: string
    help: string
    items: {
      network: {
        title: string
        text: string
      }
      account: {
        title: string
        text: string
      }
      go: {
        title: string
        text: string
      }
      tools: {
        title: string
        text: string
      }
      keys: {
        title: string
        text: string
      }
      storage: {
        title: string
        text: string
      }
    }
  }
  resources: {
    heading: string
    docs: string
    english: string
    french: string
    project: string
    follow: string
    source: string
    history: string
    roadmap: string
    community: string
    help: string
    issues: string
    contribute: string
    security: string
    name: string
    author: string
  }
}
