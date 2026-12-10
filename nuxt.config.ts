export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/tailwind.css'],
  app: {
    head: {
      title: 'FakeStore',
      meta: [{ name: 'description', content: 'TP Nuxt 3 - FakeStore API' }]
    }
  }
})
