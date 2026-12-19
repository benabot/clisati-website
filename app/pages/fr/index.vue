<script setup lang="ts">
import { fr } from '~/data/locales/fr'

usePageSeo('fr', 'home')
</script>

<template>
  <div class="container section stack">
    <h1>{{ fr.home.heading }}</h1>
    <p>{{ fr.home.tagline }}</p>
  </div>
</template>
