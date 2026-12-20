<script setup lang="ts">
import AppLogo from '~/components/ui/AppLogo.vue'
import LanguageSelector from '~/components/ui/LanguageSelector.vue'
import ThemeSelector from '~/components/ui/ThemeSelector.vue'
import SiteNavigation from '~/components/layout/SiteNavigation.vue'

import { dictionaries, routes } from '~/data/locales'
import type { Locale, PageKey } from '~/data/locales/types'

const props = defineProps<{
  locale: Locale
  page: PageKey
}>()

const t = dictionaries[props.locale]
</script>

<template>
  <header class="site-header">
    <div class="container site-header__inner">
      <AppLogo :href="routes.home[locale]" />

      <SiteNavigation :locale="locale" />

      <div class="site-header__controls">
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
      </div>
    </div>
  </header>
</template>
