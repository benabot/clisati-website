<script setup lang="ts">
import { dictionaries, routes } from '~/data/locales'
import type { Locale } from '~/data/locales/types'

const props = defineProps<{
  locale: Locale
}>()

const t = dictionaries[props.locale]
</script>

<template>
  <footer class="site-footer">
    <div class="container site-footer__inner">
      <small>
        © 2026 Clisati ·
        <a href="https://beabot.fr/">Benoît Abot</a>
      </small>

      <div class="cluster">
        <a :href="routes.home[locale]">
          {{ t.navigation.home }}
        </a>

        <a :href="routes.privacy[locale]">
          {{ t.navigation.privacy }}
        </a>
      </div>
    </div>
  </footer>
</template>
