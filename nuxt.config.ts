// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    'nuxtjs-drupal-ce',
    '@nuxt/eslint',
    '@nuxtjs/tailwindcss',
    'shadcn-nuxt',
    '@nuxt/icon',
    '@nuxtjs/color-mode',
    'nuxt-component-preview',
  ],

  drupalCe: {
    drupalBaseUrl: 'http://xb-dev.ddev.site',
  },

  shadcn: {
    prefix: 'Ui',
    componentDir: './components/Ui',
  },

  colorMode: {
    classSuffix: '',
  },

  // Disable appManifest in development only
  $development: {
    experimental: {
      appManifest: false
    }
  },
  nitro: {
    compressPublicAssets: true,
    routeRules: {
      '/nuxt-component-preview/*.js': {
        cors: true,
        headers: {
          'Access-Control-Allow-Origin': 'http://xb-dev.ddev.site',
        },
      },
      '/_nuxt/**': {
        cors: true,
        headers: {
          'Access-Control-Allow-Origin': 'http://xb-dev.ddev.site',
        },
      },
    },
  },

  vite: {
    server: {
      allowedHosts: ['.gitpod.io'],
      cors: {
        origin: ['http://xb-dev.ddev.site'],
      },
    }
  },

  compatibilityDate: '2025-09-10',
})
