<script setup lang="ts">
import TerminalFrame from '~/components/ui/TerminalFrame.vue'
import type { DemoMedia } from '../../data/demos'
import type { Dictionary, Locale } from '../../data/locales/types'

const props = defineProps<{
  locale: Locale
  media: DemoMedia
  labels: Dictionary['demos']
}>()

const content = props.labels.items[props.media.id]
const number = new Intl.NumberFormat(props.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const size = number.format(props.media.bytes / 1024 ** 2)
const info = `${number.format(props.media.seconds)} s · ${size} ${props.locale === 'fr' ? 'Mio' : 'MiB'}`
const play = `${content.play} · ${info}`
const open = `${props.labels.openAnimation} · ${info}`
</script>

<template>
  <article
    class="demo-card"
    :data-demo="media.id"
    :aria-labelledby="`demo-${media.id}-title`"
  >
    <TerminalFrame>
      <div
        :id="`demo-${media.id}-media`"
        class="demo-card__media"
        data-demo-media
      >
        <img
          class="demo-card__poster"
          :src="media.poster"
          :alt="content.screenshotAlt"
          :width="media.width"
          :height="media.height"
          loading="lazy"
          decoding="async"
        />
      </div>
    </TerminalFrame>

    <h3
      :id="`demo-${media.id}-title`"
      class="demo-card__title"
    >
      {{ content.title }}
    </h3>

    <p class="demo-card__description">
      {{ content.description }}
    </p>

    <details class="demo-card__transcript">
      <summary>{{ labels.transcriptLabel }}<span class="visually-hidden"> — {{ content.title }}</span></summary>
      <a :href="media.poster">{{ content.screenshotAlt }}</a>
      <p>{{ content.transcript }}</p>
    </details>

    <div class="demo-card__actions cluster">
      <a
        class="demo-card__play"
        :href="media.animation"
        :data-demo-play="media.id"
        :data-analytics-event="`demo-${media.id}`"
        :data-play-label="play"
        :data-play-aria-label="`${play} — ${content.title}`"
        :aria-label="`${open} — ${content.title}`"
        :aria-controls="`demo-${media.id}-media`"
      >
        {{ open }}
      </a>

      <button
        class="demo-card__stop"
        type="button"
        :data-demo-stop="media.id"
        :aria-label="`${labels.stop} — ${content.title}`"
        :aria-controls="`demo-${media.id}-media`"
        hidden
      >
        {{ labels.stop }}
      </button>

      <button
        type="button"
        :data-demo-enlarge="media.id"
        :aria-label="`${labels.enlarge} — ${content.title}`"
        aria-haspopup="dialog"
        hidden
      >
        {{ labels.enlarge }}
      </button>
    </div>

    <p role="status" data-demo-status :data-error-message="labels.loadingError"></p>
  </article>
</template>
