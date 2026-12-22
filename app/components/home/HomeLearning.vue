<script setup lang="ts">
import { references } from '~/data/distribution'
import { dictionaries } from '~/data/locales'
import type { Locale } from '~/data/locales/types'

const props = defineProps<{ locale: Locale }>()
const { accessibility, method, curriculum, compatibility, local } = dictionaries[props.locale]
const groups = [
  { content: curriculum.shell, href: references.curriculum },
  { content: curriculum.keys, alt: accessibility.chaptersAlt, href: '/images/screenshots/clisati-chapters.webp' },
  { content: curriculum.tools, alt: accessibility.preferencesAlt, href: '/images/screenshots/clisati-preferences.webp' },
]
</script>

<template>
  <section id="method" class="container panel">
    <h2>{{ method.heading }}</h2>
    <p class="lead">{{ method.intro }}</p>
    <div class="columns method">
      <div v-for="step in [method.practice, method.explain, method.review]" :key="step.title" class="ruled">
        <h3>{{ step.title }}</h3>
        <p>{{ step.text }}</p>
      </div>
      <div class="method-links">
        <a class="out" :data-screenshot-alt="accessibility.quizAlt" href="/images/screenshots/clisati-quiz.webp">{{ method.quiz }}</a>
      </div>
      <div class="shortcut cluster">
        <span class="keys"><kbd>Ctrl</kbd> + <kbd>B</kbd></span>
        <p>{{ method.shortcut }}</p>
      </div>
    </div>
  </section>

  <section id="curriculum" class="container panel">
    <h2>{{ curriculum.heading }}</h2>
    <p class="lead">{{ curriculum.intro }}</p>
    <div class="columns">
      <div v-for="{ content, href, alt } in groups" :key="href" class="subject ruled">
        <h3>{{ content.title }}</h3>
        <p class="text-mono">{{ content.count }}</p>
        <p>{{ content.text }}</p>
        <a class="out" :data-screenshot-alt="alt" :href="href">{{ content.link }}</a>
      </div>
    </div>
  </section>

  <section id="compatibility" class="container panel">
    <h2>{{ compatibility.heading }}</h2>
    <p class="lead">{{ compatibility.intro }}</p>
    <div class="columns platforms">
      <div class="ruled">
        <h3>macOS</h3>
        <p>{{ compatibility.mac }}</p>
      </div>
      <div class="ruled">
        <h3>Linux</h3>
        <p>{{ compatibility.linux }}</p>
      </div>
    </div>
    <p>{{ compatibility.keys }} <code>clisati train</code>.</p>
    <a class="out" :href="references.compatibility">{{ compatibility.link }}</a>
  </section>

  <section id="privacy" class="container panel">
    <h2>{{ local.heading }}</h2>
    <div class="columns">
      <div v-for="item in [local.offline, local.progress, local.theme]" :key="item.title">
        <h3>{{ item.title }}</h3>
        <p>{{ item.text }}</p>
      </div>
    </div>
  </section>
</template>
