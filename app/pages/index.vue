<script setup lang="ts">
import ThemeSelector from '~/components/ui/ThemeSelector.vue'
useHead({
  htmlAttrs: {
    lang: 'en',
  },
})

useSeoMeta({
  title: 'Clisati — Make your terminal second nature',
  description: 'Train your terminal skills with Clisati.',
})
</script>

<template>
  <a class="skip-link" href="#main-content">
    Skip to content
  </a>

  <main
    id="main-content"
    class="container section stack"
    tabindex="-1"
  >
    <h1>Clisati</h1>
    <p>Make your terminal second nature.</p>

    <ThemeSelector />
  </main>
</template>
