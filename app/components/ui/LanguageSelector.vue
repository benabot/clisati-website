<script setup lang="ts">
import { dictionaries, routes } from '~/data/locales'

import type {
  Locale,
  PageKey,
} from '~/data/locales/types'

const props = defineProps<{
  locale: Locale
  page: PageKey
}>()

const alternateLanguage = props.locale === 'en'
  ? { code: 'fr', label: 'Français' } as const
  : { code: 'en', label: 'English' } as const
</script>

<template>
  <nav
    class="language-selector"
    :aria-label="dictionaries[props.locale].accessibility.languageSelector"
  >
    <a
      :href="routes[props.page][alternateLanguage.code]"
      :data-preserve-anchor="props.page === 'home' ? '' : undefined"
      :lang="alternateLanguage.code"
      :hreflang="alternateLanguage.code"
    >
      {{ alternateLanguage.label }}
    </a>
  </nav>
</template>
