<script setup lang="ts">
withDefaults(
  defineProps<{
    href: string
    variant?: 'primary' | 'secondary' | 'ghost'
  }>(),
  {
    variant: 'primary',
  },
)
</script>

<template>
  <a
    :href="href"
    class="app-button"
    :class="`app-button--${variant}`"
  >
    <slot />
  </a>
</template>
