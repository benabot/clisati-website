<script setup lang="ts">
import TerminalFrame from './TerminalFrame.vue'
import { dictionaries } from '~/data/locales'
import type { Locale } from '~/data/locales/types'

const props = defineProps<{ locale: Locale }>()
const labels = dictionaries[props.locale].accessibility
</script>

<template>
  <dialog class="screenshot-dialog" :aria-label="labels.screenshot">
    <div class="cluster">
      <button type="button" class="app-button app-button--primary" autofocus>
        {{ labels.close }}
      </button>
      <a>{{ labels.original }}</a>
    </div>
    <TerminalFrame>
      <div data-screenshot></div>
    </TerminalFrame>
  </dialog>
</template>
