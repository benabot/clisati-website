<script setup lang="ts">
import AppButton from '~/components/ui/AppButton.vue'
import { dictionaries } from '~/data/locales'
import type { Locale } from '~/data/locales/types'

const props = defineProps<{ locale: Locale }>()
const { hero, tagline } = dictionaries[props.locale].home
</script>

<template>
  <section class="container home-hero" aria-labelledby="hero-title">
    <div class="home-hero__content">
      <p class="home-hero__platforms">{{ hero.platforms }}</p>
      <h1 id="hero-title">{{ tagline }}</h1>
      <p class="home-hero__description">{{ hero.description }}</p>
      <div class="home-hero__actions cluster">
        <AppButton href="#install">{{ hero.installAction }}</AppButton>
        <AppButton href="#demos" variant="secondary">{{ hero.demoAction }}</AppButton>
      </div>
      <p><strong>{{ hero.stats }}</strong></p>
      <p>{{ hero.benefits }}</p>
    </div>
    <figure>
      <picture>
        <source type="image/webp" srcset="/images/screenshots/clisati-home.webp">
        <img src="/images/screenshots/clisati-home.png" :alt="hero.screenshotAlt"
          width="1200" height="799" fetchpriority="high">
      </picture>
      <figcaption>
        <strong>{{ hero.caption }}</strong>
        <div class="cluster">
          <small class="text-mono">{{ hero.credit }}</small>
          <a class="out" href="/images/screenshots/clisati-home.png">{{ hero.full }}</a>
        </div>
      </figcaption>
    </figure>
  </section>
</template>
