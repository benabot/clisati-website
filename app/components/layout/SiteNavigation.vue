<script setup lang="ts">
import { distribution, references } from '~/data/distribution'
import { dictionaries, routes } from '~/data/locales'
import type { Locale } from '~/data/locales/types'

const props = defineProps<{
  locale: Locale
}>()

const t = dictionaries[props.locale]
</script>

<template>
  <nav
    class="site-navigation"
    :aria-label="t.accessibility.primaryNavigation"
  >
    <ul class="site-navigation__list">
      <li>
        <a :href="`${routes.home[locale]}#install`">
          {{ t.navigation.install }}
        </a>
      </li>

      <li>
        <a :href="references.wiki[locale]">
          {{ t.navigation.documentation }}
        </a>
      </li>

      <li>
        <a :href="distribution.repository">
          {{ t.navigation.github }}
        </a>
      </li>
    </ul>
  </nav>
</template>
