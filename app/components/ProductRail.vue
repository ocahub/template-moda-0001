<script setup lang="ts">
// Produtos em carrossel (rola para o lado) ou em grade.
const props = withDefaults(defineProps<{ picks: ShopPick[], flag?: string, layout?: string, loading?: boolean }>(), { flag: '', layout: 'carrossel', loading: false })
const { editing } = useRhSite()
const track = ref<HTMLElement | null>(null)
const scroll = (dir: number) => track.value?.scrollBy({ left: dir * track.value.clientWidth * 0.8, behavior: 'smooth' })
const grid = computed(() => props.layout === 'grade')
</script>

<template>
  <div class="m-rail">
    <div v-if="loading && !picks.length" :class="grid ? 'm-grid' : 'm-track'">
      <div v-for="i in 4" :key="i" class="m-card m-card--skeleton" aria-hidden="true"><span class="m-card__pic" /></div>
    </div>
    <div v-else-if="picks.length" ref="track" :class="grid ? 'm-grid' : 'm-track'">
      <ProductCard v-for="x in picks" :key="x.product.id" :pick="x" :flag="flag" />
    </div>
    <p v-else-if="editing" class="m-empty">Nenhum produto à venda na loja ainda. No site, esta vitrine não aparece.</p>
    <div v-if="!grid && picks.length > 4" class="m-rail__nav">
      <button type="button" class="m-round" aria-label="Produtos anteriores" @click="scroll(-1)">←</button>
      <button type="button" class="m-round" aria-label="Próximos produtos" @click="scroll(1)">→</button>
    </div>
  </div>
</template>
