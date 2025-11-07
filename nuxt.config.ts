// nuxt.config.ts
export default defineNuxtConfig({
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss'
  ],

  css: [
    '~/assets/css/main.css',
  ],

  tailwindcss: {
    // cssPath: '~/assets/css/tailwind.css', // Keep default unless needed
    // configPath: 'tailwind.config', // Keep default
    exposeConfig: false,
    injectPosition: 0,
    viewer: true, // Enable Tailwind viewer in dev mode (optional)
  },

  components: [
    {
      path: '~/components/ui', // Auto-import UI components
      pathPrefix: false
    },
    {
      path: '~/components/layout', // Auto-import Layout components
      pathPrefix: false
    },
    '~/components' // Root components directory (fallback)
  ],

  imports: {
    dirs: ['composables/**', 'utils/**'],
  },

  app: {
    head: {
      title: 'Nuxt Tailwind Theme',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { hid: 'description', name: 'description', content: 'A starter theme built with Nuxt and Tailwind CSS' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },

  compatibilityDate: '2025-04-03'
})