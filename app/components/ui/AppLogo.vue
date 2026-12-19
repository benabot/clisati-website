<script setup lang="ts">
defineProps<{
  href: string
}>()
</script>

<template>
  <a
    :href="href"
    class="app-logo"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="40"
      height="40"
      viewBox="0 0 512 512"
      aria-hidden="true"
      focusable="false"
    >
      <g transform="translate(256 256) scale(.66) translate(-627 -457.5)">
        <g
          fill="none"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="33"
        >
          <path
            stroke="var(--color-link)"
            d="M329 353 L627 176 L925 353 L627 540 Z"
          />
          <path
            stroke="var(--color-link)"
            stroke-width="30"
            d="M520 293 L586 352 L520 407 M629 408 H723"
          />
          <path
            stroke="var(--color-success)"
            d="M329 450 L627 640 L925 450"
          />
          <path
            stroke="var(--color-accent)"
            d="M329 549 L627 739 L925 549"
          />
        </g>
      </g>
    </svg>

    <span class="app-logo__name">Clisati</span>
  </a>
</template>
