<script setup lang="ts">
// Grade de produtos para as páginas de categoria: os escolhidos, na ordem da lista, com
// ordenação por preço para o visitante.
const props = defineProps<{ section: { id: string, props: Record<string, any> } }>()
const p = computed(() => props.section.props)
const company = useRhCompany()
const { editing } = useRhSite()
const { items, el, loading } = useShopProducts()
const sort = ref('')
const picks = computed(() => {
  const list = shopPicks(items.value, p.value.products, 48)
  if (!sort.value) return list
  const dir = sort.value === 'menor' ? 1 : -1
  return [...list].sort((a, b) => dir * (a.product.priceFrom - b.product.priceFrom))
})
</script>

<template>
  <section :id="p.anchor || undefined" ref="el" class="m-sec m-sec--list">
    <div class="m-wrap">
      <SectionHead v-if="p.title || editing" :p="p" />
      <div v-if="picks.length > 3" class="m-bar">
        <span>{{ picks.length }} produtos</span>
        <label>Ordenar <select v-model="sort"><option value="">Destaques</option><option value="menor">Menor preço</option><option value="maior">Maior preço</option></select></label>
      </div>
      <ProductRail :picks="picks" :loading="loading" :flag="company.text(p.flag)" layout="grade" />
      <div v-if="p.button || editing" class="m-center"><NuxtLink to="/loja" class="m-btn m-btn--line"><RhText path="button" :value="p.button" ph="Botão para todos os produtos" /></NuxtLink></div>
    </div>
  </section>
</template>
