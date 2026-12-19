<script setup lang="ts">
defineProps<{
  command: string
}>()
</script>

<template>
  <pre class="command-block" tabindex="0"><code>{{ command }}</code></pre>
</template>
