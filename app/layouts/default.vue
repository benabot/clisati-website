<script setup lang="ts">
import SiteHeader from '~/components/layout/SiteHeader.vue'
import SiteFooter from '~/components/layout/SiteFooter.vue'

import { dictionaries } from '~/data/locales'
import type { Locale, PageKey } from '~/data/locales/types'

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
  <div class="site-shell">
    <a class="skip-link" href="#main-content">
      {{ t.accessibility.skipToContent }}
    </a>

    <SiteHeader
      :locale="locale"
      :page="page"
    />

    <main
      id="main-content"
      class="site-main"
      tabindex="-1"
    >
      <slot />
    </main>

    <SiteFooter :locale="locale" />
  </div>
</template>
