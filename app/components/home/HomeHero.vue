<script setup lang="ts">
import AppBadge from '~/components/ui/AppBadge.vue'
import AppButton from '~/components/ui/AppButton.vue'
import CommandBlock from '~/components/ui/CommandBlock.vue'
import { distribution } from '~/data/distribution'
import { dictionaries, routes } from '~/data/locales'
import type { Locale } from '~/data/locales/types'

const props = defineProps<{
  locale: Locale
}>()

const t = dictionaries[props.locale]
</script>

<template>
  <section class="home-hero section" aria-labelledby="hero-title">
    <div class="container home-hero__inner">
      <div class="home-hero__content">
        <div class="home-hero__release cluster">
          <AppBadge variant="accent">
            {{
              distribution.prerelease
                ? t.footer.releaseCandidate
                : t.footer.stableRelease
            }}
          </AppBadge>

          <a
            :href="distribution.release.url"
            class="home-hero__version"
          >
            {{ distribution.version }}
          </a>
        </div>

        <h1 id="hero-title" class="home-hero__title">
          {{ t.home.tagline }}
        </h1>

        <p class="home-hero__description">
          {{ t.home.hero.description }}
        </p>

        <div class="home-hero__actions cluster">
          <AppButton :href="`${routes.home[locale]}#install`">
            {{ t.home.hero.installAction }}
          </AppButton>

          <AppButton
            :href="`${routes.home[locale]}#demos`"
            variant="secondary"
          >
            {{ t.home.hero.demoAction }}
          </AppButton>
        </div>

        <div class="home-hero__installation">
          <p class="home-hero__installation-label">
            {{ t.home.hero.installationLabel }}
          </p>

          <CommandBlock :command="distribution.commands.homebrew" />
        </div>

        <ul class="home-hero__guarantees cluster">
          <li>{{ t.home.hero.openSource }}</li>
          <li>{{ t.home.hero.offline }}</li>
          <li>{{ t.home.hero.noTelemetry }}</li>
        </ul>
      </div>

      <div class="home-hero__visual">
          <img
            src="/images/screenshots/clisati-home.png"
            :alt="t.home.hero.screenshotAlt"
            width="1200"
            height="799"
            loading="eager"
            fetchpriority="high"
          >
      </div>
    </div>
  </section>
</template>
