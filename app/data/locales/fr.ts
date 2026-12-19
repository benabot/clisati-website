import type { Dictionary } from './types'

export const fr = {
  accessibility: {
    skipToContent: 'Aller au contenu',
    languageSelector: 'Langue',
    primaryNavigation: 'Navigation principale',
    footerNavigation: 'Navigation de pied de page',
  },

  theme: {
    label: 'Thème',
    system: 'Système',
    light: 'Clair',
    dark: 'Sombre',
  },

  navigation: {
    home: 'Accueil',
    privacy: 'Politique de confidentialité',
    install: 'Installation',
    documentation: 'Documentation',
    github: 'GitHub',
  },

  footer: {
    author: 'Créé par',
    license: 'Licence MIT',
    releaseCandidate: 'Version candidate',
    stableRelease: 'Version stable',
  },

  home: {
    title: 'Clisati — Faites du terminal une seconde nature',
    description: 'Développez votre maîtrise du terminal avec Clisati.',
    heading: 'Clisati',
    tagline: 'Faites du terminal une seconde nature.',

    hero: {
      description:
        'Développez une maîtrise durable du terminal grâce à des exercices interactifs, un apprentissage progressif et une pratique régulière.',
      installAction: 'Installer Clisati',
      demoAction: 'Voir Clisati en action',
      screenshotAlt: 'Interface terminal de Clisati présentant le menu principal, les exercices interactifs, les raccourcis clavier et le suivi de la progression.',
      installationLabel: 'Installer avec Homebrew',
      offline: 'Fonctionne hors ligne',
      openSource: 'Open source',
      noTelemetry: 'Sans télémétrie',
    },
  },

  privacy: {
    title: 'Politique de confidentialité — Clisati',
    description: 'Informations sur la confidentialité de Clisati et de son site.',
    heading: 'Politique de confidentialité',
  },
} satisfies Dictionary
