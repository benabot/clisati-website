import type { Dictionary } from './types'

export const en = {
  accessibility: {
    skipToContent: 'Skip to content',
    languageSelector: 'Language',
    primaryNavigation: 'Main navigation',
    footerNavigation: 'Footer navigation',
  },

  theme: {
    label: 'Theme',
    system: 'System',
    light: 'Light',
    dark: 'Dark',
  },

  navigation: {
    home: 'Home',
    privacy: 'Privacy policy',
    install: 'Install',
    documentation: 'Documentation',
    github: 'GitHub',
  },

  footer: {
    author: 'Created by',
    license: 'MIT license',
    releaseCandidate: 'Release candidate',
    stableRelease: 'Stable release',
  },

  home: {
    title: 'Clisati — Make your terminal second nature',
    description: 'Train your terminal skills with Clisati.',
    heading: 'Clisati',
    tagline: 'Make your terminal second nature.',

    hero: {
      description:
        'Build lasting terminal skills through interactive exercises, progressive learning and regular practice.',
      installAction: 'Install Clisati',
      demoAction: 'See Clisati in action',
      screenshotAlt: 'Clisati terminal interface showing the main menu, interactive training, keyboard shortcuts and progress tracking.',
      installationLabel: 'Install with Homebrew',
      offline: 'Works offline',
      openSource: 'Open source',
      noTelemetry: 'No telemetry',
    },
  },

  privacy: {
    title: 'Privacy policy — Clisati',
    description: 'Privacy information for Clisati and its website.',
    heading: 'Privacy policy',
  },
} satisfies Dictionary
