<script setup lang="ts">
import { distribution, references } from '~/data/distribution'
import { dictionaries } from '~/data/locales'
import type { Locale } from '~/data/locales/types'

const props = defineProps<{ locale: Locale }>()
const { faq, resources, navigation } = dictionaries[props.locale]
</script>

<template>
  <section id="faq" class="container panel">
    <h2>{{ faq.heading }}</h2>
    <details v-for="(item, key) in faq.items" :key="key" :open="key === 'network'">
      <summary>{{ item.title }}</summary>
      <p>{{ item.text }}</p>
    </details>
    <a class="out" :href="references.wiki[locale]" data-analytics-event="documentation">{{ faq.help }}</a>
  </section>

  <section id="documentation" class="container panel">
    <h2>{{ resources.heading }}</h2>
    <div class="columns resources">
      <div>
        <h3>{{ navigation.documentation }}</h3>
        <p>{{ resources.docs }}</p>
        <a class="out" :href="references.wiki.en" hreflang="en" data-analytics-event="documentation">{{ resources.english }}</a>
        <a class="out" :href="references.wiki.fr" hreflang="fr" data-analytics-event="documentation">{{ resources.french }}</a>
      </div>
      <div>
        <h3>{{ resources.project }}</h3>
        <p>{{ resources.follow }}</p>
        <a class="out" :href="distribution.repository" data-analytics-event="github-repository">{{ resources.source }}</a>
        <a class="out" :href="`${distribution.repository}/releases`" data-analytics-event="github-repository">{{ resources.history }}</a>
        <a class="out" :href="references.roadmap">{{ resources.roadmap }}</a>
      </div>
      <div id="community">
        <h3>{{ resources.community }}</h3>
        <p>{{ resources.help }}</p>
        <a class="out" :href="`${distribution.repository}/issues`" data-analytics-event="github-repository">{{ resources.issues }}</a>
        <a class="out" :href="references.contributing[locale]">{{ resources.contribute }}</a>
        <a class="out" :href="references.security">{{ resources.security }}</a>
      </div>
    </div>
    <p id="about">
      {{ resources.name }} {{ resources.author }} <a href="https://beabot.fr/">Beabot</a>.
    </p>
  </section>
</template>
