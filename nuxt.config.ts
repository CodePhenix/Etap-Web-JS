// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@nuxt/eslint', '@nuxt/image'],
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ui: {
    button: { slots: { base: 'rounded-btn' } },
    badge:  { slots: { base: 'rounded-tag' } },
    card:   { slots: { root: 'rounded-card', body: 'p-card' } }
  },
  runtimeConfig: {
    directusUrl:'',
    directusToken:'',
  }
})
