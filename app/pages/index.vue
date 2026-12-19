<script setup lang="ts">
import { en } from '~/data/locales/en'

usePageSeo('en', 'home')
</script>

<template>
  <h1>{{ en.home.heading }}</h1>
  <p>{{ en.home.tagline }}</p>
</template>
