<script setup lang="ts">
/**
 * Página do produto do template (o kit usa esta no lugar da dele): galeria do kit, cor em
 * bolinhas, tamanho em botões, compra, vantagens, abas (detalhes, medidas, entrega, trocas)
 * e "você também pode gostar". SEO, dados estruturados e medição iguais aos do kit.
 */
const route = useRoute()
const slug = computed(() => String(route.params.slug ?? ''))
const store = useRhStore()
const rhSeo = useRhSeo()
const company = useRhCompany()
const format = useRhFormat()
const requestUrl = useRequestURL()
const { global } = useRhSite()
const { data: product, error } = await useRhProduct(slug)
if (error.value || !product.value) {
  throw createError({ statusCode: error.value?.statusCode ?? 404, message: error.value?.message ?? 'Produto não encontrado', fatal: true })
}
const p = computed(() => (global('product')?.props ?? {}) as Record<string, any>)

type Sku = NonNullable<typeof product.value>['skus'][number]
const sku = ref<Sku | null>(null)
watch(product, (x) => { sku.value = x?.skus.find(s => s.available) ?? x?.skus[0] ?? null }, { immediate: true })

onMounted(() => {
  const x = product.value
  if (x) rhTrack('view_item', { currency: x.currency, value: x.priceFrom, items: [{ item_id: x.slug, item_name: x.name, item_brand: x.manufacturer ?? undefined, price: x.priceFrom }] })
})

const tabs = computed(() => [
  { id: 'detalhes', label: 'Detalhes', text: product.value?.description ?? '' },
  { id: 'medidas', label: company.text(p.value.sizeTitle) || 'Medidas', text: company.text(p.value.sizeText) },
  { id: 'entrega', label: company.text(p.value.shippingTitle) || 'Entrega', text: company.text(p.value.shippingText) },
  { id: 'trocas', label: company.text(p.value.returnsTitle) || 'Trocas', text: company.text(p.value.returnsText) }
].filter(t => t.text || (t.id === 'detalhes' && product.value?.attributes.length)))
const tab = ref('')
const current = computed(() => tabs.value.find(t => t.id === tab.value) ?? tabs.value[0])
const sizes = ref<HTMLElement | null>(null)
function openSizes() {
  tab.value = 'medidas'
  sizes.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
const perks = computed(() => (p.value.perks ?? []) as { icon: string, title: string, text: string }[])

// Parecidos: os que dividem mais palavras do nome ("blusa", "cardigan") e, depois, o resto.
const { items, el } = useShopProducts()
const words = (s: string) => new Set(s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/\W+/).filter(w => w.length > 3))
const related = computed(() => {
  const mine = words(product.value?.name ?? '')
  return items.value.filter(x => x.slug !== slug.value)
    .map(x => ({ x, n: [...words(x.name)].filter(w => mine.has(w)).length }))
    .sort((a, b) => b.n - a.n).slice(0, 4)
    .map(({ x }) => ({ product: x, oldPrice: null, off: 0 }))
})

const summary = computed(() => product.value?.description?.replace(/\s+/g, ' ').slice(0, 160))
const seoTitle = computed(() => product.value?.seo?.title || product.value?.name)
const seoDescription = computed(() => product.value?.seo?.description || summary.value)
useSeoMeta({
  title: () => rhSeo.title(seoTitle.value),
  description: () => seoDescription.value,
  ogTitle: () => seoTitle.value,
  ogDescription: () => seoDescription.value,
  ogType: 'product' as never,
  ogImage: () => product.value?.images[0]?.full?.url ?? rhSeo.image.value
})
useHead({
  script: computed(() => {
    const x = product.value
    if (!x) return []
    const single = x.priceFrom === x.priceTo
    return [{
      type: 'application/ld+json',
      key: 'rh-product',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Product',
        'name': x.name,
        ...(seoDescription.value ? { description: seoDescription.value } : {}),
        'image': x.images.map(i => i.full?.url).filter(Boolean),
        ...(x.manufacturer ? { brand: { '@type': 'Brand', 'name': x.manufacturer } } : {}),
        'offers': {
          '@type': single ? 'Offer' : 'AggregateOffer',
          'priceCurrency': x.currency,
          ...(single ? { price: x.priceFrom } : { lowPrice: x.priceFrom, highPrice: x.priceTo, offerCount: x.skus.length }),
          'availability': x.skus.some(s => s.available) ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          'url': requestUrl.href.split('?')[0]
        }
      })
    }]
  })
})
</script>

<template>
  <article v-if="product" class="m-product">
    <div class="m-wrap">
      <nav class="m-crumbs" aria-label="Você está em"><NuxtLink to="/">Início</NuxtLink> / <NuxtLink to="/loja">Loja</NuxtLink> / <span aria-current="page">{{ product.name }}</span></nav>
      <div class="m-product__layout">
        <RhProductGallery :images="product.images" :format="store?.imageFormat" :name="product.name" />
        <div class="m-product__info">
          <p v-if="p.badge" class="m-flag m-flag--soft">{{ company.text(p.badge) }}</p>
          <h1 class="m-product__name rh-product__name">{{ product.name }}</h1>
          <RhPrice :from="sku?.price ?? product.priceFrom" :to="sku ? null : product.priceTo" :currency="product.currency" large />
          <p v-if="p.payText" class="m-product__pay">{{ company.text(p.payText) }}</p>
          <hr>
          <VariantPicker v-model="sku" :axes="product.variantAxes" :skus="product.skus" />
          <button v-if="p.sizeText" type="button" class="m-link m-product__guide" @click="openSizes">{{ company.text(p.sizeTitle) || 'Medidas' }}</button>
          <p v-if="sku" class="rh-availability" :class="{ 'rh-availability--unavailable': !sku.available, 'rh-availability--backorder': sku.available && sku.backorder }">{{ format.availability(sku) }}</p>
          <RhSubscribeButton v-if="product.subscription" :product="product" :sku="sku" />
          <RhAddToCartButton v-else :product="product" :sku="sku" />
          <ul v-if="perks.length" class="m-product__perks">
            <li v-for="(it, i) in perks" :key="i"><TIcon :name="it.icon" /><span><b>{{ company.text(it.title) }}</b>{{ company.text(it.text) }}</span></li>
          </ul>
        </div>
      </div>

      <div ref="sizes" class="m-product__more">
        <div>
          <div class="m-tabs m-tabs--line" role="tablist">
            <button v-for="t in tabs" :key="t.id" type="button" role="tab" :aria-selected="t.id === current?.id" @click="tab = t.id">{{ t.label }}</button>
          </div>
          <div v-if="current" role="tabpanel" class="m-product__panel">
            <p v-if="current.text" class="m-pre">{{ current.text }}</p>
            <RhProductProperties v-if="current.id === 'detalhes'" :attributes="product.attributes" />
          </div>
        </div>
        <img v-if="product.images.length > 1" :src="product.images[1]?.full?.url" alt="" loading="lazy" width="800" height="600">
      </div>
    </div>

    <section ref="el" class="m-sec">
      <div v-if="related.length" class="m-wrap">
        <div class="m-head"><h2 class="m-h2">Você também pode gostar</h2><NuxtLink to="/loja" class="m-link">Ver tudo</NuxtLink></div>
        <ProductRail :picks="related" layout="grade" />
      </div>
    </section>
  </article>
</template>
