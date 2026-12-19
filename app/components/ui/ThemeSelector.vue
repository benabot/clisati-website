<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
    systemLabel?: string
    lightLabel?: string
    darkLabel?: string
  }>(),
  {
    label: 'Theme',
    systemLabel: 'System',
    lightLabel: 'Light',
    darkLabel: 'Dark',
  },
)
</script>

<template>
  <div
    class="theme-selector"
    data-theme-selector
    hidden
  >
    <label class="theme-selector__label" for="theme-preference">
      {{ label }}
    </label>

    <select
      id="theme-preference"
      class="theme-selector__control"
    >
      <option value="system">{{ systemLabel }}</option>
      <option value="light">{{ lightLabel }}</option>
      <option value="dark">{{ darkLabel }}</option>
    </select>
  </div>
</template>
