<script setup lang="ts">
import { dictionaries } from '~/data/locales'
import type { Locale } from '~/data/locales/types'

const props = defineProps<{ locale: Locale }>()
const t = dictionaries[props.locale].privacy
</script>

<template>
  <article class="container policy">
    <h1>{{ t.heading }}</h1>
    <section>
      <h2>{{ t.software }}</h2>
      <p>{{ t.local }}</p>
      <p>{{ t.files }}</p>
    </section>
    <section>
      <h2>{{ t.website }}</h2>
      <p>{{ t.audience }}</p>
      <div
        class="analytics-panel"
        data-analytics-panel
        role="group"
        :aria-label="t.analyticsHeading"
        hidden
      >
        <h3>{{ t.analyticsHeading }}</h3>

        <p
          data-analytics-status
          role="status"
          :data-active="t.analyticsActive"
          :data-inactive="t.analyticsInactive"
          :data-error="t.analyticsError"
        ></p>

        <div class="analytics-actions">
          <button
            type="button"
            data-optout="1"
          >
            {{ t.analyticsDisable }}
          </button>

          <button
            type="button"
            data-optout="0"
          >
            {{ t.analyticsEnable }}
          </button>
        </div>

        <p>{{ t.analyticsHint }}</p>
      </div>
      <h3>{{ t.theme }}</h3>
      <p>{{ t.storage }} <code>clisati-theme</code>.</p>
      <p>{{ t.remove }}</p>
    </section>
    <section>
      <h2>{{ t.network }}</h2>
      <p>{{ t.hosting }}</p>
      <p>{{ t.external }}</p>
    </section>
    <section>
      <h2>{{ t.pending }}</h2>
      <p>{{ t.notice }}</p>
    </section>
  </article>
</template>
