// Template de loja de moda 0001 "Silhueta" (00080): editorial em preto e cinza-quente.
// A marca gigante atrás do modelo recortado, a faixa preta de linhas, banners de foto
// inteira, vitrines em cartões verticais e a página do produto com amostras de cor.
// O conteúdo (páginas, seções, textos, imagens e quais produtos cada vitrine mostra) a
// tenant edita no painel em Loja › Site › Editar páginas; o build lê a versão publicada
// no cloud-management. A loja (prateleira, carrinho, conta, checkout) vem do @ocahub/kit;
// os preços, sempre atuais, da API pública da loja.
export default defineNuxtConfig({
  modules: ['@ocahub/kit'],
  compatibilityDate: '2026-10-01',
  devtools: { enabled: false },

  rhfactor: {
    storeId: process.env.RHFACTOR_STORE_ID ?? '',
    apiBase: process.env.RHFACTOR_API_BASE ?? 'http://localhost:8085',
    iamBase: process.env.RHFACTOR_IAM_BASE ?? 'http://localhost:8080',
    contractsBase: process.env.RHFACTOR_CONTRACTS_BASE ?? 'http://localhost:8082',
    paymentsBase: process.env.RHFACTOR_PAYMENTS_BASE ?? 'http://localhost:8089',
    // A inicial é do template; a prateleira do kit (todos os produtos) fica em /loja e a
    // página do produto é a do template (app/pages/produto/[slug].vue).
    pages: { shelf: '/loja' },
    siteContent: true
  },

  // Cada tipo de seção é um componente global Section{Tipo}: o kit monta a página pelo tipo.
  components: [
    { path: '~/components/sections', prefix: 'Section', global: true },
    '~/components'
  ],

  css: ['~/assets/css/template.css'],

  // A folha de estilo vai no HTML: a primeira pintura não espera outro arquivo.
  features: { inlineStyles: true },

  // Páginas e arquivos já saem comprimidos do build (na Netlify, a rede dela cuida disso).
  nitro: { compressPublicAssets: { gzip: true, brotli: true } },

  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      // A fonte é do próprio site (sem Google Fonts): um pedido a menos e sem salto de texto.
      link: [{ rel: 'preload', as: 'font', type: 'font/woff2', href: '/_template/fonts/instrument-sans-latin.woff2', crossorigin: '' }]
    }
  }
})
