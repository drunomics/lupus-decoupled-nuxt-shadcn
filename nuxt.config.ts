// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    'nuxtjs-drupal-ce',
    '@nuxt/eslint',
    '@nuxtjs/tailwindcss',
    'shadcn-nuxt',
    '@nuxt/icon',
    '@nuxtjs/color-mode',
  ],

  drupalCe: {
    drupalBaseUrl: process.env.NUXT_PUBLIC_DRUPAL_CE_DRUPAL_BASE_URL || 'http://lupus-decoupled.ddev.site',
    exposeAPIRouteRules: true,
  },

  shadcn: {
    prefix: 'Ui',
    componentDir: './components/Ui',
  },

  colorMode: {
    classSuffix: '',
  },

  nitro: {
    compressPublicAssets: true,
  },

  vite: {
    server: {
      allowedHosts: ['.ddev.site', '.localdev.space']
    }
  },

  compatibilityDate: '2025-09-10',
})
