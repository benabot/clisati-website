import { en } from './en'
import { fr } from './fr'

import type { Dictionary, Locale, PageKey } from './types'

export const dictionaries = {
  en,
  fr,
} satisfies Record<Locale, Dictionary>

export const routes = {
  home: {
    en: '/',
    fr: '/fr/',
  },

  privacy: {
    en: '/privacy/',
    fr: '/fr/confidentialite/',
  },
} as const satisfies Record<PageKey, Record<Locale, string>>

export const siteUrl = 'https://clisati.beabot.fr'
