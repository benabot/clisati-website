<script setup lang="ts">
import AppLogo from '~/components/ui/AppLogo.vue'

import { distribution, references } from '~/data/distribution'
import { dictionaries, routes } from '~/data/locales'
import type { Locale } from '~/data/locales/types'

import asciiBrand from '~/assets/brand/clisati-ascii.txt?raw'

const props = defineProps<{
  locale: Locale
}>()

const t = dictionaries[props.locale]

const asciiLogo = (asciiBrand.split(/\r?\n\r?\n/)[0] ?? '').trimEnd()
</script>

<template>
  <footer class="site-footer">
    <div class="container site-footer__inner">
      <div class="site-footer__identity">
        <AppLogo :href="routes.home[locale]" />

        <a
          class="site-footer__version"
          :href="distribution.release.url"
        >
          {{ distribution.version }}
          ·
          {{
            distribution.prerelease
              ? t.footer.releaseCandidate
              : t.footer.stableRelease
          }}
        </a>
      </div>

      <div class="site-footer__information">
        <p>
          {{ t.footer.author }}
          <a href="https://beabot.fr/">Beabot</a>
        </p>

        <nav :aria-label="t.accessibility.footerNavigation">
          <ul class="site-footer__links">
            <li>
              <a :href="routes.privacy[locale]">
                {{ t.navigation.privacy }}
              </a>
            </li>

            <li>
              <a :href="references.license">
                {{ t.footer.license }}
              </a>
            </li>

            <li>
              <a :href="`${routes.home[locale]}#install`" data-analytics-event="install">
                {{ t.navigation.install }}
              </a>
            </li>
            <li>
              <a :href="distribution.repository" data-analytics-event="github-star">
                {{ t.navigation.star }}
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div class="site-footer__brand" aria-hidden="true">
        <pre class="site-footer__ascii">{{ asciiLogo }}</pre>
      </div>
    </div>
  </footer>
</template>
