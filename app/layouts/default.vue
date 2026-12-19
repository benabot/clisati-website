<script setup lang="ts">
import ThemeSelector from '~/components/ui/ThemeSelector.vue'
import LanguageSelector from '~/components/ui/LanguageSelector.vue'

import { dictionaries, routes } from '~/data/locales'

import type {
  Locale,
  PageKey,
} from '~/data/locales/types'

const route = useRoute()

const path = route.path.replace(/\/+$/, '') || '/'

const locale: Locale =
  path === '/fr' || path.startsWith('/fr/')
    ? 'fr'
    : 'en'

const page: PageKey =
  path === '/privacy' || path === '/fr/confidentialite'
    ? 'privacy'
    : 'home'

const t = dictionaries[locale]
</script>

<template>
  <a class="skip-link" href="#main-content">
    {{ t.accessibility.skipToContent }}
  </a>

  <header class="container cluster">
    <LanguageSelector
      :locale="locale"
      :page="page"
    />

    <ThemeSelector
      :label="t.theme.label"
      :system-label="t.theme.system"
      :light-label="t.theme.light"
      :dark-label="t.theme.dark"
    />
  </header>

  <main
    id="main-content"
    class="container section stack"
    tabindex="-1"
  >
    <slot />
  </main>

  <footer class="container cluster">
    <a :href="routes.home[locale]">
      {{ t.navigation.home }}
    </a>

    <a :href="routes.privacy[locale]">
      {{ t.navigation.privacy }}
    </a>
  </footer>
</template>
