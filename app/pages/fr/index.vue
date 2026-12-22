<script setup lang="ts">
import ScreenshotDialog from '~/components/ui/ScreenshotDialog.vue'
import HomeHero from '../../components/home/HomeHero.vue'
import HomeDemos from '../../components/home/HomeDemos.vue'

import HomeLearning from '~/components/home/HomeLearning.vue'
import HomeInstall from '~/components/home/HomeInstall.vue'
import HomeResources from '~/components/home/HomeResources.vue'

usePageSeo('fr', 'home')
</script>

<template>
  <HomeHero locale="fr" />
  <HomeDemos locale="fr" />
  <HomeLearning locale="fr" />
  <HomeInstall locale="fr" />
  <HomeResources locale="fr" />
  <ScreenshotDialog locale="fr" />
</template>
