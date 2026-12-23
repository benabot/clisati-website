export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  devtools: {
    enabled: false,
  },

  telemetry: false,

  ssr: true,

  typescript: {
    strict: true,
  },

  app: {
    baseURL: '/',

    head: {
      script: [
        {
          src: '/scripts/theme-init.js',
          tagPosition: 'head',
          tagPriority: 'critical',
        },
        {
          src: '/scripts/theme.js',
          defer: true,
        },
        {
          src: '/scripts/analytics.js',
          defer: true,
        },
      ],

      link: [
        {
          rel: 'icon',
          type: 'image/x-icon',
          href: '/favicon.ico',
        },
      ],
    },
  },

  nitro: {
    prerender: {
      // Keep the bilingual static fallback from public/ without an empty SPA shell.
      ignore: ['/404.html'],
      routes: [
        '/',
        '/fr/',
        '/privacy/',
        '/fr/confidentialite/',
      ],
    },
  },

  experimental: {
    speculationRules: false,
  },

  routeRules: {
    '/**': {
      noScripts: true,
    },
  },

  css: ['~/assets/css/main.css'],
})
