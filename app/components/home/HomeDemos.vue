<script setup lang="ts">
import DemoCard from './DemoCard.vue'
import { demos } from '../../data/demos'
import { dictionaries } from '../../data/locales'
import type { Locale } from '../../data/locales/types'

const props = defineProps<{
  locale: Locale
}>()

const labels = dictionaries[props.locale].demos

useHead({
  script: [
    {
      src: '/scripts/demos.js',
      defer: true,
    },
  ],
})
</script>

<template>
  <section
    id="demos"
    class="container home-demos panel"
    aria-labelledby="demos-title"
  >
    <div id="demo">
      <header class="home-demos__header">
        <h2 id="demos-title">
          {{ labels.heading }}
        </h2>

        <p>{{ labels.introduction }}</p>
      </header>

      <div class="home-demos__grid">
        <DemoCard
          v-for="demo in demos"
          :key="demo.id"
          :locale="locale"
          :media="demo"
          :labels="labels"
        />
      </div>
    </div>
  </section>
</template>
