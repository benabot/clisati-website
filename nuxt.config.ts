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
