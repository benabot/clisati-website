<script setup lang="ts">
import { en } from '~/data/locales/en'

usePageSeo('en', 'home')
</script>

<template>
  <div class="container section stack">
    <h1>{{ en.home.heading }}</h1>
    <p>{{ en.home.tagline }}</p>
  </div>
</template>
