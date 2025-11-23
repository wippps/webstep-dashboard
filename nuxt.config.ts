// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxtjs/google-fonts',
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt'
  ],

  extends: [
    'app/modules/home', 'app/modules/lessons'
  ],

  css: [
    '@/assets/styles/main.scss'
  ],

  googleFonts: {
    families: {
      "Montserrat": [400, 500, 700]
    }
  }
})