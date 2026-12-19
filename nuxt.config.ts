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
