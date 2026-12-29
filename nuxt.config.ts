export default defineNuxtConfig({
  devtools: { enabled: false },
  nitro: {
    preset: process.env.NITRO_PRESET || 'node-server',
    prerender: {
      routes: ['/'],
    },
  },
  devServer: { port: 3000, host: '0.0.0.0' },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  components: [
    { path: '~/components', pathPrefix: false },
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'en', class: 'dark' },
      title: 'Zeroloop — Software Automation & Internal Tools',
      meta: [
        { name: 'description', content: 'Zeroloop engineers custom process automations, internal tools, and AI integrations that eliminate repetitive work for growing operations teams.' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { property: 'og:title', content: 'Zeroloop — Software Automation & Internal Tools' },
        { property: 'og:description', content: 'Custom automations, internal tools, and AI integrations built for measurable operational impact.' },
        { name: 'theme-color', content: '#050505' },
      ],
      link: [
        { rel: 'icon', type: 'image/jpeg', href: '/images/team_emblem_icon.jpg' },
        { rel: 'apple-touch-icon', href: '/images/team_emblem_icon.jpg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&family=IBM+Plex+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap',
        },
      ],
    },
  },
})
