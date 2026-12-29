const baseURL = process.env.NUXT_APP_BASE_URL || '/'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      // API ao vivo da nova divisão administrativa (Lei 14/24).
      // Sobrescrever com NUXT_PUBLIC_DIVISAO_API_URL se necessário.
      divisaoApiUrl:
        process.env.NUXT_PUBLIC_DIVISAO_API_URL ||
        'https://julogic404.github.io/AngolaGeoDivisao/api/v1/angola.json',
    },
  },
  app: {
    baseURL,
    head: {
      htmlAttrs: { lang: 'pt-AO' },
      title: 'Mapa de Angola — 21 províncias, 326 municípios · Censo 2024',
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: `${baseURL.replace(/\/$/, '')}/favicon.svg` },
      ],
      meta: [
        { name: 'description', content: 'Mapa interactivo das 21 províncias e 326 municípios de Angola (Lei n.º 14/24), com população e densidade do Censo 2024 do INE, ligado à API aberta AngolaGeoDivisao.' },
        { name: 'theme-color', content: '#cc092f' },
      ],
    },
  },
})
