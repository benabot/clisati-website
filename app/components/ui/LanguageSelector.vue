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

const languages = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
] as const
</script>

<template>
  <nav
    class="language-selector"
    :aria-label="dictionaries[props.locale].accessibility.languageSelector"
  >
    <ul class="language-selector__list">
      <li
        v-for="language in languages"
        :key="language.code"
      >
        <a
          :href="routes[props.page][language.code]"
          :lang="language.code"
          :hreflang="language.code"
          :aria-current="
            language.code === props.locale
              ? 'page'
              : undefined
          "
        >
          {{ language.label }}
        </a>
      </li>
    </ul>
  </nav>
</template>
