<script setup lang="ts">
import TerminalFrame from '~/components/ui/TerminalFrame.vue'
import AppButton from '~/components/ui/AppButton.vue'
import { dictionaries } from '~/data/locales'
import { distribution } from '~/data/distribution'
import type { Locale } from '~/data/locales/types'

const props = defineProps<{ locale: Locale }>()
const { home: { hero, tagline }, navigation } = dictionaries[props.locale]
</script>

<template>
  <section class="container home-hero" aria-labelledby="hero-title">
    <div class="home-hero__content">
      <p class="home-hero__platforms">{{ hero.platforms }}</p>
      <h1 id="hero-title">{{ tagline }}</h1>
      <p class="home-hero__description">{{ hero.description }}</p>

      <div class="home-hero__actions cluster">
          <AppButton href="#install" data-analytics-event="install">
            {{ hero.installAction }}
          </AppButton>
        <AppButton href="#demos" variant="secondary">{{ hero.demoAction }}</AppButton>
        <AppButton
          :href="distribution.repository"
          variant="secondary"
          data-analytics-event="github-star"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="m12 3 2.75 5.57 6.15.89-4.45 4.34 1.05 6.13L12 17.04l-5.5 2.89 1.05-6.13L3.1 9.46l6.15-.89L12 3Z" />
          </svg>
          {{ navigation.star }}
        </AppButton>
      </div>

      <p><small>{{ hero.starHint }}</small></p>
      <p><strong>{{ hero.stats }}</strong></p>
      <p>{{ hero.benefits }}</p>
    </div>

    <figure>
      <TerminalFrame>
        <img src="/images/screenshots/clisati-home.webp" :alt="hero.screenshotAlt"
          width="1120" height="742" fetchpriority="high">
      </TerminalFrame>
      <figcaption>
        <strong>{{ hero.caption }}</strong>
        <div class="cluster">
          <small class="text-mono">{{ hero.credit }}</small>
          <a class="out" href="/images/screenshots/clisati-home.webp">{{ hero.full }}</a>
        </div>
      </figcaption>
    </figure>
  </section>
</template>
